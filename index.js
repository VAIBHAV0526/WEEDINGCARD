<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>शुभ विवाह - गौरी शंकर सिंह & नन्दनी सिंह</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Devanagari:wght@400;500;600;700&family=Tiro+Devanagari+Hindi:ital@0;1&display=swap" rel="stylesheet">
<style>
  :root {
    --gold: #c9932a;
    --gold-light: #f0c060;
    --gold-pale: #fdf3dc;
    --crimson: #8b1a1a;
    --crimson-light: #c0392b;
    --cream: #fdf8f0;
    --deep: #2c1010;
    --rose: #f5c6c6;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    background: var(--deep);
    font-family: 'Noto Serif Devanagari', serif;
    overflow-x: hidden;
    cursor: default;
  }

  /* ── PARTICLES ── */
  #particles-canvas {
    position: fixed; top: 0; left: 0;
    width: 100%; height: 100%;
    pointer-events: none; z-index: 0;
  }

  /* ── SCROLL CONTAINER ── */
  .page {
    position: relative;
    z-index: 1;
    padding: 0 0 80px;
  }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    position: relative;
    background: radial-gradient(ellipse at center, #3d1212 0%, #1a0808 60%, #0d0404 100%);
    overflow: hidden;
    text-align: center;
    padding: 40px 20px;
  }

  .hero::before {
    content: '';
    position: absolute; inset: 0;
    background: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c9932a' fill-opacity='0.04'%3E%3Cpath d='M40 0 L45 35 L80 40 L45 45 L40 80 L35 45 L0 40 L35 35Z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    animation: bgShift 20s linear infinite;
  }

  @keyframes bgShift { from { background-position: 0 0; } to { background-position: 80px 80px; } }

  .mandala-ring {
    position: absolute;
    border: 1px solid rgba(201,147,42,0.15);
    border-radius: 50%;
    animation: spin linear infinite;
  }

  @keyframes spin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }

  .hero-ganesh {
    font-size: 2rem;
    color: var(--gold-light);
    margin-bottom: 10px;
    animation: glow 2s ease-in-out infinite alternate;
    position: relative; z-index: 2;
  }

  @keyframes glow {
    from { text-shadow: 0 0 10px var(--gold), 0 0 20px var(--gold); }
    to { text-shadow: 0 0 20px var(--gold-light), 0 0 40px var(--gold-light), 0 0 60px var(--gold); }
  }

  .hero-shloka {
    color: rgba(201,147,42,0.7);
    font-size: 0.8rem;
    letter-spacing: 0.05em;
    line-height: 1.8;
    margin-bottom: 30px;
    position: relative; z-index: 2;
    opacity: 0;
    animation: fadeUp 1s 0.5s forwards;
  }

  .hero-divider {
    width: 200px; height: 2px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
    margin: 16px auto;
    position: relative; z-index: 2;
  }

  .hero-title {
    position: relative; z-index: 2;
    opacity: 0;
    animation: fadeUp 1s 0.8s forwards;
  }

  .hero-names {
    display: flex; align-items: center; justify-content: center;
    gap: 20px; flex-wrap: wrap;
    position: relative; z-index: 2;
    opacity: 0;
    animation: fadeUp 1s 1.2s forwards;
  }

  .hero-name-block { text-align: center; }

  .hero-name {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: clamp(2rem, 6vw, 3.8rem);
    color: var(--gold-light);
    line-height: 1.2;
    text-shadow: 0 0 30px rgba(201,147,42,0.5);
  }

  .hero-subtitle {
    color: rgba(240,192,96,0.7);
    font-size: 0.8rem;
    margin-top: 4px;
    letter-spacing: 0.08em;
  }

  .sang {
    font-size: clamp(1.5rem, 5vw, 2.5rem);
    color: var(--crimson-light);
    font-family: 'Tiro Devanagari Hindi', serif;
    text-shadow: 0 0 20px rgba(192,57,43,0.6);
    animation: pulse 2s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }

  .hero-date-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: linear-gradient(135deg, var(--crimson), #6b1212);
    border: 1px solid var(--gold);
    border-radius: 30px;
    padding: 10px 28px;
    color: var(--gold-light);
    font-size: 1rem;
    margin-top: 28px;
    position: relative; z-index: 2;
    opacity: 0;
    animation: fadeUp 1s 1.6s forwards;
    box-shadow: 0 4px 20px rgba(139,26,26,0.5), inset 0 1px 0 rgba(255,255,255,0.1);
  }

  /* ── SECTION LABEL ── */
  .section-label {
    text-align: center;
    padding: 60px 20px 0;
  }

  .section-label h2 {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: clamp(1.5rem, 5vw, 2.5rem);
    color: var(--gold-light);
    position: relative; display: inline-block;
  }

  .section-label h2::before,
  .section-label h2::after {
    content: '❧';
    color: var(--gold);
    margin: 0 12px;
    opacity: 0.7;
  }

  /* ── CARDS GRID ── */
  .cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 24px;
    max-width: 1100px;
    margin: 40px auto 0;
    padding: 0 20px;
  }

  .card {
    background: linear-gradient(145deg, #2a0e0e, #1e0a0a);
    border: 1px solid rgba(201,147,42,0.3);
    border-radius: 16px;
    padding: 32px 28px;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s, transform 0.7s, box-shadow 0.4s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  }

  .card.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .card:hover {
    box-shadow: 0 16px 60px rgba(201,147,42,0.2), 0 0 0 1px rgba(201,147,42,0.4);
    transform: translateY(-4px);
  }

  .card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, transparent, var(--gold), var(--gold-light), var(--gold), transparent);
  }

  .card::after {
    content: '';
    position: absolute;
    bottom: -60px; right: -60px;
    width: 140px; height: 140px;
    background: radial-gradient(circle, rgba(201,147,42,0.06) 0%, transparent 70%);
    border-radius: 50%;
  }

  .card-icon {
    font-size: 2.5rem;
    margin-bottom: 12px;
    display: block;
    animation: float 3s ease-in-out infinite;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  .card-tag {
    display: inline-block;
    background: rgba(201,147,42,0.15);
    color: var(--gold);
    font-size: 0.68rem;
    letter-spacing: 0.12em;
    padding: 3px 12px;
    border-radius: 20px;
    border: 1px solid rgba(201,147,42,0.3);
    margin-bottom: 14px;
  }

  .card h3 {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.6rem;
    color: var(--gold-light);
    line-height: 1.3;
    margin-bottom: 12px;
  }

  .card-date {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(139,26,26,0.4);
    border: 1px solid rgba(192,57,43,0.4);
    color: #f5a0a0;
    font-size: 0.85rem;
    padding: 6px 16px;
    border-radius: 8px;
    margin-bottom: 16px;
  }

  .card p {
    color: rgba(240,192,96,0.65);
    font-size: 0.9rem;
    line-height: 1.8;
  }

  .card p strong {
    color: rgba(240,192,96,0.9);
  }

  /* ── EVENTS TIMELINE ── */
  .timeline {
    max-width: 700px;
    margin: 40px auto 0;
    padding: 0 20px;
  }

  .timeline-item {
    display: flex; gap: 20px;
    margin-bottom: 32px;
    opacity: 0; transform: translateX(-30px);
    transition: opacity 0.6s, transform 0.6s;
  }

  .timeline-item.visible { opacity: 1; transform: translateX(0); }

  .tl-dot-col { display: flex; flex-direction: column; align-items: center; }

  .tl-dot {
    width: 48px; height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--crimson), #6b1212);
    border: 2px solid var(--gold);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.4rem;
    flex-shrink: 0;
    box-shadow: 0 0 20px rgba(201,147,42,0.3);
  }

  .tl-line {
    width: 2px;
    flex: 1; min-height: 20px;
    background: linear-gradient(to bottom, var(--gold), transparent);
    margin-top: 6px;
  }

  .tl-content {
    background: linear-gradient(145deg, #2a0e0e, #1e0a0a);
    border: 1px solid rgba(201,147,42,0.25);
    border-radius: 12px;
    padding: 20px 24px;
    flex: 1;
    box-shadow: 0 4px 20px rgba(0,0,0,0.4);
    position: relative;
  }

  .tl-content::before {
    content: '';
    position: absolute;
    top: 16px; left: -8px;
    width: 16px; height: 16px;
    background: #2a0e0e;
    border-left: 1px solid rgba(201,147,42,0.25);
    border-bottom: 1px solid rgba(201,147,42,0.25);
    transform: rotate(45deg);
  }

  .tl-content h4 {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.3rem;
    color: var(--gold-light);
    margin-bottom: 6px;
  }

  .tl-content .tl-date { color: #f5a0a0; font-size: 0.85rem; margin-bottom: 4px; }
  .tl-content .tl-day { color: rgba(240,192,96,0.5); font-size: 0.8rem; }

  /* ── FAMILY SECTION ── */
  .family-section {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .family-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    margin-top: 40px;
  }

  @media (max-width: 600px) { .family-grid { grid-template-columns: 1fr; } }

  .family-card {
    background: linear-gradient(145deg, #2a0e0e, #1e0a0a);
    border: 1px solid rgba(201,147,42,0.3);
    border-radius: 16px;
    padding: 28px;
    opacity: 0; transform: scale(0.95);
    transition: opacity 0.7s, transform 0.7s, box-shadow 0.4s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
    position: relative; overflow: hidden;
  }

  .family-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, transparent, var(--gold), transparent);
  }

  .family-card.visible { opacity: 1; transform: scale(1); }
  .family-card:hover { box-shadow: 0 16px 60px rgba(201,147,42,0.15); }

  .family-badge {
    display: inline-block;
    background: rgba(201,147,42,0.1);
    border: 1px solid rgba(201,147,42,0.35);
    color: var(--gold);
    font-size: 0.7rem;
    letter-spacing: 0.1em;
    padding: 4px 14px; border-radius: 20px;
    margin-bottom: 14px;
  }

  .family-name {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.5rem;
    color: var(--gold-light);
    margin-bottom: 14px;
    text-shadow: 0 0 20px rgba(201,147,42,0.3);
  }

  .family-detail {
    color: rgba(240,192,96,0.65);
    font-size: 0.85rem;
    line-height: 2;
  }

  .family-detail .label {
    color: rgba(240,192,96,0.4);
    font-size: 0.72rem;
    letter-spacing: 0.08em;
    display: block;
    margin-top: 10px;
  }

  .family-detail strong {
    color: rgba(240,192,96,0.85);
  }

  /* ── NAMES LIST ── */
  .names-card {
    max-width: 1000px;
    margin: 40px auto 0;
    padding: 0 20px;
  }

  .names-inner {
    background: linear-gradient(145deg, #2a0e0e, #1e0a0a);
    border: 1px solid rgba(201,147,42,0.3);
    border-radius: 16px;
    padding: 36px;
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.7s, transform 0.7s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.5);
  }

  .names-inner.visible { opacity: 1; transform: translateY(0); }

  .names-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-top: 24px;
  }

  @media (max-width: 600px) { .names-grid { grid-template-columns: 1fr; } }

  .names-col h4 {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.1rem;
    color: var(--gold-light);
    border-bottom: 1px solid rgba(201,147,42,0.2);
    padding-bottom: 8px;
    margin-bottom: 12px;
  }

  .name-tag {
    display: inline-block;
    background: rgba(139,26,26,0.3);
    border: 1px solid rgba(192,57,43,0.25);
    color: rgba(240,192,96,0.8);
    font-size: 0.8rem;
    padding: 4px 12px;
    border-radius: 20px;
    margin: 3px 2px;
    transition: background 0.3s, color 0.3s;
  }

  .name-tag:hover {
    background: rgba(201,147,42,0.2);
    color: var(--gold-light);
    border-color: rgba(201,147,42,0.4);
  }

  /* ── CONTACT CARD ── */
  .contact-card {
    max-width: 600px;
    margin: 40px auto 0;
    padding: 0 20px;
  }

  .contact-inner {
    background: linear-gradient(145deg, #3d1010, #2a0808);
    border: 2px solid rgba(201,147,42,0.4);
    border-radius: 20px;
    padding: 40px 36px;
    text-align: center;
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.7s, transform 0.7s;
    box-shadow: 0 20px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.05);
    position: relative; overflow: hidden;
  }

  .contact-inner::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at top, rgba(201,147,42,0.08) 0%, transparent 60%);
  }

  .contact-inner.visible { opacity: 1; transform: translateY(0); }

  .contact-sender {
    color: rgba(240,192,96,0.6);
    font-size: 0.75rem;
    letter-spacing: 0.15em;
    margin-bottom: 10px;
  }

  .contact-names {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.4rem;
    color: var(--gold-light);
    line-height: 1.7;
    margin-bottom: 10px;
  }

  .contact-address {
    color: rgba(240,192,96,0.55);
    font-size: 0.85rem;
    line-height: 1.7;
    margin-bottom: 20px;
  }

  .contact-phones {
    display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;
  }

  .phone-btn {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(201,147,42,0.15);
    border: 1px solid rgba(201,147,42,0.4);
    color: var(--gold-light);
    padding: 10px 20px; border-radius: 40px;
    text-decoration: none; font-size: 0.9rem;
    transition: background 0.3s, transform 0.2s;
    font-family: 'Noto Serif Devanagari', serif;
  }

  .phone-btn:hover {
    background: rgba(201,147,42,0.3);
    transform: translateY(-2px);
  }

  /* ── BAL AAGRAH ── */
  .bal-aagrah {
    max-width: 700px;
    margin: 40px auto 0;
    padding: 0 20px;
    text-align: center;
  }

  .bal-inner {
    background: linear-gradient(135deg, rgba(139,26,26,0.3), rgba(42,14,14,0.8));
    border: 1px solid rgba(201,147,42,0.25);
    border-radius: 16px;
    padding: 32px;
    opacity: 0; transform: translateY(30px);
    transition: opacity 0.7s, transform 0.7s;
    font-style: italic;
    color: rgba(240,192,96,0.75);
    line-height: 2;
    font-size: 1rem;
  }

  .bal-inner.visible { opacity: 1; transform: translateY(0); }

  .bal-inner .bal-title {
    font-family: 'Tiro Devanagari Hindi', serif;
    font-size: 1.2rem;
    color: var(--gold);
    font-style: normal;
    margin-bottom: 12px;
    display: block;
  }

  .bal-inner .bal-children {
    font-style: normal;
    color: var(--gold-light);
    font-size: 0.9rem;
    margin-top: 12px;
    opacity: 0.8;
  }

  /* ── FOOTER ── */
  .footer {
    text-align: center;
    padding: 60px 20px 40px;
    color: rgba(201,147,42,0.3);
    font-size: 0.8rem;
    letter-spacing: 0.08em;
  }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* ── DIYA FLOAT ── */
  .diya { display: inline-block; animation: diyas 2.5s ease-in-out infinite; }
  .diya:nth-child(2) { animation-delay: 0.4s; }
  .diya:nth-child(3) { animation-delay: 0.8s; }
  @keyframes diyas {
    0%, 100% { transform: translateY(0) rotate(-3deg); }
    50% { transform: translateY(-8px) rotate(3deg); }
  }

  /* ── SECTION DIVIDER ── */
  .sec-divider {
    display: flex; align-items: center; gap: 16px;
    max-width: 600px; margin: 60px auto 0; padding: 0 20px;
  }

  .sec-divider::before, .sec-divider::after {
    content: ''; flex: 1; height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,147,42,0.4), transparent);
  }

  .sec-divider span {
    color: rgba(201,147,42,0.5); font-size: 1.2rem; white-space: nowrap;
  }

  /* ── RESPONSIVE ── */
  @media (max-width: 480px) {
    .cards-grid { grid-template-columns: 1fr; }
    .card { padding: 24px 20px; }
    .names-grid { grid-template-columns: 1fr 1fr; }
  }
</style>
</head>
<body>

<canvas id="particles-canvas"></canvas>

<div class="page">

  <!-- ── HERO ── -->
  <section class="hero">
    <div class="mandala-ring" style="width:600px;height:600px;top:50%;left:50%;animation-duration:30s;"></div>
    <div class="mandala-ring" style="width:400px;height:400px;top:50%;left:50%;animation-duration:20s;animation-direction:reverse;"></div>
    <div class="mandala-ring" style="width:200px;height:200px;top:50%;left:50%;animation-duration:12s;"></div>

    <div class="hero-ganesh">🕉️ श्री गणेशाय नमः 🕉️</div>

    <p class="hero-shloka">
      वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।<br>
      निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥
    </p>

    <div class="hero-divider"></div>

    <div class="hero-title" style="color: rgba(201,147,42,0.55); font-size:0.75rem; letter-spacing:0.2em; margin-bottom: 24px;">
      ✦ शुभ विवाह निमंत्रण ✦
    </div>

    <div class="hero-names">
      <div class="hero-name-block">
        <div class="hero-name">चि॰ गौरी शंकर सिंह</div>
        <div class="hero-subtitle">वर</div>
      </div>
      <div class="sang">संग</div>
      <div class="hero-name-block">
        <div class="hero-name">आयु॰ नन्दनी सिंह</div>
        <div class="hero-subtitle">वधू</div>
      </div>
    </div>

    <div class="hero-date-badge">
      🌸 &nbsp; विवाह दिनांक: <strong>24 जून 2026</strong> &nbsp; 🌸
    </div>
  </section>

  <!-- ── AASHIRWAD ── -->
  <div class="sec-divider"><span>🪔 मांगलिक कार्यक्रम 🪔</span></div>

  <!-- ── EVENT CARDS ── -->
  <div class="section-label">
    <h2>शुभ कार्यक्रम</h2>
  </div>

  <div class="cards-grid">
    <div class="card" data-delay="0">
      <span class="card-icon">🪔</span>
      <span class="card-tag">प्रथम कार्यक्रम</span>
      <h3>शुभ तिलकोत्सव एवं प्रीतिभोज</h3>
      <div class="card-date">📅 10 मई 2026</div>
      <p>
        <strong>दिन:</strong> रविवार<br>
        <strong>समय:</strong> शाम 05:00 बजे<br>
        <strong>स्थल:</strong> ग्रा0 व पो0 अकोहरी, परसपुर (गोण्डा)
      </p>
    </div>

    <div class="card" data-delay="150">
      <span class="card-icon">🌿</span>
      <span class="card-tag">द्वितीय कार्यक्रम</span>
      <h3>तेलपूजन</h3>
      <div class="card-date">📅 23 जून 2026</div>
      <p>
        <strong>दिन:</strong> मंगलवार<br>
        <strong>स्थल:</strong> ग्रा0 व पो0 अकोहरी, परसपुर (गोण्डा)
      </p>
    </div>

    <div class="card" data-delay="300">
      <span class="card-icon">💍</span>
      <span class="card-tag">मुख्य कार्यक्रम</span>
      <h3>शुभ विवाह</h3>
      <div class="card-date">📅 24 जून 2026</div>
      <p>
        <strong>दिन:</strong> बुधवार<br>
        <strong>स्थल:</strong> ग्रा0 व पो0 अकोहरी, परसपुर (गोण्डा)
      </p>
    </div>

    <div class="card" data-delay="450">
      <span class="card-icon">🌺</span>
      <span class="card-tag">अंतिम कार्यक्रम</span>
      <h3>विदाई</h3>
      <div class="card-date">📅 25 जून 2026</div>
      <p>
        <strong>दिन:</strong> गुरूवार<br>
        <strong>स्थल:</strong> ग्रा0 व पो0 अकोहरी, परसपुर (गोण्डा)
      </p>
    </div>
  </div>

  <!-- ── TIMELINE ── -->
  <div class="sec-divider" style="margin-top:60px;"><span>🌸 क्रम सूची 🌸</span></div>

  <div class="section-label">
    <h2>कार्यक्रम क्रम</h2>
  </div>

  <div class="timeline">
    <div class="timeline-item" data-delay="0">
      <div class="tl-dot-col">
        <div class="tl-dot">🪔</div>
        <div class="tl-line"></div>
      </div>
      <div class="tl-content">
        <h4>शुभ तिलकोत्सव एवं प्रीतिभोज</h4>
        <div class="tl-date">10 मई 2026 | शाम 05:00 बजे</div>
        <div class="tl-day">दिन रविवार — अकोहरी, परसपुर (गोण्डा)</div>
      </div>
    </div>
    <div class="timeline-item" data-delay="150">
      <div class="tl-dot-col">
        <div class="tl-dot">🌿</div>
        <div class="tl-line"></div>
      </div>
      <div class="tl-content">
        <h4>तेलपूजन</h4>
        <div class="tl-date">23 जून 2026</div>
        <div class="tl-day">दिन मंगलवार</div>
      </div>
    </div>
    <div class="timeline-item" data-delay="300">
      <div class="tl-dot-col">
        <div class="tl-dot">💍</div>
        <div class="tl-line"></div>
      </div>
      <div class="tl-content">
        <h4>शुभ विवाह</h4>
        <div class="tl-date">24 जून 2026</div>
        <div class="tl-day">दिन बुधवार</div>
      </div>
    </div>
    <div class="timeline-item" data-delay="450">
      <div class="tl-dot-col">
        <div class="tl-dot">🌺</div>
      </div>
      <div class="tl-content">
        <h4>विदाई</h4>
        <div class="tl-date">25 जून 2026</div>
        <div class="tl-day">दिन गुरूवार</div>
      </div>
    </div>
  </div>

  <!-- ── FAMILY ── -->
  <div class="sec-divider"><span>👨‍👩‍👧 परिवार परिचय 👨‍👩‍👧</span></div>

  <div class="section-label">
    <h2>परिवार</h2>
  </div>

  <div class="family-section">
    <div class="family-grid">
      <!-- GROOM SIDE -->
      <div class="family-card" data-delay="0">
        <div class="family-badge">वर पक्ष</div>
        <div class="family-name">चि॰ गौरी शंकर सिंह</div>
        <div class="family-detail">
          <span class="label">सुपौत्र</span>
          श्री शिव प्रताप सिंह<br>एवं स्व॰ ज्ञानवती सिंह

          <span class="label">सुपुत्र</span>
          श्री कमल सिंह<br>एवं श्रीमती रेखा सिंह

          <span class="label">पता</span>
          ग्रा॰ व पो॰ अकोहरी,<br>परसपुर (गोण्डा)
        </div>
      </div>

      <!-- BRIDE SIDE -->
      <div class="family-card" data-delay="200">
        <div class="family-badge">वधू पक्ष</div>
        <div class="family-name">आयु॰ नन्दनी सिंह</div>
        <div class="family-detail">
          <span class="label">सुपौत्री</span>
          स्व॰ राम नरेश सिंह<br>एवं स्व॰ कान्ती सिंह

          <span class="label">सुपुत्री</span>
          श्री कुंवर पाल सिंह<br>एवं स्व॰ सुशीला सिंह

          <span class="label">पता</span>
          ग्रा॰ चड़ैवा, पोस्ट बानेपुर,<br>वजीरगंज, गोण्डा
        </div>
      </div>
    </div>
  </div>

  <!-- ── NAMES ── -->
  <div class="sec-divider"><span>🌻 सहभागी जन 🌻</span></div>

  <div class="section-label">
    <h2>आमंत्रण देने वाले</h2>
  </div>

  <div class="names-card">
    <div class="names-inner">
      <div class="names-grid">
        <div class="names-col">
          <h4>दर्शनाभिलाषी</h4>
          <span class="name-tag">विनीश सिंह</span>
          <span class="name-tag">राहुल सिंह</span>
          <span class="name-tag">विकास सिंह</span>
          <span class="name-tag">अकित सिंह</span>
          <span class="name-tag">अनुज सिंह</span>
          <span class="name-tag">रवि प्रकाश सिंह</span>
          <span class="name-tag">वैभव सिंह</span>
          <span class="name-tag">आदित्य सिंह</span>
          <span class="name-tag">अभिनव</span>
          <span class="name-tag">सक्षम</span>
          <br><span class="name-tag" style="margin-top:8px;">एवं समस्त सिंह परिवार व मित्रगण</span>
        </div>

        <div class="names-col">
          <h4>स्वागताकाँक्षी</h4>
          <span class="name-tag">पवन कुमार सिंह</span>
          <span class="name-tag">नवल कुमार सिंह (डमपू)</span>
        </div>

        <div class="names-col">
          <h4>विनीत</h4>
          <span class="name-tag">शिव प्रताप सिंह</span>
          <span class="name-tag">राम रंग सिंह</span>
          <span class="name-tag">विनोद सिंह</span>
        </div>
      </div>
    </div>
  </div>

  <!-- ── BAL AAGRAH ── -->
  <div class="sec-divider"><span>🌸 बाल आग्रह 🌸</span></div>

  <div class="bal-aagrah">
    <div class="bal-inner">
      <span class="bal-title">-: बाल आग्रह :-</span>
      हल्दी है चन्दन है रिश्तों का बन्धन है<br>
      मेरे भैया की शादी में आप सभी का अभिनन्दन है। ।
      <div class="bal-children">— नित्या, सानवी, अनिका, अक्ष</div>
    </div>
  </div>

  <!-- ── CONTACT ── -->
  <div class="sec-divider"><span>📞 संपर्क करें 📞</span></div>

  <div class="contact-card">
    <div class="contact-inner">
      <div class="contact-sender">प्रेषक</div>
      <div class="contact-names">
        श्री शिव प्रताप सिंह<br>
        श्री कमल सिंह
      </div>
      <div class="contact-address">
        ग्रा॰ व पो॰ अकोहरी, परसपुर, गोण्डा
      </div>
      <div class="contact-phones">
        <a href="tel:9792407085" class="phone-btn">📱 9792407085</a>
        <a href="tel:8318759297" class="phone-btn">📱 8318759297</a>
      </div>
    </div>
  </div>

  <!-- ── FOOTER ── -->
  <div class="footer">
    <div style="font-size:1.5rem; color:rgba(201,147,42,0.4); margin-bottom:12px;">🕉️</div>
    ।। मंगलम् भगवान विष्णु मंगलम् गरूड़ध्वज।।<br>
    ।। मंगलम् पुण्डरीकाक्ष मंगलाय तनोहरि।।<br><br>
    शुभ विवाह — गौरी शंकर सिंह & नन्दनी सिंह · 24 जून 2026
  </div>

</div>

<script>
// ── PARTICLE SYSTEM ──
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const EMOJIS = ['🌸','🌺','✨','🌼','💫','⭐','🍀'];
const particles = [];

class Particle {
  constructor() { this.reset(true); }
  reset(initial = false) {
    this.x = Math.random() * canvas.width;
    this.y = initial ? Math.random() * canvas.height : canvas.height + 20;
    this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
    this.size = 12 + Math.random() * 12;
    this.speed = 0.3 + Math.random() * 0.6;
    this.drift = (Math.random() - 0.5) * 0.5;
    this.alpha = 0.3 + Math.random() * 0.5;
    this.wobble = Math.random() * Math.PI * 2;
    this.wobbleSpeed = 0.015 + Math.random() * 0.02;
  }
  update() {
    this.y -= this.speed;
    this.wobble += this.wobbleSpeed;
    this.x += Math.sin(this.wobble) * 0.5 + this.drift;
    if (this.y < -30) this.reset();
  }
  draw() {
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.font = `${this.size}px serif`;
    ctx.fillText(this.emoji, this.x, this.y);
    ctx.restore();
  }
}

for (let i = 0; i < 35; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card, .timeline-item, .family-card, .names-inner, .contact-inner, .bal-inner').forEach(el => {
  observer.observe(el);
});

// ── CARD STAGGER DELAY ──
document.querySelectorAll('.card').forEach((card, i) => {
  if (!card.dataset.delay) card.dataset.delay = i * 150;
});
</script>
</body>
</html>