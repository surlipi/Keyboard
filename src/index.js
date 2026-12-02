const FILE_PREFIX = "File/";
const TOKEN_TTL_MS = 2 * 60 * 1000; // ২ মিনিট মেয়াদী টোকেন

function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function signToken(secret, exp, key) {
  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", cryptoKey, enc.encode(`${exp}:${key}`));
  return toHex(sig);
}

async function getLatestR2File(bucket) {
  const listed = await bucket.list({ prefix: FILE_PREFIX });
  const files = (listed.objects || []).filter((obj) => obj.size > 0);
  if (files.length === 0) return null;
  files.sort((a, b) => new Date(b.uploaded) - new Date(a.uploaded));
  return files[0];
}

function formatMB(bytes) {
  return (bytes / (1024 * 1024)).toFixed(1).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
}

function renderLandingHtml({ token, exp, fileSizeMB, hasFile }) {
  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>সুরলিপি — স্মার্ট বাংলা ও ভয়েস টাইপিং</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #050b18;
      --surface: rgba(13, 27, 46, 0.72);
      --border: rgba(41, 182, 246, 0.25);
      --cyan: #29b6f6;
      --green: #12b76a;
      --text: #f8fafc;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Hind Siliguri", system-ui, -apple-system, sans-serif;
      background-color: var(--bg);
      background-image:
        radial-gradient(circle at 20% 15%, rgba(41, 182, 246, 0.18), transparent 40%),
        radial-gradient(circle at 80% 75%, rgba(18, 183, 106, 0.14), transparent 42%),
        linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 56px 56px, 56px 56px;
      color: var(--text);
      min-height: 100vh;
      line-height: 1.55;
      user-select: none;
    }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 32px 20px 56px; }
    header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 52px;
    }
    .brand {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 8px 22px; border-radius: 999px;
      background: var(--surface); border: 1px solid var(--border);
      box-shadow: 0 0 24px rgba(41, 182, 246, 0.16);
      font-size: 22px; font-weight: 700; color: var(--cyan);
    }
    .gh-link {
      color: var(--muted); text-decoration: none; font-size: 15px; font-weight: 600;
      padding: 8px 18px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.14);
      background: rgba(15, 23, 42, 0.6); transition: 0.2s ease;
    }
    .gh-link:hover { color: #fff; border-color: var(--cyan); }
    .hero {
      text-align: center; max-width: 780px; margin: 0 auto 52px;
      padding: 46px 28px; border-radius: 28px;
      background: linear-gradient(180deg, rgba(16, 33, 58, 0.72), rgba(9, 19, 36, 0.85));
      border: 1px solid rgba(41, 182, 246, 0.3);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55), 0 0 60px rgba(41, 182, 246, 0.12);
      backdrop-filter: blur(16px);
    }
    .pill {
      display: inline-block; padding: 6px 20px; border-radius: 999px;
      background: rgba(18, 183, 106, 0.16); border: 1px solid rgba(18, 183, 106, 0.45);
      color: #6ee7b7; font-size: 15px; font-weight: 700; margin-bottom: 18px;
    }
    h1 {
      font-size: clamp(32px, 5vw, 50px); font-weight: 700; line-height: 1.25;
      margin-bottom: 16px;
    }
    h1 span {
      background: linear-gradient(90deg, #38bdf8, #34d399);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    }
    .sub { font-size: 19px; color: #cbd5e1; margin-bottom: 30px; }
    .actions { display: flex; flex-direction: column; align-items: center; gap: 14px; }
    .btn-primary {
      display: inline-flex; align-items: center; justify-content: center; gap: 10px;
      padding: 16px 40px; border-radius: 16px; border: none; cursor: pointer;
      font-family: inherit;
      background: linear-gradient(135deg, #0284c7, #29b6f6);
      color: #fff; font-size: 20px; font-weight: 700;
      box-shadow: 0 14px 36px rgba(41, 182, 246, 0.4);
      transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
    }
    .btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 44px rgba(41, 182, 246, 0.58); }
    .btn-primary:disabled { opacity: 0.72; cursor: wait; }
    .progress-wrap {
      display: none; width: 320px; background: rgba(15, 23, 42, 0.9);
      border: 1px solid var(--border); border-radius: 999px; overflow: hidden; height: 10px;
    }
    .progress-bar {
      width: 0%; height: 100%;
      background: linear-gradient(90deg, var(--cyan), var(--green));
      transition: width 0.12s linear;
    }
    .status-text { font-size: 15px; color: var(--cyan); min-height: 22px; }
    .meta { margin-top: 6px; font-size: 14px; color: var(--muted); }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 18px; margin-bottom: 44px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 20px; padding: 24px; backdrop-filter: blur(12px);
      transition: transform 0.2s ease, border-color 0.2s ease;
    }
    .card:hover { transform: translateY(-3px); border-color: rgba(41, 182, 246, 0.6); }
    .card h3 { font-size: 20px; color: var(--cyan); margin-bottom: 8px; }
    .card p { font-size: 16px; color: #cbd5e1; }
    .steps {
      background: var(--surface); border: 1px solid rgba(18, 183, 106, 0.35);
      border-radius: 22px; padding: 28px 32px;
    }
    .steps h2 { font-size: 24px; color: #6ee7b7; margin-bottom: 14px; }
    .steps ol { padding-left: 20px; color: #e2e8f0; display: grid; gap: 10px; font-size: 17px; }
    footer { text-align: center; margin-top: 44px; font-size: 14px; color: var(--muted); }
  </style>
</head>
<body oncontextmenu="return false;">
  <div class="wrap">
    <header>
      <div class="brand">সুরলিপি</div>
      <a class="gh-link" href="https://github.com/surlipi/Keyboard" target="_blank" rel="noopener">গিটহাব →</a>
    </header>

    <section class="hero">
      <div class="pill">উইন্ডোজ পিসি · সম্পূর্ণ ফ্রি</div>
      <h1>নির্ভুল বাংলা ও ভয়েস টাইপিং <span>এখন এক ক্লিকেই</span></h1>
      <p class="sub">
        কোনো বাড়তি সফটওয়্যার ছাড়াই ইউনিকোড, ক্লাসিক ও বাংলিশ মোডে দ্রুত বাংলা লিখুন।
      </p>
      <div class="actions">
        <button id="dlBtn" class="btn-primary" type="button" ${hasFile ? "" : "disabled"}>
          ${hasFile ? "⬇ সুরলিপি ডাউনলোড করুন" : "ফাইল প্রস্তুত হচ্ছে..."}
        </button>
        <div id="progWrap" class="progress-wrap">
          <div id="progBar" class="progress-bar"></div>
        </div>
        <div id="dlStatus" class="status-text"></div>
      </div>
      <div class="meta">উইন্ডোজ ১০ / ১১ · ${fileSizeMB} মেগাবাইট</div>
    </section>

    <section class="grid">
      <div class="card">
        <h3>তিনটি মোড একসাথে</h3>
        <p>এক ক্লিকেই ইউনিকোড, ক্লাসিক ও বাংলিশ মোডে বাংলা লিখুন।</p>
      </div>
      <div class="card">
        <h3>৫,১৩,০০০+ শব্দের লাইব্রেরি</h3>
        <p>দুই অক্ষর লিখলেই সাথে সাথে ১২টি সঠিক বানানের সাজেশন।</p>
      </div>
      <div class="card">
        <h3>দ্রুত শব্দ নির্বাচন</h3>
        <p>ক্লিক করে বা ১–৯ চেপেই মুহূর্তে নির্ভুল শব্দ বসান।</p>
      </div>
      <div class="card">
        <h3>শব্দ ও শর্টকাট</h3>
        <p>বড় লেখা সেভ করে শর্টকাট + স্পেস চাপলেই পূর্ণ বাক্য আসবে।</p>
      </div>
      <div class="card">
        <h3>স্মার্ট ভয়েস টাইপিং</h3>
        <p>মুখে বললেই বাংলা লেখা হবে—সাথে স্বয়ংক্রিয় যতিচিহ্ন।</p>
      </div>
      <div class="card">
        <h3>অফলাইন সুবিধা</h3>
        <p>ইন্টারনেট ছাড়াই বাংলা টাইপিং ও সাজেশন ব্যবহার করুন।</p>
      </div>
    </section>

    <section class="steps">
      <h2>সহজ ইনস্টলেশন</h2>
      <ol>
        <li><strong>সুরলিপি ডাউনলোড করুন</strong> বাটনে ক্লিক করে ইনস্টলার নামিয়ে নিন।</li>
        <li>ফাইলটি খুলে <strong>নেক্সট → ইনস্টল</strong> চাপুন (কোনো লগইন লাগবে না)।</li>
        <li>ইনস্টল শেষে ওপরে ফ্লোটিং বার চালু হবে ও পিসি অন হলেই নিজে থেকে চলবে।</li>
      </ol>
    </section>

    <footer>© সুরলিপি · সর্বস্বত্ব সংরক্ষিত</footer>
  </div>

  <script>
    (function () {
      const TOKEN = ${JSON.stringify(token)};
      const EXP = ${JSON.stringify(String(exp))};

      const btn = document.getElementById("dlBtn");
      const progWrap = document.getElementById("progWrap");
      const progBar = document.getElementById("progBar");
      const statusEl = document.getElementById("dlStatus");

      btn.addEventListener("click", async function () {
        btn.disabled = true;
        progWrap.style.display = "block";
        progBar.style.width = "0%";
        statusEl.textContent = "ডাউনলোড শুরু হচ্ছে...";

        try {
          const res = await fetch("/dl?t=" + encodeURIComponent(TOKEN) + "&exp=" + encodeURIComponent(EXP), {
            cache: "no-store",
            credentials: "same-origin",
          });
          if (res.status === 403 || res.status === 401) {
            statusEl.textContent = "সেশন মেয়াদ শেষ, পেজ রিফ্রেশ হচ্ছে...";
            setTimeout(() => location.reload(), 900);
            return;
          }
          if (!res.ok) throw new Error("HTTP " + res.status);

          const total = Number(res.headers.get("content-length") || 0);
          const reader = res.body.getReader();
          const chunks = [];
          let received = 0;

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.length;
            if (total > 0) {
              const pct = Math.round((received / total) * 100);
              progBar.style.width = pct + "%";
              statusEl.textContent = "ডাউনলোড হচ্ছে: " + pct + "%";
            }
          }

          const blob = new Blob(chunks, { type: "application/octet-stream" });
          const blobUrl = URL.createObjectURL(blob);
          const tempLink = document.createElement("a");
          tempLink.href = blobUrl;
          tempLink.download = "Surlipi_Setup.exe";
          document.body.appendChild(tempLink);
          tempLink.click();
          tempLink.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);

          progBar.style.width = "100%";
          statusEl.textContent = "ডাউনলোড সম্পন্ন ✓";
        } catch (err) {
          statusEl.textContent = "ডাউনলোড ব্যর্থ হয়েছে, অনুগ্রহ করে আবার চেষ্টা করুন।";
        } finally {
          btn.disabled = false;
        }
      });
    })();
  </script>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const secret = env.TOKEN_SECRET || "surlipi-fallback-secret-2026";

    if (url.pathname === "/" || url.pathname === "") {
      const latest = await getLatestR2File(env.SUR_BUCKET);
      const exp = Date.now() + TOKEN_TTL_MS;
      const token = latest ? await signToken(secret, exp, latest.key) : "";
      const html = renderLandingHtml({
        token,
        exp,
        fileSizeMB: latest ? formatMB(latest.size) : "৭৫.৫",
        hasFile: Boolean(latest),
      });
      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
        },
      });
    }

    if (url.pathname === "/dl") {
      const referer = request.headers.get("Referer") || "";
      if (!referer.startsWith(url.origin)) {
        return Response.redirect(url.origin, 302);
      }

      const token = url.searchParams.get("t") || "";
      const exp = Number(url.searchParams.get("exp") || 0);
      if (!token || !exp || Date.now() > exp) {
        return new Response("Expired", { status: 403 });
      }

      const latest = await getLatestR2File(env.SUR_BUCKET);
      if (!latest) {
        return new Response("Not found", { status: 404 });
      }

      const expected = await signToken(secret, exp, latest.key);
      if (token !== expected) {
        return new Response("Forbidden", { status: 403 });
      }

      const object = await env.SUR_BUCKET.get(latest.key);
      if (!object) {
        return new Response("Not found", { status: 404 });
      }

      const headers = new Headers();
      headers.set("Content-Type", "application/octet-stream");
      headers.set("Content-Length", String(object.size));
      headers.set("Cache-Control", "no-store");

      return new Response(object.body, { headers });
    }

    return Response.redirect(url.origin, 302);
  },
};
