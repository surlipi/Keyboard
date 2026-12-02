const GITHUB_REPO = "https://github.com/surlipi/Keyboard";
const FILE_KEY = "File/Surlipi_Setup.exe";

const LANDING_HTML = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>সুরলিপি (Surlipi) — স্মার্ট বাংলা ও ভয়েস টাইপিং</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #060e1f;
      --surface: rgba(13, 27, 46, 0.78);
      --border: rgba(41, 182, 246, 0.28);
      --cyan: #29b6f6;
      --green: #12b76a;
      --text: #f8fafc;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Hind Siliguri", system-ui, -apple-system, sans-serif;
      background: radial-gradient(circle at 15% 15%, rgba(41, 182, 246, 0.16), transparent 42%),
                  radial-gradient(circle at 85% 80%, rgba(18, 183, 106, 0.14), transparent 45%),
                  var(--bg);
      color: var(--text);
      min-height: 100vh;
      line-height: 1.6;
    }
    .wrap { max-width: 1060px; margin: 0 auto; padding: 36px 20px 64px; }
    header {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 56px;
    }
    .brand {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 8px 18px; border-radius: 999px;
      background: var(--surface); border: 1px solid var(--border);
      font-size: 20px; font-weight: 700; color: var(--cyan);
    }
    .gh-link {
      color: var(--muted); text-decoration: none; font-size: 15px; font-weight: 600;
      padding: 8px 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.12);
      transition: 0.2s ease;
    }
    .gh-link:hover { color: #fff; border-color: var(--cyan); }
    .hero { text-align: center; max-width: 780px; margin: 0 auto 56px; }
    .pill {
      display: inline-block; padding: 6px 18px; border-radius: 999px;
      background: rgba(18, 183, 106, 0.14); border: 1px solid rgba(18, 183, 106, 0.45);
      color: var(--green); font-size: 15px; font-weight: 700; margin-bottom: 18px;
    }
    h1 {
      font-size: clamp(32px, 5vw, 52px); font-weight: 700; line-height: 1.25;
      margin-bottom: 18px;
    }
    h1 span { color: var(--cyan); }
    .sub { font-size: 19px; color: var(--muted); margin-bottom: 32px; }
    .actions { display: flex; flex-wrap: wrap; gap: 14px; justify-content: center; }
    .btn-primary {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 15px 34px; border-radius: 14px;
      background: linear-gradient(135deg, #0284c7, #29b6f6);
      color: #fff; text-decoration: none; font-size: 19px; font-weight: 700;
      box-shadow: 0 12px 34px rgba(41, 182, 246, 0.35);
      transition: transform 0.18s ease, box-shadow 0.18s ease;
    }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 40px rgba(41, 182, 246, 0.5); }
    .meta { margin-top: 14px; font-size: 14px; color: var(--muted); }
    .grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 18px; margin-bottom: 48px;
    }
    .card {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 18px; padding: 24px; backdrop-filter: blur(12px);
    }
    .card h3 { font-size: 20px; color: var(--cyan); margin-bottom: 8px; }
    .card p { font-size: 16px; color: #cbd5e1; }
    .steps {
      background: var(--surface); border: 1px solid rgba(18, 183, 106, 0.35);
      border-radius: 20px; padding: 28px 32px;
    }
    .steps h2 { font-size: 24px; color: var(--green); margin-bottom: 14px; }
    .steps ol { padding-left: 20px; color: #e2e8f0; display: grid; gap: 8px; font-size: 17px; }
    footer { text-align: center; margin-top: 48px; font-size: 14px; color: var(--muted); }
  </style>
</head>
<body>
  <div class="wrap">
    <header>
      <div class="brand">সুরলিপি · Surlipi</div>
      <a class="gh-link" href="${GITHUB_REPO}" target="_blank" rel="noopener">GitHub রিপোজিটরি →</a>
    </header>

    <section class="hero">
      <div class="pill">উইন্ডোজ পিসি ও ল্যাপটপ · সম্পূর্ণ ফ্রি</div>
      <h1>নির্ভুল বাংলা ও ভয়েস টাইপিং <span>এখন এক ক্লিকেই</span></h1>
      <p class="sub">
        আলাদা কোনো সফটওয়্যার বা লগইন ছাড়াই ইউনিকোড, ক্লাসিক ও বাংলিশ মোডে দ্রুত বাংলা লিখুন—সাথে ৫,১৩,০০০+ শব্দের লাইভ সাজেশন ও স্মার্ট ভয়েস টাইপিং।
      </p>
      <div class="actions">
        <a class="btn-primary" href="/download">
          <span>⬇ সুরলিপি ডাউনলোড করুন</span>
        </a>
      </div>
      <div class="meta">Windows 10 / 11 (64-bit) · Surlipi_Setup.exe (৭৫.৫ MB)</div>
    </section>

    <section class="grid">
      <div class="card">
        <h3>তিনটি মোড একসাথে</h3>
        <p>ফ্লোটিং বারে এক ক্লিকেই ইউনিকোড, ক্লাসিক ও বাংলিশ মোডে লেখার সুবিধা।</p>
      </div>
      <div class="card">
        <h3>৫,১৩,০০০+ শব্দের লাইব্রেরি</h3>
        <p>২–৩টি অক্ষর লিখলেই সাথে সাথে ১২টি নির্ভুল বাংলাদেশি শব্দের লাইভ সাজেশন।</p>
      </div>
      <div class="card">
        <h3>দ্রুত শব্দ নির্বাচন</h3>
        <p>সাজেশন বক্সে ক্লিক করে অথবা কিবোর্ডের ১ থেকে ৯ চেপে মুহূর্তেই শব্দ বসান।</p>
      </div>
      <div class="card">
        <h3>শব্দ ও শর্টকাট</h3>
        <p>বড় বাক্য বা লেখা সংরক্ষণ করে শর্টকাট + স্পেস চাপলেই পূর্ণ লেখা চলে আসবে।</p>
      </div>
      <div class="card">
        <h3>স্মার্ট ভয়েস টাইপিং</h3>
        <p>মুখে বললেই বাংলা লেখা হবে—সাথে বাক্যের ধরন বুঝে স্বয়ংক্রিয় যতিচিহ্ন (।, ,, ?, !)।</p>
      </div>
      <div class="card">
        <h3>সম্পূর্ণ অফলাইন টাইপিং</h3>
        <p>বাংলা টাইপিং ও বানান সাজেশন ইন্টারনেট ছাড়াই চলে (শুধু ভয়েসের জন্য ইন্টারনেট লাগে)।</p>
      </div>
    </section>

    <section class="steps">
      <h2>ইনস্টলেশন নির্দেশিকা</h2>
      <ol>
        <li>ওপরের <strong>সুরলিপি ডাউনলোড করুন</strong> বাটনে ক্লিক করে <code>Surlipi_Setup.exe</code> নামিয়ে নিন।</li>
        <li>ফাইলটি ওপেন করে <strong>Next → Install</strong> ক্লিক করুন (কোনো ইমেইল বা সাইন-আপ লাগবে না)।</li>
        <li>ইনস্টল শেষে স্ক্রিনের ওপরে সুরলিপি ফ্লোটিং বার চালু হবে এবং পিসি চালু হলেই স্বয়ংক্রিয়ভাবে চালু থাকবে।</li>
      </ol>
    </section>

    <footer>© সুরলিপি (Surlipi) · নিরাপদ ডাউনলোড সিস্টেম</footer>
  </div>
</body>
</html>`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "") {
      return new Response(LANDING_HTML, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=300",
        },
      });
    }

    if (url.pathname !== "/download") {
      return Response.redirect(url.origin, 302);
    }

    const referer = request.headers.get("Referer") || "";
    const allowed =
      referer.startsWith(url.origin) ||
      referer.startsWith("https://github.com/");

    // অন্য কোনো ওয়েবসাইট বা ডাইরেক্ট কপি-পেস্ট করা লিংক হলে ল্যান্ডিং পেজে পাঠিয়ে দেবে
    if (!allowed) {
      return Response.redirect(url.origin, 302);
    }

    const object = await env.SUR_BUCKET.get(FILE_KEY);
    if (!object) {
      return new Response("File not found", { status: 404 });
    }

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    headers.set("etag", object.httpEtag);
    headers.set("Content-Disposition", 'attachment; filename="Surlipi_Setup.exe"');
    headers.set("Cache-Control", "no-store");

    return new Response(object.body, { headers });
  },
};
