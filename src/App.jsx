import { useState, useEffect } from "react";
import pankajPhoto from "./assets/pankaj.png";

const WHATSAPP = "9420424760"; // change to your WhatsApp number

const T = {
  en: {
    nav: ["How it works", "Pricing", "Reviews", "Contact"],
    h1: "Love is blind. Your background check shouldn’t be.",
    sub: "Discreet, legal pre-marriage verification in Chhatrapati Sambhajinagar. Because “we’re just friends” is not a document.",
    cta: "Book a verification",
    caseT: "Subject profile", ready: "Report ready ✓", hint: "Pakka check before the pakka rishta.",
    checks: ["Identity", "Past relationships", "Current relationship status", "Family background", "Neighbourhood reputation"],
    howT: "How it works", howSub: "Three steps. No drama, no detectives hiding in bushes.",
    steps: [["Tell us the basics", "Share the name, city and details you already know. Everything stays confidential."], ["We verify, legally", "Our team checks records, references and background through lawful inquiry only."], ["Get your report", "A clear written report, plus a call to walk you through what we found."]],
    exT: "A few words about exes",
    ex: ["An ex is like an old phone. Thrown away, but the number is still saved.", "“We’re just friends” is the funniest line in any language.", "If the ex comes back, he’s not an ex. He’s the next. Check first.", "We check that the past stayed in the past."],
    priceT: "Pick your peace of mind", priceSub: "Cheaper than one wedding band. Way cheaper than a divorce lawyer.",
    plans: [
      ["Basic Check", "₹4,999", "For the “I’m 90% sure” crowd.", ["Identity verification", "Job and employer check", "Address verification", "Report in 5 days"]],
      ["Deep Check", "₹9,999", "Most popular. Mummy approved.", ["Everything in Basic", "Past relationship check", "Family background", "Neighbourhood reputation", "Past marriage or engagement", "Report in 7 days"]],
      ["Premium Check", "₹17,999", "For when the rishta is serious.", ["Everything in Deep", "Current relationship status", "Workplace and native place inquiry", "Detailed written report", "Call with the investigator"]],
    ],
    choose: "Choose", addon: "Express add-on: get Basic or Deep in 48 hours for ₹3,000 extra.",
    doT: "What we do", doP: "Reference calls, record checks and discreet field inquiries. All within Indian law.",
    noT: "What we never do", noP: "No phone tapping, no location tracking, no hacking accounts, no following anyone. If someone offers you that, run.",
    revT: "What our clients say", sample: "Be aware. Tears can be emotional, but they aren't always evidence of innocence.",
    faqT: "Questions",
    faq: [["Do you check past relationships?", "Yes, through lawful inquiry with references and people who know her. No phone records, no hacking."], ["Will she find out?", "Our inquiries are discreet. We never reveal who asked for the check."], ["Can my family book it for me?", "Yes. Parents book most of our checks. We’re used to it."]],
    formT: "Book a verification", formSub: "Fill this in and we’ll call you within 24 hours.",
    f: ["Your name", "Phone number", "City", "Package", "Anything we should know?", "I agree that PakkaCheck can store and use these details to contact me about my request.", "Send on WhatsApp", "Request sent. We’ll call you within 24 hours."],
  },
  mr: {
    nav: ["प्रक्रिया", "किंमत", "अनुभव", "संपर्क"],
    h1: "प्रेम आंधळं असतं. तुमची चौकशी नाही.",
    sub: "छत्रपती संभाजीनगरमध्ये गोपनीय आणि कायदेशीर विवाहपूर्व पडताळणी. कारण “आम्ही फक्त मित्र आहोत” हा पुरावा नसतो.",
    cta: "पडताळणी बुक करा",
    caseT: "प्रोफाइल", ready: "रिपोर्ट तयार ✓", hint: "पक्क्या स्थळाआधी पक्का चेक.",
    checks: ["ओळख", "पूर्वीचे संबंध", "सध्याचं रिलेशनशिप स्टेटस", "कौटुंबिक पार्श्वभूमी", "शेजारी काय म्हणतात"],
    howT: "प्रक्रिया", howSub: "तीन पायऱ्या. ड्रामा नाही, झुडपात लपलेले डिटेक्टिव्ह नाहीत.",
    steps: [["माहिती द्या", "नाव, शहर आणि तुम्हाला माहीत असलेलं सांगा. सगळं गोपनीय राहतं."], ["कायदेशीर पडताळणी", "ओळखीचे लोक, रेकॉर्ड आणि पार्श्वभूमी, फक्त कायदेशीर मार्गाने."], ["रिपोर्ट मिळवा", "स्पष्ट लेखी रिपोर्ट आणि सगळं समजावून सांगणारा कॉल."]],
    exT: "Ex बद्दल थोडं",
    ex: ["Ex म्हणजे जुना मोबाईल. फेकलेला असतो, पण नंबर अजून सेव्ह असतो.", "“आम्ही फक्त मित्र आहोत” हे मराठीतलं सगळ्यात मोठं विनोदी वाक्य आहे.", "Ex परत आला तर तो Ex नसतो, तो Next असतो. आधीच तपासा.", "भूतकाळ भूतकाळातच राहिला का, हे आम्ही तपासतो."],
    priceT: "मनःशांती निवडा", priceSub: "एका अंगठीपेक्षा स्वस्त. घटस्फोटाच्या वकिलापेक्षा खूपच स्वस्त.",
    plans: [
      ["बेसिक चेक", "₹4,999", "“जवळजवळ खात्री आहे” वाल्यांसाठी.", ["ओळख पडताळणी", "नोकरी तपासणी", "पत्ता तपासणी", "रिपोर्ट ५ दिवसांत"]],
      ["डीप चेक", "₹9,999", "सगळ्यात लोकप्रिय. आईचा फेव्हरेट.", ["बेसिक मधलं सगळं", "पूर्वीच्या संबंधांची चौकशी", "कौटुंबिक पार्श्वभूमी", "शेजारी काय म्हणतात", "आधीचं लग्न किंवा साखरपुडा", "रिपोर्ट ७ दिवसांत"]],
      ["प्रीमियम चेक", "₹17,999", "स्थळ सिरियस असेल तेव्हा.", ["डीप मधलं सगळं", "सध्याचं रिलेशनशिप स्टेटस", "कामाचं ठिकाण आणि गावी चौकशी", "संपूर्ण लेखी रिपोर्ट", "तपास अधिकाऱ्यासोबत कॉल"]],
    ],
    choose: "निवडा", addon: "एक्सप्रेस: बेसिक किंवा डीप ४८ तासांत, ₹3,000 जास्त.",
    doT: "आम्ही काय करतो", doP: "ओळखीच्या लोकांकडे चौकशी, रेकॉर्ड तपासणी आणि गोपनीय प्रत्यक्ष चौकशी. सगळं कायद्यात.",
    noT: "आम्ही कधीच करत नाही", noP: "फोन टॅपिंग नाही, लोकेशन ट्रॅकिंग नाही, हॅकिंग नाही, पाठलाग नाही. कोणी असं ऑफर केलं तर पळा.",
    revT: "ग्राहकांचे अनुभव", sample: "हे नमुना अभिप्राय आहेत. लॉन्चपूर्वी ग्राहकांच्या परवानगीने खरे अभिप्राय टाका.",
    faqT: "प्रश्न",
    faq: [["पूर्वीचे संबंध तपासता का?", "हो, तिला ओळखणाऱ्या लोकांकडे कायदेशीर चौकशी करून. फोन रेकॉर्ड नाही, हॅकिंग नाही."], ["तिला कळेल का?", "आमची चौकशी गोपनीय असते. कोणी विचारलं ते आम्ही कधीच सांगत नाही."], ["घरचे बुक करू शकतात का?", "हो. बहुतेक केसेस आई-बाबाच बुक करतात."]],
    formT: "पडताळणी बुक करा", formSub: "हे भरा, आम्ही २४ तासांत कॉल करू.",
    f: ["तुमचं नाव", "फोन नंबर", "शहर", "पॅकेज", "आणखी काही सांगायचं?", "संपर्कासाठी PakkaCheck ही माहिती ठेवू शकते, याला माझी संमती आहे.", "WhatsApp वर पाठवा", "विनंती पाठवली. २४ तासांत कॉल येईल."],
  },
};

// Sample reviews: get each client's permission before using their real name or photo
const REVIEWS = [ 
  { name: "Pankaj Gargade", img: pankajPhoto, en: "“Her ‘just a friend’ sent good morning texts every day. Turns out he was the ex. So I sent a good bye.”", mr: "“तिचा ‘फक्त मित्र’ रोज गुड मॉर्निंग पाठवायचा. रिपोर्ट म्हणाला तो Ex होता. मग मी पण गुड बाय पाठवला.”" },
  { name: "Chaitanya Kadam", img: "", en: "“I asked if she had an ex. She asked, ‘What’s an ex?’ The report answered with a dictionary.”", mr: "“मी विचारलं, तुझा Ex होता का? ती म्हणाली, ‘Ex म्हणजे काय?’ रिपोर्टने डिक्शनरीसकट उत्तर दिलं.”" },
  { name: "Saurabh, Shrivastava", img: "", en: "“Everything came out clean. Now even my mother sleeps peacefully.”", mr: "“सगळं स्वच्छ निघालं. आता आई पण निवांत झोपते.”" },
  { name: "Rahul, Cidco", img: "", en: "“Everything came out clean. Now even my mother sleeps peacefully.”", mr: "“सगळं स्वच्छ निघालं. आता आई पण निवांत झोपते.”" }
];

export default function App() {
  const [lang, setLang] = useState("en");
  const [plan, setPlan] = useState(0);
  const [sent, setSent] = useState(false);
  const t = T[lang];

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const text = `New verification request%0AName: ${f.get("name")}%0APhone: ${f.get("phone")}%0ACity: ${f.get("city")}%0APackage: ${T.en.plans[plan][0]}%0ANote: ${f.get("note")}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${text}`, "_blank");
    setSent(true);
    e.target.reset();
  };
  const ids = ["how", "pricing", "reviews", "contact"];

  return (
    <>
      <style>{CSS}</style>
      <nav>
        <a href="#" className="logo">PakkaCheck</a>
        <div className="links">{t.nav.map((n, i) => <a key={i} href={`#${ids[i]}`}>{n}</a>)}</div>
        <div className="toggle">
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
          <button className={lang === "mr" ? "on" : ""} onClick={() => setLang("mr")}>मराठी</button>
        </div>
      </nav>

      <header id="hero">
        <div>
          <h1>{t.h1}</h1>
          <p>{t.sub}</p>
          <a href="#contact" className="btn">{t.cta}</a>
        </div>
        <div>
          <div className="checklist" key={lang}>
            <div className="cl-head"><span>Case #SBN-2026-0417</span><span className="live">● Live</span></div>
            <h3>{t.caseT}</h3>
            {t.checks.map((c, i) => (
              <div className="cl-row" key={c} style={{ "--d": `${0.5 + i * 0.5}s` }}>
                <span className="box"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg></span>
                <span>{c}</span>
              </div>
            ))}
            <div className="bar"><div /></div>
            <p className="ready">{t.ready}</p>
          </div>
          <p className="hint">{t.hint}</p>
        </div>
      </header>

      <section id="how"><div className="wrap">
        <h2>{t.howT}</h2>
        <p className="lead">{t.howSub}</p>
        <div className="steps">{t.steps.map(([h, p]) => <div key={h}><h3>{h}</h3><p>{p}</p></div>)}</div>
      </div></section>

      <section className="exband"><div className="wrap">
        <h2>{t.exT}</h2>
        <div className="exgrid">{t.ex.map((q) => <blockquote key={q}>{q}</blockquote>)}</div>
      </div></section>

      <section id="pricing"><div className="wrap">
        <h2>{t.priceT}</h2>
        <p className="lead">{t.priceSub}</p>
        <div className="plans">{t.plans.map(([n, price, quip, items], i) => (
          <div key={n} className={`plan ${i === 1 ? "best" : ""}`}>
            <h3>{n}</h3><div className="price">{price}</div><p className="quip">{quip}</p>
            <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            <a href="#contact" className="btn" onClick={() => setPlan(i)} style={i === 1 ? { background: "var(--night)", color: "var(--ivory)" } : undefined}>{t.choose}</a>
          </div>
        ))}</div>
        <p className="addon">{t.addon}</p>
      </div></section>

      <section><div className="wrap">
        <div className="legal">
          <div><h3>{t.doT}</h3><p>{t.doP}</p></div>
          <div><h3>{t.noT}</h3><p>{t.noP}</p></div>
        </div>
      </div></section>

      <section id="reviews"><div className="wrap">
        <h2>{t.revT}</h2>
        <div className="reviews">{REVIEWS.map((r) => (
          <div key={r.name} className="review">
            <div className="who">
              {r.img ? <img className="av" src={r.img} alt={r.name} /> : <div className="av">{r.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>}
              <div><span>{r.name}</span><div className="stars">★★★★★</div></div>
            </div>
            <p>{r[lang]}</p>
          </div>
        ))}</div>
        <p className="sample">{t.sample}</p>
      </div></section>

      <section><div className="wrap">
        <h2>{t.faqT}</h2>
        {t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div></section>

      <section id="contact"><div className="wrap">
        <h2>{t.formT}</h2>
        <p className="lead">{t.formSub}</p>
        <form onSubmit={submit}>
          <label>{t.f[0]}<input name="name" required /></label>
          <label>{t.f[1]}<input name="phone" type="tel" pattern="[0-9]{10}" placeholder="10-digit number" required /></label>
          <label>{t.f[2]}<input name="city" defaultValue="Chhatrapati Sambhajinagar" required /></label>
          <label>{t.f[3]}<select value={plan} onChange={(e) => setPlan(+e.target.value)}>{t.plans.map((p, i) => <option key={i} value={i}>{p[0]} – {p[1]}</option>)}</select></label>
          <label className="full">{t.f[4]}<textarea name="note" rows={3} /></label>
          <label className="consent full"><input type="checkbox" required /> {t.f[5]}</label>
          <div className="full"><button className="btn" type="submit">{t.f[6]}</button></div>
          <p id="msg" aria-live="polite">{sent ? t.f[7] : ""}</p>
        </form>
      </div></section>

      <footer>© 2026 PakkaCheck, Chhatrapati Sambhajinagar.</footer>
      <a className="wa" href={`https://wa.me/${WHATSAPP}`} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer">💬</a>
    </>
  );
}

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Rozha+One&family=Mukta:wght@400;600;800&display=swap');
html,body{margin:0;padding:0;background:#1C1433}
body{display:block!important;min-height:0!important;place-items:normal!important}
#root{max-width:none!important;margin:0!important;padding:0!important;text-align:left!important;width:100%}
:root{--night:#1C1433;--plum:#2B1F4A;--marigold:#F2B134;--rose:#E8577D;--ivory:#FBF3E4;--mehendi:#7FA34D;--muted:#C9BFD9}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font-family:'Mukta',system-ui,sans-serif;background:var(--night);color:var(--ivory);line-height:1.6;font-size:18px}
h1,h2,h3{font-family:'Rozha One',Georgia,serif;font-weight:400;line-height:1.1}
a{color:inherit}
.wrap{max-width:1100px;margin:0 auto;padding:0 24px}
nav{position:fixed;top:0;left:0;right:0;z-index:10;display:flex;justify-content:space-between;align-items:center;padding:16px 24px;background:rgba(28,20,51,.8);backdrop-filter:blur(8px)}
.logo{font-family:'Rozha One',serif;font-size:1.6rem;color:var(--marigold);text-decoration:none}
nav .links a{margin-left:20px;text-decoration:none;font-weight:600}
.btn{display:inline-block;background:var(--marigold);color:var(--night);padding:14px 28px;border-radius:40px;font-weight:800;text-decoration:none;border:none;font-size:1rem;cursor:pointer;font-family:inherit}
.btn:hover,.btn:focus-visible{background:var(--rose);color:var(--ivory);outline:3px solid var(--ivory);outline-offset:2px}
#hero{position:relative;min-height:100vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:100px 24px 40px;max-width:1200px;margin:0 auto}
.checklist{width:min(420px,100%);margin:0 auto 20px;background:var(--ivory);color:var(--night);border-radius:22px;padding:30px;box-shadow:0 30px 70px rgba(0,0,0,.5)}
.checklist h3{font-size:1.6rem;margin-bottom:6px}
.cl-head{display:flex;justify-content:space-between;font-size:.85rem;font-weight:800;color:#6b6280}
.live{color:var(--rose);animation:blink 1s steps(2) infinite}
.cl-row{display:flex;align-items:center;gap:14px;padding:10px 0;border-bottom:1px dashed #d6cfe0;opacity:.35;animation:lit .3s var(--d) forwards}
.box{width:26px;height:26px;border:2px solid var(--night);border-radius:7px;display:grid;place-items:center;flex:none;animation:boxon .3s var(--d) forwards}
.box svg{width:18px;height:18px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:24;stroke-dashoffset:24;animation:draw .35s var(--d) forwards}
@keyframes lit{to{opacity:1}}
@keyframes boxon{to{background:var(--mehendi);border-color:var(--mehendi)}}
@keyframes draw{to{stroke-dashoffset:0}}
@keyframes blink{to{opacity:0}}
.bar{height:8px;background:#e6dff0;border-radius:8px;margin:18px 0 10px;overflow:hidden}
.bar div{height:100%;width:0;background:linear-gradient(90deg,var(--marigold),var(--rose));animation:fill 3.4s .3s ease-out forwards}
@keyframes fill{to{width:100%}}
.ready{margin:0!important;font-weight:800;color:var(--mehendi)!important;opacity:0;animation:lit .4s 3.8s forwards}
#hero h1{font-size:clamp(2.6rem,6vw,4.8rem);color:var(--ivory)}
#hero p{font-size:1.25rem;color:var(--muted);margin:20px 0 32px;max-width:32ch}
.hint{font-size:.9rem;color:var(--muted);text-align:center}
section{padding:90px 0}
section h2{font-size:clamp(2rem,4vw,3rem);margin-bottom:12px}
.lead{color:var(--muted);max-width:60ch;margin-bottom:40px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;counter-reset:s}
.steps div{border-top:3px solid var(--marigold);padding-top:18px}
.steps div::before{counter-increment:s;content:counter(s);font-family:'Rozha One',serif;font-size:2.6rem;color:var(--marigold)}
.steps h3{font-size:1.4rem;margin:6px 0}
#pricing{background:var(--plum)}
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.plan{background:var(--night);padding:32px;border-radius:24px;transition:transform .3s}
.plan:hover{transform:translateY(-8px) rotate(-1deg)}
.plan.best{background:var(--marigold);color:var(--night)}
.plan.best .quip,.plan.best li{color:var(--night)}
.plan h3{font-size:1.6rem}
.price{font-size:2.6rem;font-weight:800;margin:8px 0}
.quip{font-style:italic;color:var(--rose);margin-bottom:16px}
.plan ul{list-style:none;margin-bottom:24px}
.plan li{padding:4px 0 4px 24px;position:relative;color:var(--muted)}
.plan li::before{content:'✓';position:absolute;left:0;color:var(--mehendi);font-weight:800}
.addon{margin-top:24px;color:var(--muted)}
.legal{background:var(--rose);color:var(--ivory);border-radius:24px;padding:32px;display:grid;grid-template-columns:1fr 1fr;gap:24px}
.legal h3{font-size:1.5rem}
.reviews{display:flex;gap:24px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:12px}
.review{flex:0 0 min(340px,85%);scroll-snap-align:start;background:var(--plum);padding:28px;border-radius:20px;border-left:5px solid var(--marigold)}
.review p{font-size:1.1rem}
.review span{display:block;margin-top:14px;color:var(--muted);font-size:.95rem}
.sample{font-size:.85rem;color:var(--muted);margin-top:12px}
details{border-bottom:1px solid var(--plum);padding:18px 0}
summary{font-weight:600;font-size:1.15rem;cursor:pointer}
details p{color:var(--muted);margin-top:8px}
form{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:760px}
label{display:flex;flex-direction:column;font-weight:600;gap:6px}
input,select,textarea{font:inherit;padding:12px 14px;border-radius:12px;border:2px solid var(--plum);background:var(--plum);color:var(--ivory)}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--marigold)}
.full{grid-column:1/-1}
.consent{flex-direction:row;align-items:flex-start;font-weight:400;color:var(--muted);font-size:.95rem}
.consent input{margin-top:6px}
#msg{grid-column:1/-1;color:var(--marigold);font-weight:600}
footer{padding:40px 0;color:var(--muted);text-align:center;font-size:.95rem}
.wa{position:fixed;right:20px;bottom:20px;width:60px;height:60px;border-radius:50%;background:#25D366;display:grid;place-items:center;font-size:30px;text-decoration:none;z-index:20;box-shadow:0 6px 20px rgba(0,0,0,.4)}
@media(max-width:800px){#hero,.steps,.plans,.legal,form{grid-template-columns:1fr}.checklist{order:-1}nav .links{display:none}}
@media(prefers-reduced-motion:reduce){.checklist *{animation-duration:.01s!important;animation-delay:0s!important}html{scroll-behavior:auto}.plan{transition:none}}

nav{gap:20px}
.logo{margin-right:auto}
.toggle{display:flex;background:var(--plum);border-radius:30px;padding:4px}
.toggle button{border:0;background:none;color:var(--muted);padding:6px 14px;border-radius:30px;font:inherit;font-weight:800;cursor:pointer}
.toggle .on{background:var(--marigold);color:var(--night)}
.who{display:flex;gap:12px;align-items:center;margin-bottom:12px}
.av{width:54px;height:54px;border-radius:50%;object-fit:cover;display:grid;place-items:center;font-family:'Rozha One',serif;font-size:1.3rem;background:linear-gradient(135deg,var(--marigold),var(--rose));color:var(--night);flex:none}
.review .who span{margin:0;color:var(--ivory);font-weight:600}
.stars{color:var(--marigold);letter-spacing:2px}
.exband{background:var(--rose)}
.exgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;margin-top:24px}
.exgrid blockquote{margin:0;background:var(--night);border-radius:20px;padding:24px;font-size:1.15rem;font-weight:600;position:relative}
.exgrid blockquote::before{content:'“';font-family:'Rozha One',serif;font-size:3rem;color:var(--marigold);line-height:.6;display:block;margin-bottom:8px}
`;
