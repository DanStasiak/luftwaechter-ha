/* Luftwächter panel: vanilla web component, no build step, no external requests. */
/* family:start - the look and the bar that Blattwächter, Wasserwächter, Luftwächter, Spawächter and Stromwächter share.
   This block is the same in all of these apps, so that each one works alone. */
const FAM = (() => {
  const APPS = [["blattwaechter", "Blattwächter"], ["wasserwaechter", "Wasserwächter"], ["luftwaechter", "Luftwächter"], ["spawaechter", "Spawächter"], ["stromwaechter", "Stromwächter"]];
  const TX = {
    bar: ["The guardians", "Die Wächter"], help: ["Help", "Hilfe"], menu: ["Menu", "Menü"], lang: ["Language", "Sprache"],
    good: ["All is well", "Alles gut"], fair: ["Keep an eye on it", "Im Auge behalten"], poor: ["Needs you now", "Braucht dich jetzt"], unknown: ["No reading", "Kein Messwert"], neutral: ["Nothing to judge yet", "Noch nichts zu beurteilen"],
    own: ["Open in its own window", "In eigenem Fenster öffnen"], src: ["Source code", "Quellcode"], coffee: ["Buy me a coffee", "Spendier mir einen Kaffee"], paypal: ["Support via PayPal", "Mit PayPal unterstützen"],
    using: ["You are using {a}.", "Du nutzt {a}."], ai: ["Written by AI. It only advises and can be wrong.", "Von KI geschrieben. Sie rät nur und kann sich irren."],
    swapQ: ["Replace old dashboard cards with ours", "Alte Dashboard-Karten durch unsere ersetzen"],
    swap: [["Go through the page card by card and ask: do I read a value here, press a button, or change a setting? A card nobody uses can go.", "See who knows it already: plants belong to Blattwächter, watering to Wasserwächter, air to Luftwächter, the hot tub to Spawächter, solar system, battery and use at night to Stromwächter. Cameras or heating stay as they are.", "Give each card one of four marks. Replace: ours shows the same and does the same. Move in: a single sensor that can join a zone or a planting under more sensors. Remove: it is dead or stands on another page too. Keep: everything else.", "One panel for each thing you look after. A plant gets the card of Blattwächter with the tabs Plant, Water and Air. A garden with several zones gets the panel of Wasserwächter, a room the card of Luftwächter, a hot tub the card of Spawächter.", "Check the buttons before you replace anything. If the old card can do something that ours cannot, keep it.", "Look behind the buttons. Open the automation and see which sensor it reads. Now and then one measures one bed and waters another.", "Make a copy: open the dashboard, tap the pencil, then the three dots and the raw configuration editor, and save the text.", "Put our card next to the old one and use both for a few days. Then hide the old card under Visibility in its settings, and delete it only when nobody misses it."], ["Geh die Seite Karte für Karte durch und frag dich: Lese ich hier einen Wert, drücke ich einen Knopf oder ändere ich eine Einstellung? Was niemand nutzt, kann weg.", "Schau, wer es schon kann: Pflanzen gehören zu Blattwächter, Gießen zu Wasserwächter, Luft zu Luftwächter, der Whirlpool zu Spawächter, Solaranlage, Batterie und Nachtverbrauch zu Stromwächter. Kameras oder Heizung bleiben, wie sie sind.", "Gib jeder Karte eine von vier Marken. Ersetzen: Unsere zeigt dasselbe und kann dasselbe. Einziehen: ein einzelner Sensor, der bei einer Zone oder Pflanzung unter weitere Sensoren passt. Entfernen: Er ist tot oder steht schon auf einer anderen Seite. Behalten: alles andere.", "Ein Panel für jedes Ding, um das du dich kümmerst. Eine Pflanze bekommt die Karte von Blattwächter mit den Reitern Pflanze, Wasser und Luft. Ein Garten mit mehreren Zonen bekommt das Panel von Wasserwächter, ein Raum die Karte von Luftwächter, ein Whirlpool die Karte von Spawächter.", "Prüfe die Knöpfe, bevor du etwas ersetzt. Kann die alte Karte etwas, das unsere nicht kann, dann behalte sie.", "Schau hinter die Knöpfe. Öffne die Automation und sieh nach, welchen Sensor sie liest. Manchmal misst eine in einem Beet und gießt ein anderes.", "Mach eine Kopie: Dashboard öffnen, auf den Stift tippen, dann auf die drei Punkte und den Raw-Konfigurationseditor, und den Text speichern.", "Leg unsere Karte neben die alte und nutze ein paar Tage beide. Blende die alte dann in ihren Einstellungen unter Sichtbarkeit aus, und lösche sie erst, wenn sie niemand vermisst."]],
    howQ: ["Switch between the guardians", "Zwischen den Wächtern wechseln"],
    how: [["The bar at the top shows every guardian that is installed. Tap one to open it.", "The small faces show how things stand there. An orange or red dot means: have a look.", "The language you pick in the bar counts for all guardians in this browser. Light and dark follow Home Assistant."], ["Die Leiste oben zeigt jeden Wächter, der installiert ist. Tippe auf einen, um ihn zu öffnen.", "Die kleinen Gesichter zeigen, wie es dort steht. Ein oranger oder roter Punkt heißt: Schau mal nach.", "Die Sprache, die du in der Leiste wählst, gilt für alle Wächter in diesem Browser. Hell und dunkel folgt Home Assistant."]],
  };
  const REPO = { blattwaechter: "blattwaechter", wasserwaechter: "wasserwaechter", luftwaechter: "luftwaechter-ha", spawaechter: "spawaechter", stromwaechter: "stromwaechter" };
  const RANK = { neutral: 0, unknown: 0, good: 1, fair: 2, poor: 3 };
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  const get = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const set = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* private window */ } };
  /* One language for all guardians: the choice in the bar, else the old choice of this app, else Home Assistant. */
  const lang = (hass, old) => { for (const v of [get("waechter-lang"), old && get(old)]) if (v === "de" || v === "en") return v; return /^de/.test(hass?.language || "") ? "de" : "en"; };
  const tx = (k, l) => TX[k][l === "de" ? 1 : 0];
  const own = () => new URLSearchParams(location.search).has("window");
  const face = (app, lv) => `/${app}_static/mascot/${RANK[lv] == null ? "unknown" : lv}.svg`;
  /* How things stand in each app, from the entities described in docs/FAMILY.md. */
  function levels(states) {
    const out = {}, up = (a, v) => { if (!(a in out) || RANK[v] > RANK[out[a]]) out[a] = v; };
    for (const s of Object.values(states || {})) {
      const a = s.attributes; if (!a) continue;
      if (a.guardian === "wasserwaechter") up("wasserwaechter", RANK[a.level] ? a.level : "good");
      else if (a.guardian === "spawaechter" || a.guardian === "stromwaechter") up(a.guardian, a.level in RANK ? a.level : "good");
      else if (a.guardian === "luftwaechter") up("luftwaechter", RANK[s.state] ? s.state : "unknown");
      else if (a.guardian === "blattwaechter") up("blattwaechter", s.state === "on" ? ((a.reasons || []).some((r) => r === "health_poor" || r === "soil_dry") ? "poor" : "fair") : "good");
      else if (a.planting && "judged_on" in a && RANK[s.state]) up("blattwaechter", s.state);
    }
    return out;
  }
  function open(path) { history.pushState(null, "", path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); }
  /* Home Assistant scrolls the window; in its own window the page scrolls itself. */
  function top(host, smooth) { const o = { top: 0, behavior: smooth ? "smooth" : "auto" }; host.scrollTo(o); window.scrollTo(o); }
  function fonts(app) {
    if (typeof FontFace === "undefined" || !document.fonts || document.fonts.waechter) return; document.fonts.waechter = true;
    const L = "U+0000-00FF, U+2000-206F, U+20AC, U+2080-2089, U+2122", X = "U+0100-02BA, U+1E00-1EFF";
    for (const [n, f, w] of [["Figtree", "figtree", "300 900"], ["Gabarito", "gabarito", "400 900"]])
      for (const [p, r] of [["latin", L], ["latin-ext", X]]) document.fonts.add(new FontFace(n, `url(/${app}_static/fonts/${f}-${p}.woff2) format("woff2")`, { weight: w, unicodeRange: r, display: "swap" }));
  }
  /* The bar. opt: help(), lang(v), old (key of the old language choice). It redraws itself only when something changed. */
  class Bar {
    constructor(host, app, opt) {
      this.host = host; this.app = app; this.opt = opt; this.at = 0; fonts(app);
      this.el = document.createElement("header"); this.el.className = "fam";
      host.shadowRoot.addEventListener("click", (e) => { if (e.target.closest?.("[data-foot]")) opt.help(); });
      this.el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-f]"); if (!b) return; const f = b.dataset.f;
        if (f === "menu") host.dispatchEvent(new Event("hass-toggle-menu", { bubbles: true, composed: true }));
        else if (f === "help") opt.help();
        else if (f === "lang") { set("waechter-lang", b.dataset.v); opt.lang(b.dataset.v); this.draw(true); }
        else if (f === "go" && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button)) { e.preventDefault(); if (b.dataset.v !== app) open(b.getAttribute("href")); else top(host, true); }
      });
    }
    set hass(h) { this._hass = h; this.host.dataset.app = this.app; this.host.classList.toggle("dark", Boolean(h.themes?.darkMode)); if (Date.now() - this.at > 2000) this.draw(); }
    level(v) { if (this.mine !== v) { this.mine = v; this.draw(); } }
    draw(force) {
      const h = this._hass; if (!h) return; this.at = Date.now();
      const l = lang(h, this.opt.old), lv = levels(h.states); if (this.mine) lv[this.app] = this.mine;
      const on = APPS.filter(([a]) => a === this.app || h.panels?.[a]), key = JSON.stringify([l, lv, on.map((x) => x[0]), own()]);
      if (!force && key === this.key) return; this.key = key; this.host.lang = l;
      this.el.innerHTML = `<div class="fin">${own() ? "" : `<button class="fb fmenu" id="side" data-f="menu" aria-label="${esc(tx("menu", l))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>`}
        <nav class="${on.length > 3 ? "many" : ""}" aria-label="${esc(tx("bar", l))}">${on.map(([a, n]) => { const v = lv[a] || "neutral"; return `<a href="/${a}${own() ? "?window" : ""}" data-f="go" data-v="${a}" class="lv-${v}" ${a === this.app ? 'aria-current="page"' : ""} aria-label="${n}: ${esc(tx(v, l))}" title="${n}: ${esc(tx(v, l))}"><span class="ff"><img src="${face(a, v)}" alt="" width="28" height="38"></span><span class="fn">${n}</span></a>`; }).join("")}</nav>
        <div class="fseg" role="group" aria-label="${esc(tx("lang", l))}">${["en", "de"].map((v) => `<button data-f="lang" data-v="${v}" lang="${v}" aria-pressed="${v === l}" aria-label="${v === "en" ? "English" : "Deutsch"}">${v.toUpperCase()}</button>`).join("")}</div>
        <button class="fb" id="help" data-f="help" aria-label="${esc(tx("help", l))}" title="${esc(tx("help", l))}">?</button></div>`;
    }
  }
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(t)}</a>`;
  /* The same last line on every page. */
  const foot = (app, l, version, extra = "") => `<footer class="ffoot">${extra}<button class="linkb" data-foot="help">${esc(tx("help", l))}</button>${link("https://github.com/DanStasiak/" + REPO[app], tx("src", l))}${link("https://buymeacoffee.com/dstasiak", tx("coffee", l))}${link("https://paypal.biz/DanStasiak", tx("paypal", l))}<span>${APPS.find((x) => x[0] === app)[1]} ${esc(version || "")}</span></footer>`;
  /* Colours: one recipe, one colour per guardian. The action colour and the status colours are the same everywhere. */
  const tokens = `:host{--display:"Gabarito","Avenir Next","Segoe UI",sans-serif;--body:"Figtree","Segoe UI",system-ui,sans-serif;--act:#BF3F0B;--actink:#fff;--good:#3B7A1C;--fair:#D99400;--poor:#D03B3B;--unk:#7A8594;--fairt:#985700;--poort:#B5302F;--goodt:#3B7A1C;--bg:#fff;--surface:#fff;--lift:0 1px 2px rgba(16,30,40,.06),0 10px 28px -12px rgba(16,30,40,.22)}
:host(.dark){--act:#FF9C66;--actink:#10281B;--good:#7DBB45;--fair:#E0A93B;--poor:#E06060;--unk:#8C97A4;--fairt:#F0B45A;--poort:#F08C86;--goodt:#A9DB62;--lift:0 1px 2px rgba(0,0,0,.3),0 12px 30px -14px rgba(0,0,0,.7);color-scheme:dark}
:host([data-app=blattwaechter]){--band:#0F3D27;--hi:#D4F07A;--soft:#BCD3BF;--tint:#EFF6DF;--line:#D5E1C6;--ink:#10281B;--muted:#526659}
:host([data-app=wasserwaechter]){--band:#0E3B5E;--hi:#9BDCFF;--soft:#B9D2E4;--tint:#E8F2FA;--line:#CBDDEA;--ink:#0F2535;--muted:#4F6475;--main:#1F87C9}
:host([data-app=luftwaechter]){--band:#38346B;--hi:#D9D0FF;--soft:#C8C5E6;--tint:#F0EEFB;--line:#D9D5EE;--ink:#1E1B3A;--muted:#5B5779;--main:#6250D6}
:host([data-app=spawaechter]){--band:#5A2145;--hi:#FFC7DC;--soft:#E8C6D6;--tint:#FBEEF4;--line:#EBD3DF;--ink:#2E1022;--muted:#735566;--main:#B93A78}
:host([data-app=stromwaechter]){--band:#4B3608;--hi:#FFD95A;--soft:#E3D3A6;--tint:#FBF3DC;--line:#E8DBB4;--ink:#2A1E04;--muted:#6B5B33;--main:#A66F00}
:host(.dark[data-app=blattwaechter]){--band:#0F3423;--bg:#0A1810;--surface:#11251A;--ink:#EAF4E3;--muted:#A3B8A7;--line:#2A4733;--tint:#1A3525}
:host(.dark[data-app=wasserwaechter]){--band:#0D3250;--bg:#081520;--surface:#0F2333;--ink:#E5F0F8;--muted:#9FB6C7;--line:#27455C;--tint:#183449;--main:#4BA9E6}
:host(.dark[data-app=luftwaechter]){--band:#2C2958;--bg:#100F1F;--surface:#1A1931;--ink:#ECEAF8;--muted:#ABA7C9;--line:#3B3862;--tint:#29264C;--main:#9A8DF0}
:host(.dark[data-app=spawaechter]){--band:#47193A;--bg:#190A13;--surface:#28121F;--ink:#F8E9F1;--muted:#C2A1B3;--line:#523044;--tint:#3A1C2E;--main:#E57BAE}
:host(.dark[data-app=stromwaechter]){--band:#3D2C07;--bg:#161005;--surface:#241B0A;--ink:#F8F0DA;--muted:#BFB08A;--line:#4D3E1C;--tint:#352910;--main:#F2BE3A}
.fam{position:sticky;top:env(safe-area-inset-top,0px);z-index:8;background:var(--band);color:#F6FAF2;font:500 16px/1.3 var(--body);padding:6px max(20px,env(safe-area-inset-right,0px)) 6px max(20px,env(safe-area-inset-left,0px));margin:0;display:block}
.fam,.fam *{box-sizing:border-box}.fam::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:env(safe-area-inset-top,0px);background:var(--band)}:host(.own) .fam{top:0;padding-top:calc(env(safe-area-inset-top,0px) + 6px)}:host(.own) .fam::before{display:none}
.fam .fin{max-width:1180px;margin:0 auto;display:flex;align-items:center;gap:8px}.fam nav{display:flex;gap:4px;flex:1;min-width:0}
.fam a{display:flex;align-items:center;gap:8px;min-height:46px;padding:3px 14px 3px 8px;border-radius:14px;color:inherit;text-decoration:none;font:700 16px var(--display)}.fam a:hover{background:rgba(255,255,255,.08)}.fam a[aria-current]{background:rgba(255,255,255,.17)}
.fam .ff{position:relative;display:block;width:28px;height:38px;flex:none}.fam .ff img{width:28px;height:38px;object-fit:contain;display:block}.fam .lv-fair .ff::after,.fam .lv-poor .ff::after{content:"";position:absolute;right:-4px;top:0;width:10px;height:10px;border-radius:50%;border:2px solid var(--band);background:#F2B233}.fam .lv-poor .ff::after{background:#FF6B5E}
.fam button{font:700 14.7px var(--display);color:inherit;border:0;cursor:pointer;background:none}.fam .fb{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.15);font-size:16.8px;flex:none;padding:0;display:grid;place-items:center}.fam .fb svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}.fam .fmenu{display:none;background:none}:host(.narrow) .fam .fmenu{display:grid}
.fam .fseg{display:flex;border-radius:22px;background:rgba(255,255,255,.12);padding:3px;flex:none}.fam .fseg button{min-width:38px;min-height:38px;border-radius:19px;padding:0 8px}.fam .fseg [aria-pressed=true]{background:var(--hi);color:#10281B}
.fam :focus-visible{outline:3px solid var(--hi);outline-offset:2px}
@media(max-width:700px){.fam{padding-inline:max(8px,env(safe-area-inset-left,0px)) max(8px,env(safe-area-inset-right,0px))}.fam .fin{gap:3px}.fam a{padding-inline:6px;gap:6px;font-size:15px}.fam .fb{width:40px;height:44px;border-radius:22px}.fam a:not([aria-current]) .fn{display:none}.fam nav{gap:2px}.fam .fseg button{min-width:40px}.fam .fseg [aria-pressed=true]{display:none}}
@media(max-width:384px){.fam .fn{display:none}}@media(max-width:460px){.fam nav.many .fn{display:none}}
@media print{.fam{display:none}}`;
  /* Header, cards, buttons, windows: the parts Wasserwächter and Luftwächter draw in the style of Blattwächter. */
  const parts = `:host{display:block;min-height:calc(100vh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));min-height:calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));background:var(--bg);color:var(--ink);font:16px/1.5 var(--body);--primary-background-color:var(--bg);--primary-text-color:var(--ink);--card-background-color:var(--surface);--secondary-background-color:var(--tint);--divider-color:var(--line);--primary-color:var(--main)}
:host(.own){position:fixed;inset:0;z-index:9;overflow:auto}*{box-sizing:border-box}[hidden]{display:none!important}button,input,select{font:inherit;color:inherit}button{cursor:pointer}:focus-visible{outline:3px solid var(--main);outline-offset:3px}.band :focus-visible{outline-color:var(--hi)}
.band{background:var(--band);color:#F6FAF2;padding:18px max(20px,env(safe-area-inset-right,0px)) 26px max(20px,env(safe-area-inset-left,0px))}.bin{max-width:1180px;margin:0 auto;display:flex;flex-wrap:wrap;align-items:center;gap:16px 20px}.band .face{width:84px;height:110px;flex:none;object-fit:contain;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35))}.band .ti{flex:1 1 260px;min-width:0}
.band h1{font:800 clamp(32px,5vw,49.6px)/1 var(--display);margin:0;overflow-wrap:anywhere}.band .tagl{font-size:17.6px;font-weight:500;color:var(--hi);margin:6px 0 0}.band .sub{font-size:14.7px;color:var(--soft);margin:5px 0 0}.band.slim .face{width:62px;height:82px}.band.slim h1{font-size:clamp(25.6px,4vw,36.8px)}
.tally{display:flex;flex-wrap:wrap;gap:8px;margin:0}.tally div{background:rgba(255,255,255,.1);border-radius:14px;padding:10px 16px;min-width:104px}.tally dt{font-size:13.1px;color:var(--soft)}.tally dd{margin:0;font:800 27.2px/1.1 var(--display);font-variant-numeric:tabular-nums;text-align:left}.tally dd small{font:600 13.6px var(--body);margin-left:4px;opacity:.85}.tally div{display:flex;flex-direction:column-reverse;justify-content:flex-end}
.wrap{max-width:1220px;margin:0 auto;padding:22px max(20px,env(safe-area-inset-right,0px)) 48px max(20px,env(safe-area-inset-left,0px))}
.wrap h2,.wrap h3,.dlg h2,.dlg h3,dialog h2,dialog h3{font-family:var(--display);font-weight:700;color:var(--ink);opacity:1}
.fbtn{border:0;border-radius:999px;min-height:44px;padding:8px 20px;font-weight:700;display:inline-flex;align-items:center;gap:8px;background:none;color:var(--act);box-shadow:inset 0 0 0 1.5px var(--act);white-space:nowrap}
.fupd{background:var(--band);padding:0 20px}.fupd:empty{display:none}.fupd>*{max-width:1180px;margin:0 auto}.ubar{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;background:var(--hi);color:#10281B;border-radius:14px;padding:10px 16px;font-weight:600}.ubar a{color:inherit}.ubar button{border:0;border-radius:999px;min-height:40px;padding:6px 18px;background:#10281B;color:#fff;font-weight:700;margin-left:auto}
.ffoot{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:center;border-top:1px solid var(--line);margin-top:28px;padding-top:16px;font-size:14.4px;color:var(--muted)}.ffoot a{color:inherit}.linkb{border:0;background:none;padding:0;min-height:36px;color:var(--act);font-weight:600;text-decoration:underline;text-underline-offset:3px}
.sico{width:1.15em;height:1.15em;vertical-align:-.2em;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex:none}.sico.good{color:var(--goodt)}.sico.fair{color:var(--fairt)}.sico.poor{color:var(--poort)}
.tagl .fbad{margin-right:8px;vertical-align:2px}.fbad{display:inline-block;border-radius:999px;padding:3px 12px;font-size:13.1px;font-weight:700;color:#fff;white-space:nowrap}.fbad.b-good{background:#2F6E1B}.fbad.b-fair{background:#8F5600}.fbad.b-poor{background:#B5302F}.fbad.b-unknown,.fbad.b-neutral{background:#5E6A75}
@media(max-width:640px){.band{padding-top:12px;padding-bottom:20px}.bin{align-items:flex-start;gap:14px 16px}.band .face{width:64px;height:84px}.band.slim .face{width:52px;height:68px}.band h1{font-size:32px}.band .ti{flex-basis:200px}.tally{width:100%}.tally div{flex:1 1 0;min-width:0;padding:9px 11px}.tally dd{font-size:22.4px}.wrap,.band{padding-left:16px;padding-right:16px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}`;
  const I = (d, c = "") => `<svg class="sico ${c}" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const icon = {
    good: I('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.8"/>', "good"), fair: I('<path d="M12 4 2.8 20h18.4z"/><path d="M12 10v4.5M12 17.3v.1"/>', "fair"), poor: I('<path d="M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z"/><path d="M12 7.5v5.2M12 16.3v.1"/>', "poor"), unknown: I('<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.6c-.7.3-1 .8-1 1.6M12 16.6v.1"/>'),
    bell: I('<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4"/>'), window: I('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M12 3v18M4 12h16"/>'), lock: I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), clock: I('<circle cx="12" cy="13" r="8"/><path d="M12 8.5V13l3 2M9.5 2.5h5"/>'), drop: I('<path d="M12 3c4 5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2-6 6-11z"/>'), leaf: I('<path d="M5 19C4 10 10 5 20 4c0 10-5 16-13 14M5 21c1-5 4-8 8-10"/>'),
  };
  /* A plant in its growth stage, drawn on 120 x 80 with the soil at the bottom. */
  const STAGES = { seedling: ["Seedling", "Keimling"], young: ["Young plant", "Jungpflanze"], stretch: ["Stretching", "Streckung"], flower: ["Flowering", "Blüte"], bud: ["Buds, fruit", "Knospen, Früchte"], ripe: ["Ready to harvest", "Erntereif"] };
  function plant(stage) {
    const G = "#6DB33F", D = "#4E8F2B", s = STAGES[stage] ? stage : "young";
    const leaf = (x, y, dx, dy, w, c = G) => { const mx = x + dx * .5, my = y + dy * .5, n = Math.hypot(dx, dy) || 1, ox = (-dy / n) * w, oy = (dx / n) * w; return `<path d="M${x} ${y}Q${(mx + ox).toFixed(1)} ${(my + oy).toFixed(1)} ${x + dx} ${y + dy}Q${(mx - ox).toFixed(1)} ${(my - oy).toFixed(1)} ${x} ${y}z" fill="${c}" stroke="${D}" stroke-width="1"/>`; };
    const pair = (y, l, up, w, c) => leaf(60, y, -l, -up, w, c) + leaf(60, y, l, -up, w, c), stem = (y, w) => `<path d="M60 80Q58 ${(80 + y) / 2} 60 ${y}" stroke="${D}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    const twig = (y, x, t) => `<path d="M60 ${y}Q${(60 + x) / 2} ${y - 3} ${x} ${t}" stroke="${D}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    const bloom = (x, y, r) => [0, 72, 144, 216, 288].map((a) => `<ellipse cx="${x}" cy="${y - r}" rx="${r * .62}" ry="${r * .9}" fill="#fff" stroke="#E3A9C4" stroke-width=".7" transform="rotate(${a} ${x} ${y})"/>`).join("") + `<circle cx="${x}" cy="${y}" r="${r * .55}" fill="#F2B233"/>`;
    const bud = (x, y, r, a, b) => `<path d="M${x} ${y - r * 1.5}C${x + r * 1.25} ${y - r * .7} ${x + r} ${y + r} ${x} ${y + r}C${x - r} ${y + r} ${x - r * 1.25} ${y - r * .7} ${x} ${y - r * 1.5}z" fill="${a}" stroke="${b}" stroke-width="1"/><path d="M${x - r * .7} ${y}Q${x} ${y + r * .55} ${x + r * .7} ${y}M${x - r * .55} ${y - r * .55}Q${x} ${y} ${x + r * .55} ${y - r * .55}" stroke="${b}" stroke-width=".8" fill="none"/>`;
    const body = pair(66, 27, 3, 8) + pair(52, 29, 9, 9) + pair(37, 23, 9, 8) + twig(58, 36, 40) + twig(58, 84, 40), tips = [[60, 15, 1], [36, 36, .8], [84, 36, .8], [45, 25, .7], [75, 25, .7]];
    const all = {
      seedling: () => stem(60, 2.4) + pair(61, 13, 5, 6, "#8CCB4E") + leaf(60, 60, -5, -9, 3.4) + leaf(60, 60, 5, -9, 3.4),
      young: () => stem(38, 3) + pair(66, 20, 5, 7) + pair(53, 21, 9, 7.5) + leaf(60, 40, -10, -14, 5) + leaf(60, 40, 10, -14, 5) + leaf(60, 40, 0, -17, 5),
      stretch: () => stem(14, 3) + pair(68, 20, 5, 6) + pair(53, 23, 9, 6) + pair(38, 20, 10, 5.5) + pair(25, 14, 9, 4.5) + leaf(60, 16, 0, -14, 4),
      flower: () => stem(20, 3.2) + body + tips.map(([x, y, k]) => bloom(x, y, 5.2 * k)).join(""),
      bud: () => stem(20, 3.4) + body + tips.map(([x, y, k]) => bud(x, y, 7 * k, "#A9CF5B", "#5E8F2C")).join(""),
      ripe: () => stem(20, 3.6) + pair(66, 27, 0, 8, "#A8BE45") + pair(52, 29, 7, 9) + pair(37, 23, 8, 8) + twig(58, 36, 40) + twig(58, 84, 40) + tips.map(([x, y, k]) => bud(x, y, 9.4 * k, "#E98A3A", "#A9501B")).join("") + '<path d="M100 12v9M95.500 16.500h9M18 22v7M14.500 25.500h7" stroke="#F2B233" stroke-width="1.8" stroke-linecap="round"/>',
    };
    return `<g>${all[s]()}</g>`;
  }
  /* All stages in a row; the one the plant is in stands out. */
  function strip(stage, l) {
    const ks = Object.keys(STAGES), at = ks.indexOf(stage); if (at < 0) return ""; const n = (k) => STAGES[k][l === "de" ? 1 : 0];
    return `<div role="img" aria-label="${esc(n(stage))} (${at + 1}/${ks.length})" style="text-align:center"><div style="display:flex;align-items:flex-end;gap:2px">${ks.map((k, i) => `<div style="flex:${i === at ? 2.1 : 1} 1 0;min-width:0;${i === at ? "" : `opacity:${i < at ? .75 : .32};`}${i > at ? "filter:grayscale(.8);" : ""}"><svg viewBox="14 0 92 82" style="display:block;width:100%;max-height:120px" aria-hidden="true">${plant(k)}<path d="M20 81h80" stroke="#8A5A3C" stroke-width="3" stroke-linecap="round"/></svg></div>`).join("")}</div><div style="display:flex;gap:4px;margin-top:7px">${ks.map((k, i) => `<i style="flex:${i === at ? 2.1 : 1};height:5px;border-radius:3px;background:${i <= at ? "var(--good,#5C9C31)" : "var(--line,#D5E1C6)"};opacity:${i < at ? .5 : 1}"></i>`).join("")}</div><b style="display:block;margin-top:7px;font:700 17px var(--display,inherit)">${esc(n(stage))}</b></div>`;
  }
  return { STAGES, plant, strip, Bar, lang, levels, open, top, own, face, foot, tokens, parts, icon, tx, esc, set, TX, rank: RANK };
})();
/* family:end */

const UI = {
  de: { noCount: "zählt hier nicht", title: "Luftwächter", outside: "Draußen", values: "Messwerte", devices: "Geräte", problems: "Was auffällt", history: "Verlauf (24 h)",
    co2: "CO₂", pm25: "Feinstaub", temperature: "Temperatur", humidity: "Luftfeuchte",
    good: "Gut", fair: "Mittel", poor: "Schlecht", unknown: "Unbekannt",
    none: "Noch keine Räume gefunden. Weise Sensoren (CO₂ oder Feinstaub) einem Bereich zu.",
    wind: "Wind", back: "Alle Räume", limits: "Grenzen", help: "Hilfe", close: "Schließen", sortWorst: "Schlechteste zuerst", sortName: "A–Z",
    updated: "Stand", ago: "vor {n} min", now: "gerade eben", prev: "Vorheriger Raum", next: "Nächster Raum",
    loading: "Lade Verlauf …", nohist: "Kein Verlauf verfügbar", now_: "jetzt", h24: "vor 24 h", min: "min", max: "max",
    on: "an", off: "aus", open: "offen", closed: "zu", opening: "öffnet", closing: "schließt", heating: "heizt", idle: "ruht",
    cover_open: "Auf", cover_stop: "Stopp", cover_close: "Zu", allgood: "Alle Werte im grünen Bereich.",
    isPoor: "ist schlecht", isFair: "ist mittel", tooHigh: "zu hoch", tooLow: "zu niedrig", limit: "Grenze",
    attention: "Jetzt tun", nothing: "Nichts zu tun, alles in Ordnung.", rooms_n: "{a} von {n} Räumen brauchen Aufmerksamkeit", stale: "Die Daten sind möglicherweise veraltet (letztes Update vor {n} min).", silent: "Sensor meldet nichts mehr: {r}", moldR: "Schimmelgefahr (hohe Luftfeuchte): {r}", avg: "Ø {c} ppm · {t} °C · {h} %", score: "Heute: {p} % der Zeit gute Luft", score7: "7 Tage: {p} %", kAlerts: "Browser-Hinweise an / aus", kCb: "Farbenblind-Modus", kSize: "Textgröße", kCsv: "Verlauf als CSV speichern", kLang: "Sprache wechseln", kEnds: "Erster / letzter Raum",
    helpMain: "Hilfe", howTitle: "Wie geht das …", faceNote: "Das Gesicht zeigt den schlechtesten Raum.", nowV: "jetzt {v}", hGuide: "Ganze Anleitung", hNews: "Was ist neu", hBug: "Problem melden", win: "In eigenem Fenster öffnen", askAi: "KI fragen", aiBusy: "Die KI liest die Werte …", aiFail: "Die KI hat nicht geantwortet. Der Grund steht im Protokoll von Home Assistant.", aiBy: "Von KI geschrieben. Sie rät nur und kann sich irren.", aiTip: "Nächster Schritt", tapVal: "Tippen für den Verlauf in Home Assistant", upReady: "Luftwächter {v} ist da.", upNew: "Was ist neu", upNow: "Jetzt aktualisieren", upBusy: "Wird aktualisiert …", upFail: "Das hat nicht geklappt. Öffne die Einstellungen von Home Assistant und aktualisiere dort.", upRestart: "Luftwächter {v} ist installiert. Starte Home Assistant neu, um es zu nutzen.", upDo: "Home Assistant neu starten", upSure: "Noch einmal tippen: Home Assistant neu starten", faceMascot: "Gesichter: Maskottchen", faceEmoji: "Gesichter: Emoji", kFace: "Maskottchen oder Emoji",
    alerts: "Browser-Hinweise", alertsOn: "Browser-Hinweise: an", alertsDenied: "Browser-Hinweise sind im Browser blockiert", alertBody: "{r}: {l}", kiosk: "Kiosk-Modus", side: "Menü von Home Assistant", kioskOff: "Kiosk-Modus beenden", langOpt: "Sprache", langAuto: "automatisch", resetView: "Ansicht zurücksetzen", goodOf: "{g} von {n} Räumen haben gute Luft", print: "Drucken / als PDF speichern", kTitle: "Tastenkürzel", kRoom: "Raum wechseln", kNum: "Raum Nr. 1–9 wählen", kRange: "Zeitraum des Verlaufs (6 h, 24 h, 7 T)", kBack: "Zurück", kSearch: "Suchen", kSort: "Sortieren", kPin: "Raum anheften", kOnly: "Nur Probleme", kList: "Listenansicht", kCopy: "Hausübersicht kopieren", kMenu: "Menü", kRot: "Räume durchschalten", kFs: "Vollbild", kHelp: "Hilfe", swiped: "Wischen wechselt den Raum", size: "Textgröße", onbTitle: "So kommen Räume ins Panel", onb1: "Weise CO₂-, Feinstaub-, Temperatur- oder Luftfeuchte-Sensoren einem Bereich zu (Einstellungen → Bereiche).", onb2: "Der Raum erscheint automatisch, sobald ein Sensor Werte liefert.", onb3: "Optional: Gib einem Fenstersensor die Geräteklasse „Fenster“, dann bekommst du Lüftungsempfehlungen.", noHouse: "Die Integration Luftwächter wurde nicht gefunden. Einstellungen → Geräte & Dienste → Integration hinzufügen → Luftwächter.", legend: "Punkte: CO₂ · Feinstaub · Temperatur · Luftfeuchte", avgT: "Ø im Haus", ventStart: "Lüftungs-Timer starten ({n} min)", ventRun: "Lüften läuft", ventDone: "Zeit ist um: Fenster jetzt schließen", ventStop: "Abbrechen", fs: "Vollbild", fsExit: "Vollbild beenden", copyAll: "Hausstatus kopieren", trendUp: "Steigend", trendDown: "Fallend", onlyProblems: "Nur Probleme", rank: "CO₂ im Vergleich", rotate: "Räume automatisch durchschalten", csv: "CSV", shortcuts: "Tastatur: ← → Raum wechseln · Esc zurück · / suchen · S sortieren · P anheften · O nur Probleme · V Listenansicht · M Menü · R durchschalten · F Vollbild · H Hilfe", search: "Raum suchen…", noMatch: "Kein Raum gefunden.", listView: "Listenansicht", tileView: "Kachelansicht", soundOn: "Signalton bei Ablauf: an", soundOff: "Signalton bei Ablauf: aus", copyLink: "Link kopieren", mold: "Schimmelgefahr", dew: "Taupunkt", more: "Mehr", refreshNow: "Jetzt aktualisieren", cbMode: "Farbenblind-Modus (Symbole)", sinceFor: "{l} seit {t}", sortCo2: "Höchstes CO₂ zuerst", pin: "Oben anheften", unpin: "Nicht mehr anheften", pinned: "Angeheftet", copy: "Status kopieren", copied: "Kopiert", r6h: "6 h", r24h: "24 h", r7d: "7 Tage", a6h: "vor 6 h", a24h: "vor 24 h", a7d: "vor 7 Tagen", dayU: "Tg", hourU: "h",
    coffee: "Spendier mir einen Kaffee", helpTitle: "Was bedeuten die Messwerte?", causes: "Mögliche Ursachen", todo: "Was hilft",
    hCo2: "CO₂ (Kohlendioxid) zeigt, wie verbraucht die Raumluft ist. Wir atmen es aus.",
    cCo2: "Viele Personen im Raum, Schlafen bei geschlossenem Fenster, kleine Räume, geschlossene Türen, Kerzen oder Gasflammen.",
    dCo2: "Stoßlüften: Fenster ganz öffnen, 5–10 Minuten.",
    hPm: "Feinstaub (PM2,5) sind winzige Partikel, die tief in die Lunge gelangen.",
    cPm: "Kochen und Braten, Kerzen, Kamin oder Ofen, Rauchen, Staubsaugen, Rauch oder Smog von draußen, Sensor direkt neben Heizung oder Toaster.",
    dPm: "Abzug einschalten, nicht dauerhaft lüften wenn es draußen auch staubt, Luftreiniger nutzen, Quelle abstellen.",
    hT: "Die Temperatur bestimmt, ob man sich im Raum wohlfühlt. 17–23 °C gilt als gut.",
    cT: "Zu kalt: Heizung aus, Fenster offen. Zu warm: Sonne, viele Geräte, Heizung zu hoch.",
    dT: "Heizung anpassen, Rollos bei Sonne schließen, kurz stoßlüften.",
    hH: "Die relative Luftfeuchte beeinflusst Komfort und Schimmelrisiko. 30–60 % ist gut.",
    cH: "Zu hoch: Duschen, Kochen, Wäsche trocknen, viele Pflanzen, zu wenig Lüften. Zu niedrig: trockene Heizungsluft im Winter.",
    dH: "Zu hoch: stoßlüften. Zu niedrig: Wäsche drinnen trocknen, Pflanzen, nicht zu stark heizen." },
  en: { noCount: "does not count here", title: "Luftwächter", outside: "Outside", values: "Readings", devices: "Devices", problems: "What stands out", history: "History (24 h)",
    co2: "CO₂", pm25: "Fine dust", temperature: "Temperature", humidity: "Humidity",
    good: "Good", fair: "Fair", poor: "Poor", unknown: "Unknown",
    none: "No rooms found yet. Assign CO₂ or fine dust sensors to an area.",
    wind: "Wind", back: "All rooms", limits: "Limits", help: "Help", close: "Close", sortWorst: "Worst first", sortName: "A–Z",
    updated: "Updated", ago: "{n} min ago", now: "just now", prev: "Previous room", next: "Next room",
    loading: "Loading history …", nohist: "No history available", now_: "now", h24: "24 h ago", min: "min", max: "max",
    on: "on", off: "off", open: "open", closed: "closed", opening: "opening", closing: "closing", heating: "heating", idle: "idle",
    cover_open: "Open", cover_stop: "Stop", cover_close: "Close", allgood: "All readings are in the green.",
    isPoor: "is poor", isFair: "is fair", tooHigh: "too high", tooLow: "too low", limit: "Limit",
    attention: "Do now", nothing: "Nothing to do, all good.", rooms_n: "{a} of {n} rooms need attention", stale: "Data may be outdated (last update {n} min ago).", silent: "Sensor has gone quiet: {r}", moldR: "Mold risk (high humidity): {r}", avg: "Avg {c} ppm · {t} °C · {h} %", score: "Today: good air {p} % of the time", score7: "7 days: {p} %", kAlerts: "Browser alerts on / off", kCb: "Colour-blind mode", kSize: "Text size", kCsv: "Save history as CSV", kLang: "Switch language", kEnds: "First / last room",
    helpMain: "Help", howTitle: "How do I …", faceNote: "The face shows the worst room.", nowV: "now {v}", hGuide: "Full guide", hNews: "What is new", hBug: "Report a problem", win: "Open in its own window", askAi: "Ask the AI", aiBusy: "The AI is reading the values …", aiFail: "The AI did not answer. The reason is in the Home Assistant log.", aiBy: "Written by AI. It only advises and can be wrong.", aiTip: "Next step", tapVal: "Tap for the history in Home Assistant", upReady: "Luftwächter {v} is ready.", upNew: "What is new", upNow: "Update now", upBusy: "Updating …", upFail: "That did not work. Open Settings in Home Assistant and update there.", upRestart: "Luftwächter {v} is installed. Restart Home Assistant to use it.", upDo: "Restart Home Assistant", upSure: "Tap again: restart Home Assistant", faceMascot: "Faces: mascot", faceEmoji: "Faces: emoji", kFace: "Mascot or emoji faces",
    alerts: "Browser alerts", alertsOn: "Browser alerts: on", alertsDenied: "Browser alerts are blocked in the browser", alertBody: "{r}: {l}", kiosk: "Kiosk mode", side: "Home Assistant menu", kioskOff: "Leave kiosk mode", langOpt: "Language", langAuto: "automatic", resetView: "Reset view settings", goodOf: "{g} of {n} rooms have good air", print: "Print / save as PDF", kTitle: "Keyboard shortcuts", kRoom: "Switch room", kNum: "Jump to room 1–9", kRange: "Chart range (6 h, 24 h, 7 d)", kBack: "Back", kSearch: "Search", kSort: "Sort", kPin: "Pin room", kOnly: "Only problems", kList: "List view", kCopy: "Copy house summary", kMenu: "Menu", kRot: "Rotate rooms", kFs: "Full screen", kHelp: "Help", swiped: "Swipe to change room", size: "Text size", onbTitle: "How rooms get into the panel", onb1: "Assign CO₂, fine dust, temperature or humidity sensors to an area (Settings → Areas).", onb2: "The room appears automatically as soon as a sensor reports values.", onb3: "Optional: give a window sensor the device class \"window\" to get ventilation advice.", noHouse: "The Luftwächter integration was not found. Settings → Devices & services → Add integration → Luftwächter.", legend: "Dots: CO₂ · fine dust · temperature · humidity", avgT: "House average", ventStart: "Start ventilation timer ({n} min)", ventRun: "Ventilating", ventDone: "Time is up: close the window now", ventStop: "Cancel", fs: "Full screen", fsExit: "Exit full screen", copyAll: "Copy house status", trendUp: "Rising", trendDown: "Falling", onlyProblems: "Only problems", rank: "CO₂ compared", rotate: "Rotate through rooms automatically", csv: "CSV", shortcuts: "Keyboard: ← → switch room · Esc back · / search · S sort · P pin · O only problems · V list view · M menu · R rotate · F full screen · H help", search: "Find a room…", noMatch: "No room found.", listView: "List view", tileView: "Tile view", soundOn: "Sound when time is up: on", soundOff: "Sound when time is up: off", copyLink: "Copy link", mold: "Mold risk", dew: "Dew point", more: "More", refreshNow: "Refresh now", cbMode: "Color-blind mode (symbols)", sinceFor: "{l} for {t}", sortCo2: "Highest CO₂ first", pin: "Pin to top", unpin: "Unpin", pinned: "Pinned", copy: "Copy status", copied: "Copied", r6h: "6 h", r24h: "24 h", r7d: "7 days", a6h: "6 h ago", a24h: "24 h ago", a7d: "7 days ago", dayU: "d", hourU: "h",
    coffee: "Buy me a coffee", helpTitle: "What do the readings mean?", causes: "Possible causes", todo: "What helps",
    hCo2: "CO₂ (carbon dioxide) shows how stale the room air is. We breathe it out.",
    cCo2: "Many people in the room, sleeping with the window closed, small rooms, closed doors, candles or gas flames.",
    dCo2: "Burst ventilation: open the window fully for 5–10 minutes.",
    hPm: "Fine dust (PM2.5) are tiny particles that reach deep into the lungs.",
    cPm: "Cooking and frying, candles, fireplace or stove, smoking, vacuuming, smoke or smog from outside, a sensor right next to a heater or toaster.",
    dPm: "Use the extractor hood, do not ventilate continuously if it is dusty outside, run an air purifier, stop the source.",
    hT: "Temperature decides whether the room feels comfortable. 17–23 °C counts as good.",
    cT: "Too cold: heating off, window open. Too warm: sun, many devices, heating too high.",
    dT: "Adjust the heating, close blinds in the sun, ventilate briefly.",
    hH: "Relative humidity affects comfort and mould risk. 30–60 % is good.",
    cH: "Too high: showering, cooking, drying laundry, many plants, too little ventilation. Too low: dry heating air in winter.",
    dH: "Too high: burst ventilation. Too low: dry laundry indoors, plants, do not overheat." },
};
/* Help: questions with steps and the page in Home Assistant where it is done. */
const HOW = {"en": [["Add a room or a sensor", ["Luftwächter finds rooms by itself: a room is an area in Home Assistant with a CO₂ or fine dust sensor.", "Open the sensor under Devices, tap the pencil and give it an area, for example Kitchen.", "The room appears here within a minute. Temperature, humidity and window sensors of the same area join in."], "/config/devices/dashboard", "Open devices"], ["Change which sensor is used", ["Every sensor of the area counts. Move a sensor to another area if it does not belong here.", "For an exact choice, give the wanted sensors and devices the label airguard. Then only those are used in that room."], "/config/devices/dashboard", "Open devices"], ["Hide a room", ["Tap Configure in the settings of Luftwächter and pick the room under Hide these areas."], "/config/integrations/integration/luftwaechter", "Open the settings"], ["Change the limits", ["Configure: set where CO₂ and fine dust stop being good and where they become poor, and from which humidity mold risk starts.", "Temperature and humidity use fixed comfort ranges."], "/config/integrations/integration/luftwaechter", "Open the settings"], ["Be told when to open or close a window", ["For a message on the phone or a speaker, import the blueprint for window reminders and make an automation from it. There you choose phone and speaker.", "When reminders may come, how long to wait and which windows never count is set under Configure."], "/config/blueprint/dashboard", "Open blueprints"], ["Use rain and outside temperature", ["Configure: pick your weather entity. If you have your own rain sensor or outdoor thermometer, pick those too. They are more exact than the forecast."], "/config/integrations/integration/luftwaechter", "Open the settings"], ["Ask the AI", ["Open a room and tap Ask the AI. It explains the readings and names one next step.", "No button? Then Home Assistant has no AI yet. Add one, for example OpenAI, Anthropic, Google or Ollama, and choose it under Settings, System, General, AI suggestions."], "/config/general", "Open general settings"], ["Put a card on a dashboard", ["Open any dashboard, tap the pencil, then Add card. Search for Luftwächter.", "Choose a room. Switch on Big card with history to see the readings, the limits and the chart.", "Leave the room empty and the card lists the whole house."]], ["Get an alert in this browser", ["Open More and tap Browser alerts. It works while this page is open in the background."], "", ""], ["Change text size, language or colours", ["Open More. There you find text size, language, a colour-blind mode, a compact list and Reset view settings. All of it counts only for this browser."], "", ""]], "de": [["Einen Raum oder Sensor hinzufügen", ["Luftwächter findet Räume selbst: Ein Raum ist ein Bereich in Home Assistant mit einem CO₂- oder Feinstaubsensor.", "Öffne den Sensor unter Geräte, tippe auf den Stift und gib ihm einen Bereich, zum Beispiel Küche.", "Der Raum erscheint hier innerhalb einer Minute. Temperatur-, Feuchte- und Fenstersensoren desselben Bereichs kommen dazu."], "/config/devices/dashboard", "Geräte öffnen"], ["Einen anderen Sensor nehmen", ["Es zählt jeder Sensor des Bereichs. Gib einem Sensor einen anderen Bereich, wenn er nicht hierher gehört.", "Für eine genaue Auswahl gib den gewünschten Sensoren und Geräten das Label airguard. Dann werden in diesem Raum nur diese genutzt."], "/config/devices/dashboard", "Geräte öffnen"], ["Einen Raum ausblenden", ["Tippe in den Einstellungen von Luftwächter auf Konfigurieren und wähle den Raum unter Diese Bereiche ausblenden."], "/config/integrations/integration/luftwaechter", "Einstellungen öffnen"], ["Die Grenzen ändern", ["Konfigurieren: Stelle ein, ab wann CO₂ und Feinstaub nicht mehr gut und ab wann sie schlecht sind, und ab welcher Luftfeuchte Schimmelgefahr gilt.", "Temperatur und Luftfeuchte nutzen feste Komfortbereiche."], "/config/integrations/integration/luftwaechter", "Einstellungen öffnen"], ["Erinnert werden, ein Fenster zu öffnen oder zu schließen", ["Für eine Nachricht auf Handy oder Lautsprecher importiere den Blueprint für Fenster-Erinnerungen und mache daraus eine Automation. Dort wählst du Handy und Lautsprecher.", "Wann Erinnerungen kommen dürfen, wie lange gewartet wird und welche Fenster nie zählen, stellst du unter Konfigurieren ein."], "/config/blueprint/dashboard", "Blueprints öffnen"], ["Regen und Außentemperatur nutzen", ["Konfigurieren: Wähle deine Wetter-Entität. Hast du einen eigenen Regensensor oder ein Außenthermometer, wähle sie auch. Sie sind genauer als die Vorhersage."], "/config/integrations/integration/luftwaechter", "Einstellungen öffnen"], ["Die KI fragen", ["Öffne einen Raum und tippe auf KI fragen. Sie erklärt die Werte und nennt einen nächsten Schritt.", "Kein Knopf? Dann hat Home Assistant noch keine KI. Füge eine hinzu, zum Beispiel OpenAI, Anthropic, Google oder Ollama, und wähle sie unter Einstellungen, System, Allgemein, KI-Vorschläge."], "/config/general", "Allgemeine Einstellungen öffnen"], ["Eine Karte aufs Dashboard legen", ["Öffne ein Dashboard, tippe auf den Stift und dann auf Karte hinzufügen. Suche nach Luftwächter.", "Wähle einen Raum. Schalte Große Karte mit Verlauf ein, dann siehst du Messwerte, Grenzen und die Kurve.", "Lass den Raum leer, dann zeigt die Karte das ganze Haus."]], ["Einen Hinweis in diesem Browser bekommen", ["Öffne Mehr und tippe auf Browser-Hinweise. Das geht, solange diese Seite im Hintergrund offen ist."], "", ""], ["Schriftgröße, Sprache oder Farben ändern", ["Öffne Mehr. Dort findest du Schriftgröße, Sprache, einen Modus für Farbenblinde, eine kompakte Liste und Ansicht zurücksetzen. Alles gilt nur für diesen Browser."], "", ""]]};
const ICON = { open: FAM.icon.window, close: FAM.icon.lock, keep_open: FAM.icon.window, wait: FAM.icon.clock, keep_closed: FAM.icon.good, unknown: FAM.icon.unknown };
const LVLICON = [FAM.icon.good, FAM.icon.fair, FAM.icon.poor];
const LIM = { co2: "< 1000 / < 1500 ppm", pm25: "< 20 / < 50 µg/m³", temperature: "17–23 / 13–25 °C", humidity: "30–60 / 25–70 %" };
const COL = ["var(--good)", "var(--fair)", "var(--poor)"], TCOL = ["var(--goodt)", "var(--fairt)", "var(--poort)"], GREY = "var(--unk)";
const badge = (l) => (["good", "fair", "poor"].includes(l) ? l : "unknown");
const EXTRA = { en: { airok: "The air itself is fine, no window needs to be opened.", settings: "Settings", tagl: "Good air in every room", s_good: "All rooms have good air.", s_fair: "One look is worth it.", s_poor: "Something needs you now.", s_unknown: "Nothing to judge yet." }, de: { airok: "Die Luft selbst ist in Ordnung, ein Fenster muss nicht auf.", settings: "Einstellungen", tagl: "Gute Luft in jedem Raum", s_good: "In allen Räumen ist die Luft gut.", s_fair: "Ein Blick lohnt sich.", s_poor: "Hier wirst du jetzt gebraucht.", s_unknown: "Noch nichts zu beurteilen." } };
const KEYS = ["co2", "pm25", "temperature", "humidity"];
const HELPKEY = { co2: ["hCo2", "cCo2", "dCo2"], pm25: ["hPm", "cPm", "dPm"], temperature: ["hT", "cT", "dT"], humidity: ["hH", "cH", "dH"] };
/* gauge scales: [min, max, [[from, to, level]...]] */
const SCALE = {
  co2: [400, 2000, [[400, 1000, 0], [1000, 1500, 1], [1500, 2000, 2]]],
  pm25: [0, 80, [[0, 20, 0], [20, 50, 1], [50, 80, 2]]],
  temperature: [5, 35, [[5, 13, 2], [13, 17, 1], [17, 23, 0], [23, 25, 1], [25, 35, 2]]],
  humidity: [0, 100, [[0, 25, 2], [25, 30, 1], [30, 60, 0], [60, 70, 1], [70, 100, 2]]],
};
const rooms_ok = (el) => el._rooms().length > 1;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const mem = {}; // fallback when the browser blocks localStorage (private window, kiosk profile): settings then last until the page closes
const store = {
  get(k) { try { const v = localStorage.getItem(k); if (v !== null) return v; } catch (e) { /* use memory */ } return k in mem ? mem[k] : null; },
  set(k, v) { mem[k] = v; try { localStorage.setItem(k, v); } catch (e) { /* memory only */ } },
  remove(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) { /* ignore */ } },
};

class LuftwaechterPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    if (!store.get("waechter-lang") && store.get("lw_lang")) store.set("waechter-lang", store.get("lw_lang"));
    this._box = document.createElement("div");
    this._bar = new FAM.Bar(this, "luftwaechter", { help: () => { this._help = true; this._render(); this.shadowRoot.querySelector("#hclose")?.focus(); }, lang: () => this._render() });
    this.shadowRoot.append(this._bar.el, this._box);
    this._hass = null;
    this._sig = "";
    this._sel = store.get("lw_room");
    this._sort = store.get("lw_sort") || "worst";
    this._chartKey = "co2";
    this._range = store.get("lw_range") || "24h";
    this._size = parseInt(store.get("lw_size") || "1", 10);
    this._alerts = store.get("lw_alerts") === "1"; this._kiosk = store.get("lw_kiosk") === "1" || /kiosk/.test(location.hash);
    this._only = store.get("lw_only") === "1"; this._emoji = store.get("lw_face") === "emoji";
    this._list = store.get("lw_list") === "1"; this._snd = store.get("lw_snd") === "1"; this._q = ""; this._cb = store.get("lw_cb") === "1"; try { this._pins = JSON.parse(store.get("lw_pins") || "[]"); } catch (e) { this._pins = []; } if (!Array.isArray(this._pins)) this._pins = []; this._menu = false;
    this._help = false;
    this._hist = {};
    try { const m = /[#&]room=([^&]+)/.exec(location.hash); if (m) this._sel = decodeURIComponent(m[1]); } catch (e) { /* ignore */ }
    try { const v = JSON.parse(store.get("lw_vent") || "null"); this._vent = v && v.end > Date.now() - 600000 ? v : null; } catch (e) { this._vent = null; }
    this._rot = false; this._rotTimer = null; this._wl = null;
    this._onFs = () => { this._wakelock(); this._render(); };
    
    this.shadowRoot.addEventListener("pointerdown", (ev) => { if (this._menu && !ev.composedPath().some((n) => n.id === "menuwrap")) this._toggleMenu(false); if (this._rot && !ev.composedPath().some((n) => n.id === "rot")) this._rotStop(false); }, true);
    this._onKey = (ev) => this._key(ev);
  }
  connectedCallback() {
    if (new URLSearchParams(location.search).has("window")) this.classList.add("own"); else this.classList.remove("own");
    window.addEventListener("keydown", this._onKey);
    document.addEventListener("fullscreenchange", this._onFs);
    this._vtick = setInterval(() => this._ventTick(), 1000);
    this._tick = setInterval(() => { const e = this._house(), el = this.shadowRoot.querySelector(".upd"); if (e && el) { el.textContent = this._age(e, this._t()); this._staleCheck(); } }, 30000);
  }
  disconnectedCallback() { window.removeEventListener("keydown", this._onKey); document.removeEventListener("fullscreenchange", this._onFs); clearInterval(this._tick); clearInterval(this._vtick); clearInterval(this._rotTimer); try { this._wl && this._wl.release(); } catch (e) { /* ignore */ } }
  async _wakelock() { try { if (document.fullscreenElement && navigator.wakeLock) this._wl = await navigator.wakeLock.request("screen"); else if (this._wl) { await this._wl.release(); this._wl = null; } } catch (e) { /* ignore */ } }
  _rotStep() { const rs = this._rooms(); if (!rs.length) return; const i = rs.findIndex((r) => r.key === this._sel); this._select(rs[(i + 1) % rs.length].key); }
  _rotToggle() { if (this._rot) { this._rotStop(); return; } this._rot = true; this._rotTimer = setInterval(() => this._rotStep(), 12000); this._render(); }
  _rotStop(render = true) { if (!this._rot) return; this._rot = false; clearInterval(this._rotTimer); if (render) this._render(); }
  _closeHelp() { this._help = false; this._refocus = true; this._render(); }
  _ventLeft() { return this._vent ? Math.round((this._vent.end - Date.now()) / 1000) : null; }
  _fmtT(sec) { const m = Math.floor(Math.max(0, sec) / 60), r = Math.max(0, sec) % 60; return `${m}:${String(r).padStart(2, "0")}`; }
  _ventTick() {
    if (!this._vent) return;
    const left = this._ventLeft(), root = this.shadowRoot;
    if (left <= 0 && !this._vent.done) { this._vent.done = true; store.set("lw_vent", JSON.stringify(this._vent)); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { /* ignore */ } if (this._snd) this._beep(); this._render(); return; }
    root.querySelectorAll(".venttime").forEach((n) => { n.textContent = this._fmtT(left); });
  }
  _toggleMenu(open) {
    this._menu = open === undefined ? !this._menu : open;
    const m = this.shadowRoot.querySelector("#menu"), b = this.shadowRoot.querySelector("#more");
    if (m) m.hidden = !this._menu; if (b) b.setAttribute("aria-expanded", String(this._menu));
    if (this._menu && m) m.querySelector("button")?.focus(); else if (b && open === undefined) b.focus();
  }
  _menuItems(rooms, sel, t) {
    const b = (id, icon, label, pressed) => `<button class="mi" id="${id}"${pressed === undefined ? "" : ` aria-pressed="${pressed}"`}><span aria-hidden="true">${icon}</span> ${esc(label)}</button>`;
    const many = rooms.length > 1, ov = !sel, fs = document.fullscreenElement;
    return [sel ? b("pin", this._pins.includes(sel.key) ? "★" : "☆", this._pins.includes(sel.key) ? t.pinned : t.pin, this._pins.includes(sel.key)) + b("link", "⧉", t.copyLink) + b("copy", "⧉", t.copy) + b("snd", FAM.icon.bell, this._snd ? t.soundOn : t.soundOff, this._snd) : "", ov && many ? b("only", "⚠", t.onlyProblems, this._only) : "", ov && many ? b("sort", "↕", this._sortLabel(t)) : "",
      ov && many ? b("dens", this._list ? "▦" : "☰", this._list ? t.tileView : t.listView) : "", many ? b("rot", "⟳", t.rotate, this._rot) : "",
      ov && rooms.length ? b("copyall", "⧉", t.copyAll) : "", document.fullscreenEnabled ? b("fs", fs ? "🗗" : "⛶", fs ? t.fsExit : t.fs) : "",
      b("alerts", FAM.icon.bell, this._alerts ? t.alertsOn : (this._alertDenied ? t.alertsDenied : t.alerts), this._alerts), b("kiosk", "▣", this._kiosk ? t.kioskOff : t.kiosk, this._kiosk), b("reset", "↺", t.resetView), b("print", "🖨", t.print), b("size", "Aa", t.size), b("cb", "◐", t.cbMode, this._cb), b("face", this._emoji ? "🙂" : "◉", this._emoji ? t.faceEmoji : t.faceMascot, !this._emoji), b("refresh", "↻", t.refreshNow)].join("");
  }
  _cycleLang() { const o = store.get("waechter-lang") || ""; const n = { "": "de", de: "en", en: "" }[o] ?? ""; store.set("waechter-lang", n); this._bar.draw(true); this._render(); }
  _setKiosk(on) { this._kiosk = on; store.set("lw_kiosk", on ? "1" : "0"); if (on) { this._size = 2; if (!this._rot && this._rooms().length > 1) { this._rotToggle(); return; } } else { this._size = parseInt(store.get("lw_size") || "1", 10); this._rotStop(); return; } this._render(); }
  async _toggleAlerts() {
    if (this._alerts) { this._alerts = false; store.set("lw_alerts", "0"); this._render(); return; }
    try { const p = typeof Notification === "undefined" ? "denied" : (Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission); this._alerts = p === "granted"; } catch (e) { this._alerts = false; }
    store.set("lw_alerts", this._alerts ? "1" : "0"); if (!this._alerts) this._alertDenied = true; this._render();
  }
  _resetView() { ["lw_size", "lw_sort", "lw_pins", "lw_only", "lw_list", "lw_cb", "waechter-lang", "lw_alerts", "lw_kiosk", "lw_room", "lw_face"].forEach((k) => store.remove(k)); this._size = 1; this._sort = "worst"; this._pins = []; this._only = false; this._list = false; this._cb = false; this._emoji = false; this._alerts = false; this._kiosk = false; this._sel = null; this._menu = false; this._rotStop(); this._bar.draw(true); }
  _nextSort() { this._sort = { worst: "name", name: "co2" }[this._sort] || "worst"; store.set("lw_sort", this._sort); this._render(); }
  _pin(key) { const i = this._pins.indexOf(key); if (i < 0) this._pins.push(key); else this._pins.splice(i, 1); store.set("lw_pins", JSON.stringify(this._pins)); this._render(); }
  _sortLabel(t) { return this._sort === "worst" ? t.sortWorst : this._sort === "co2" ? t.sortCo2 : t.sortName; }
  _sym(i) { return ["✓", "!", "✕"][i] || "–"; }
  _dur(min) { return min < 60 ? `${min} min` : `${Math.floor(min / 60)} h ${min % 60} min`; }
  _spark(r) {
    const d = r.spark; if (!d || d.length < 3) return "";
    const mn = Math.min(...d), mx = Math.max(...d), rg = Math.max(mx - mn, 100), st = 100 / (d.length - 1);
    const pts = d.map((v, i) => `${(i * st).toFixed(1)},${(20 - ((v - mn) / rg) * 18).toFixed(1)}`).join(" ");
    return `<svg class="spark" viewBox="0 0 100 22" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${this._col(r.level)}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
  }
  _beep() {
    try {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = new C();
      [0, 0.3, 0.6].forEach((d) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g); g.connect(c.destination); o.start(c.currentTime + d); o.stop(c.currentTime + d + 0.2); });
      setTimeout(() => c.close(), 1500);
    } catch (e) { /* ignore */ }
  }
  _ventStart(key, min) { this._vent = { key, end: Date.now() + min * 60000, min }; store.set("lw_vent", JSON.stringify(this._vent)); this._render(); }
  _ventStop() { this._vent = null; store.set("lw_vent", ""); this._render(); }
  _ventBtn(sel, t) {
    const n = Number(sel.ventMin) || 5; if (!["open", "keep_open"].includes(sel.action) || (this._vent && this._vent.key === sel.key)) return "";
    return `<button class="tool go" id="ventstart" data-min="${n}">${esc(t.ventStart.replace("{n}", n))}</button>`;
  }
  _ventCard(sel, t) {
    const v = this._vent; if (!v || v.key !== sel.key) return ""; const done = v.done || this._ventLeft() <= 0;
    return `<div class="card vent${done ? " done" : ""}" role="status">${FAM.icon.clock}<b>${esc(done ? t.ventDone : t.ventRun)}</b> <span class="venttime">${esc(this._fmtT(this._ventLeft()))}</span> <button class="tool" id="ventstop">${esc(t.ventStop)}</button></div>`;
  }
  _houseText(rooms, a, t) { return `${t.title}\n` + rooms.map((r) => `${r.name}: ${t[r.level] || t.unknown} – ${r.headline}`).join("\n") + (a.outside ? `\n${t.outside}: ${a.outside.temp} °C, ${a.outside.cond}` : ""); }
  _stats(rooms, lang) {
    const avg = (k, d) => { const x = rooms.map((r) => (r.values.find((v) => v.key === k) || {}).raw).filter((v) => v != null); if (!x.length) return null; const m = x.reduce((p, c) => p + c, 0) / x.length; const s = m.toFixed(d).replace(/^-0(\.0+)?$/, "0"); return lang === "de" ? s.replace(".", ",") : s; };
    return [["co2", 0, "ppm"], ["pm25", 0, "µg/m³"], ["temperature", 1, "°C"], ["humidity", 0, "%"]].map(([k, d, u]) => [k, avg(k, d), u]).filter((x) => x[1] != null);
  }
  _scoreText(sc, t) { if (!sc || sc.today == null) return ""; return t.score.replace("{p}", sc.today) + (sc.week != null ? " · " + t.score7.replace("{p}", sc.week) : ""); }
  _scoreLine() { const a = this._house(); const x = a && a.attributes; if (!x) return ""; const t = UI[this._lang()] || UI.en; return this._scoreText({ today: x.score_today, week: x.score_week }, t); }
  _avgLine() { const a = this._house(); const x = a && a.attributes; if (!x || x.co2_avg == null || x.temp_avg == null || x.rh_avg == null) return ""; return (UI[this._lang()] || UI.en).avg.replace("{c}", x.co2_avg).replace("{t}", x.temp_avg).replace("{h}", x.rh_avg); }
  _mold() { const a = this._house(); const s = a && a.attributes.mold_rooms; return Array.isArray(s) ? s : []; }
  _silent() { const a = this._house(); const s = a && a.attributes.silent_rooms; return Array.isArray(s) ? s : []; }
  _staleLimit() { const a = this._house(); return (a && a.attributes.stale_min) || 10; }
  _staleMin() { const e = this._house(); const u = e && e.attributes.updated; return u ? Math.round((Date.now() / 1000 - u) / 60) : 0; }
  _staleCheck() { const b = this.shadowRoot.querySelector("#stale"); const m = this._staleMin(); if (b) { b.hidden = m < this._staleLimit(); b.textContent = this._t().stale.replace("{n}", m); } }
  set hass(h) {
    this._hass = h; this._bar.hass = h;
    const e = this._house();
    const sig = e ? h.language + "|" + Boolean(h.themes?.darkMode) + "|" + e.last_updated + "|" + Object.values(h.states).filter((s) => /^(light|switch|climate|cover)\./.test(s.entity_id)).map((s) => s.state + (s.attributes && s.attributes.current_position)).join(",") + "|" + this._updSig() : "none";
    if (sig !== this._sig) { this._sig = sig; this._render(); }
  }
  set narrow(v) { this._narrow = v; this.classList.toggle("narrow", !!v); }
  set panel(v) { this._version = v && v.config && v.config.version; }
  /* ---- update bar: offers a new version, then the restart ---- */
  _newer(a, b) { const p = (v) => String(v || "").replace(/^v/, "").split(".").map(Number), q = p(a), w = p(b); for (let i = 0; i < 3; i++) if ((q[i] || 0) !== (w[i] || 0)) return (q[i] || 0) > (w[i] || 0); return false; }
  _updEntity() { const st = (this._hass && this._hass.states) || {}; return Object.values(st).find((s) => s.entity_id.startsWith("update.") && /luftw(ä|ae|a)chter/i.test(s.entity_id + " " + ((s.attributes || {}).title || ""))) || null; }
  _upd() {
    const s = this._updEntity(), u = this._hass && this._hass.user; if (!s || !this._version || !u || !u.is_admin) return null;
    const a = s.attributes || {};
    if (this._newer(a.installed_version, this._version)) return { kind: "restart", v: a.installed_version };
    if (s.state === "on" && this._newer(a.latest_version, this._version)) return { kind: "update", v: a.latest_version, id: s.entity_id, url: a.release_url, busy: a.in_progress === true || typeof a.in_progress === "number" };
    return null;
  }
  _updBar(t) {
    const u = this._upd(); if (!u) return ""; const v = String(u.v).replace(/^v/, ""), m = this._updMsg;
    if (m === "fail") return `<div class="ubar" role="status">${esc(t.upFail)}</div>`;
    if (u.kind === "restart") return `<div class="ubar" role="status">${esc(t.upRestart.replace("{v}", v))} <button class="tool" id="uprestart">${esc(m === "sure" ? t.upSure : t.upDo)}</button></div>`;
    if (u.busy || m === "busy") return `<div class="ubar" role="status">${esc(t.upBusy)}</div>`;
    return `<div class="ubar" role="status">${esc(t.upReady.replace("{v}", v))} ${/^https:\/\/github\.com\//.test(u.url || "") ? `<a href="${esc(u.url)}" target="_blank" rel="noopener noreferrer">${esc(t.upNew)}</a>` : ""} <button class="tool" id="upnow">${esc(t.upNow)}</button></div>`;
  }
  async _updNow() { const u = this._upd(); if (!u || u.kind !== "update") return; this._updMsg = "busy"; this._render(); try { await this._hass.callService("update", "install", { entity_id: u.id }); this._updMsg = ""; } catch (e) { this._updMsg = "fail"; } this._render(); }
  _updRestart() { if (this._updMsg !== "sure") { this._updMsg = "sure"; this._render(); return; } this._updMsg = ""; this._hass.callService("homeassistant", "restart", {}); this._render(); }
  /* ---- AI advice for one room ---- */
  _aiBtn(sel, t) {
    if (!(this._hass.services && this._hass.services.ai_task && this._hass.services.ai_task.generate_data)) return "";
    const x = this._ai && this._ai[sel.key];
    return `<button class="tool" id="askai" ${x && x.busy ? "disabled" : ""}>${esc(x && x.busy ? t.aiBusy : t.askAi)}</button>`;
  }
  _aiCard(sel, t) {
    const x = this._ai && this._ai[sel.key]; if (!x || x.busy) return "";
    return `<div class="card ai" aria-live="polite"><h3>${esc(t.askAi)}</h3>${x.fail ? `<p>${esc(t.aiFail)}</p>` : `<p>${esc(x.text)}</p>${x.tip ? `<p><b>${esc(t.aiTip)}:</b> ${esc(x.tip)}</p>` : ""}<p class="muted">${esc(t.aiBy)}</p>`}</div>`;
  }
  async _askAi(key) {
    this._ai = this._ai || {}; if (this._ai[key] && this._ai[key].busy) return; this._ai[key] = { busy: true }; this._render();
    try { const r = await this._hass.callService("luftwaechter", "ask_ai", { room: key }, undefined, false, true); const d = (r && r.response) || {}; this._ai[key] = d.text ? { text: d.text, tip: d.tip } : { fail: true }; } catch (e) { this._ai[key] = { fail: true }; }
    this._render();
  }
  _more(eid) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: eid } })); }
  _srcOf(sel, k) { const s = sel.sources || {}; return (s[k === "co2" ? "carbon_dioxide" : k] || [])[0] || ""; }
  _updSig() { const s = this._updEntity(); return s ? [s.state, s.attributes.installed_version, s.attributes.latest_version, s.attributes.in_progress].join() : ""; }
  _house() {
    const st = this._hass && this._hass.states;
    if (!st) return null;
    return Object.values(st).find((s) => s.entity_id.startsWith("sensor.") && s.attributes && Array.isArray(s.attributes.rooms) && s.attributes.summary) || null;
  }
  _lang() { const ov = store.get("waechter-lang"); if (ov && UI[ov]) return ov; const e = this._house(), srv = ((e && e.attributes.lang) || "en").slice(0, 2), mine = ((this._hass && this._hass.language) || "").slice(0, 2); return UI[mine] ? mine : (UI[srv] ? srv : "en"); }
  _attrs() { const e = this._house(); if (!e) return {}; const a = e.attributes, l = this._lang(); return l !== a.lang && a.alt && a.alt[l] ? Object.assign({}, a, a.alt[l], { lang: l }) : a; }
  _t() { return UI[this._lang()] || UI.en; }
  _lim(k) { const l = this._attrs().limits || {}; if (k === "co2" && l.co2) return `< ${l.co2[0]} / < ${l.co2[1]} ppm`; if (k === "pm25" && l.pm25) return `< ${l.pm25[0]} / < ${l.pm25[1]} µg/m³`; return LIM[k]; }
  _scale(k) {
    const l = this._attrs().limits || {};
    if (k === "co2" && l.co2) { const [g, f] = l.co2, mx = Math.max(2000, Math.round(f * 1.35)); return [400, mx, [[400, g, 0], [g, f, 1], [f, mx, 2]]]; }
    if (k === "pm25" && l.pm25) { const [g, f] = l.pm25, mx = Math.max(80, Math.round(f * 1.6)); return [0, mx, [[0, g, 0], [g, f, 1], [f, mx, 2]]]; }
    return SCALE[k];
  }
  _col(level) { const i = ["good", "fair", "poor"].indexOf(level); return i < 0 ? GREY : COL[i]; }
  _lcol(i) { return i == null ? GREY : COL[i] || GREY; }
  /* A room can be fair or poor although no window helps, for example when it is warm. Then say what it is, not "All good". */
  _plain(r) {
    const v = r.level !== "good" && /^(All good|Alles in Ordnung)$/.test(r.headline) && r.values.filter((x) => x.level >= 1 && x.raw != null).sort((a, b) => b.level - a.level)[0]; if (!v) return r;
    const t = this._t(), low = v.key === "temperature" ? v.raw < 17 : v.key === "humidity" && v.raw < 30;
    return { ...r, headline: `${t[v.key]} ${low ? t.tooLow : t.tooHigh}: ${v.value} ${v.unit}`, detail: EXTRA[this._lang()].airok };
  }
  _rooms() {
    const e = this._house(); if (!e) return [];
    const rooms = this._attrs().rooms.map((r) => this._plain(r));
    if (this._sort === "worst") {
      const rank = (r) => ({ poor: 0, fair: 1, good: 2 }[r.level] ?? 3);
      rooms.sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name));
    } else if (this._sort === "co2") {
      const co2 = (r) => { const v = r.values.find((x) => x.key === "co2"); return v && v.raw != null ? v.raw : -1; };
      rooms.sort((a, b) => co2(b) - co2(a) || a.name.localeCompare(b.name));
    } else rooms.sort((a, b) => a.name.localeCompare(b.name));
    const pin = (r) => (this._pins.includes(r.key) ? 0 : 1);
    rooms.sort((a, b) => pin(a) - pin(b));
    return rooms;
  }
  _select(key) { const moved = this._sel !== key; this._sel = key; store.set("lw_room", key || ""); try { history.replaceState(null, "", key ? "#room=" + encodeURIComponent(key) : location.pathname + location.search); } catch (e) { /* ignore */ } this._render(); if (moved) FAM.top(this); }
  _key(ev) {
    if (this.offsetParent === null && !this.isConnected) return;
    if (ev.key === "Escape" && this._menu) { this._toggleMenu(false); this.shadowRoot.querySelector("#more")?.focus(); return; }
    if (ev.key === "Escape") { if (this._help) { this._closeHelp(); } else if (this._sel) this._select(null); return; }
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const tg = ev.composedPath && ev.composedPath()[0];
    if (tg && (/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) || tg.isContentEditable)) return;
    const k = (ev.key || "").toLowerCase();
    if (k === "h" || ev.key === "?") { if (this._help) this._closeHelp(); else { this._help = true; this._render(); this.shadowRoot.querySelector("#hclose")?.focus(); } return; }
    if (this._help && ev.key === "Tab") { const l = [...this.shadowRoot.querySelectorAll(".dlg button, .dlg a, .dlg summary")].filter((n) => n.offsetParent), i = l.indexOf(this.shadowRoot.activeElement), n = l[(i + (ev.shiftKey ? -1 : 1) + l.length) % l.length]; ev.preventDefault(); if (n) n.focus(); return; }
    if (!this._help) {
      if (k === "s" && !this._sel) { this._nextSort(); return; }
      if (k === "p" && this._sel) { this._pin(this._sel); return; }
      if (k === "o" && !this._sel) { this._only = !this._only; store.set("lw_only", this._only ? "1" : "0"); this._render(); return; }
      if (k === "/" && !this._sel) { const qi = this.shadowRoot.querySelector("#q"); if (qi) { ev.preventDefault(); qi.focus(); return; } }
      if (k === "k") { this._setKiosk(!this._kiosk); return; }
      if (k === "l") { this._cycleLang(); return; }
      if (k === "a") { this._toggleAlerts(); return; }
      if (k === "g") { this._emoji = !this._emoji; store.set("lw_face", this._emoji ? "emoji" : "mascot"); this._render(); return; }
      if (k === "b") { this._cb = !this._cb; store.set("lw_cb", this._cb ? "1" : "0"); this._render(); return; }
      if (k === "e" && this._sel) { this.shadowRoot.querySelector("#csv")?.click(); return; }
      if (ev.key === "+" || ev.key === "=" || ev.key === "-") { this._size = Math.max(0, Math.min(2, this._size + (ev.key === "-" ? -1 : 1))); store.set("lw_size", String(this._size)); this._render(); return; }
      if (ev.key === "Home" || ev.key === "End") { const rs = this._rooms(), r = ev.key === "Home" ? rs[0] : rs[rs.length - 1]; if (r) { ev.preventDefault(); this._select(r.key); } return; }
      if (/^[1-9]$/.test(ev.key)) { const rs = this._rooms(), r = rs[Number(ev.key) - 1]; if (r) { this._select(r.key); } return; }
      if (k === "t" && this._sel) { const order = ["6h", "24h", "7d"]; this._range = order[(order.indexOf(this._range) + 1) % order.length]; store.set("lw_range", this._range); this._render(); return; }
      if (k === "c" && !this._sel) { this.shadowRoot.querySelector("#copyall")?.click(); return; }
      if (k === "m") { this._toggleMenu(); return; }
      if (k === "v" && !this._sel) { this._list = !this._list; store.set("lw_list", this._list ? "1" : "0"); this._render(); return; }
      if (k === "r" && rooms_ok(this)) { this._rotToggle(); return; }
      if (k === "f") { try { document.fullscreenElement ? document.exitFullscreen() : this.requestFullscreen(); } catch (e) { /* ignore */ } return; }
    }
    if (!this._sel || this._help) return;
    if (ev.key === "ArrowRight" || ev.key === "ArrowLeft") {
      const rooms = this._rooms(); const i = rooms.findIndex((r) => r.key === this._sel);
      if (i < 0) return;
      const n = rooms[(i + (ev.key === "ArrowRight" ? 1 : rooms.length - 1)) % rooms.length];
      this._select(n.key);
    }
  }
  _call(domain, service, eid, extra) { this._hass.callService(domain, service, { entity_id: eid, ...(extra || {}) }); }
  _toggle(eid, domain) {
    const s = this._hass.states[eid]; if (!s) return;
    if (domain === "climate") return this._call("climate", s.state === "off" ? "turn_on" : "turn_off", eid);
    if (domain === "button") return this._call("button", "press", eid);
    return this._call(domain, "toggle", eid);
  }
  _devState(d, t) {
    const s = this._hass.states[d.entity]; if (!s) return { text: "", on: false };
    const a = s.attributes || {};
    if (d.domain === "cover") {
      const m = { open: t.open, closed: t.closed, opening: t.opening, closing: t.closing }[s.state] || s.state;
      return { text: a.current_position != null ? `${m} · ${a.current_position} %` : m, on: s.state !== "closed" };
    }
    if (d.domain === "climate") {
      const act = a.hvac_action ? { heating: t.heating, idle: t.idle, off: t.off }[a.hvac_action] || a.hvac_action : (s.state === "off" ? t.off : t.on);
      const cur = a.current_temperature != null ? ` · ${a.current_temperature} °C` : "";
      return { text: act + cur, on: s.state !== "off" };
    }
    const on = s.state === "on";
    return { text: on ? t.on : t.off, on };
  }
  /* ---- history ---- */
  _histKey(room, key) { return room.key + "|" + key + "|" + this._range; }
  _hours() { return { "6h": 6, "24h": 24, "7d": 168 }[this._range] || 24; }
  async _loadHist(room, key) {
    const hk = this._histKey(room, key); const c = this._hist[hk];
    if (c && (c.loading || Date.now() - c.at < 300000)) return;
    const ids = (room.sources && room.sources[key === "pm25" ? "pm25" : key === "co2" ? "carbon_dioxide" : key]) || [];
    this._hist[hk] = { loading: true, at: Date.now() };
    if (!ids.length || !this._hass.callWS) { this._hist[hk] = { error: true, at: Date.now() }; return this._render(); }
    try {
      const hrs = this._hours(); const end = new Date(), start = new Date(end.getTime() - hrs * 3600 * 1000);
      const res = await this._hass.callWS({ type: "history/history_during_period", start_time: start.toISOString(), end_time: end.toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false });
      const N = 96, t0 = start.getTime() / 1000, step = (hrs * 3600) / N;
      const series = ids.map((id) => {
        const pts = (res[id] || []).map((p) => {
          const v = parseFloat(p.s ?? p.state); let tm = p.lu ?? p.lc;
          if (tm == null && (p.last_updated || p.last_changed)) tm = Date.parse(p.last_updated || p.last_changed) / 1000;
          if (typeof tm === "string") tm = Date.parse(tm) / 1000;
          return [tm ?? t0, v];
        }).filter((p) => !isNaN(p[1])).sort((a, b) => a[0] - b[0]);
        const out = []; let j = 0, last = null;
        for (let i = 0; i < N; i++) {
          const tt = t0 + i * step;
          while (j < pts.length && pts[j][0] <= tt) { last = pts[j][1]; j++; }
          out.push(last);
        }
        return out;
      });
      const avg = [];
      for (let i = 0; i < N; i++) { const vs = series.map((s) => s[i]).filter((v) => v != null); avg.push(vs.length ? vs.reduce((a, b) => a + b, 0) / vs.length : null); }
      this._hist[hk] = { data: avg, at: Date.now(), step };
    } catch (e) { console.error("lw history", e); this._hist[hk] = { error: true, at: Date.now() }; }
    this._render();
  }
  _chart(room, t) {
    this._chartMeta = null;
    const key = this._chartKey, hk = this._histKey(room, key), h = this._hist[hk];
    const tabs = KEYS.map((k) => `<button class="chip ${k === key ? "sel" : ""}" data-chart="${k}" aria-pressed="${k === key}">${esc(t[k])}</button>`).join("") +
      `<span class="rsp"></span>` + ["6h", "24h", "7d"].map((r) => `<button class="chip ${r === this._range ? "sel" : ""}" data-range="${r}" aria-pressed="${r === this._range}">${esc(t["r" + r])}</button>`).join("") + `<button class="chip" id="csv" title="CSV" aria-label="CSV">⭳ ${esc(t.csv)}</button>`;
    let body;
    if (!h || h.loading) body = `<div class="muted">${esc(t.loading)}</div>`;
    else if (h.error || !h.data || !h.data.some((v) => v != null)) body = `<div class="muted">${esc(t.nohist)}</div>`;
    else {
      const d = h.data, sc = this._scale(key); const vals = d.filter((v) => v != null);
      const mn = Math.min(...vals), mx = Math.max(...vals);
      const lo = Math.min(sc[0], mn), hi = Math.max(sc[1] * (key === "co2" || key === "pm25" ? 0.6 : 1), mx);
      const W = 600, H = 180, X = (i) => (i / (d.length - 1)) * W, Y = (v) => H - ((v - lo) / (hi - lo)) * H;
      const bands = sc[2].map(([a, b, l]) => { const y1 = Math.max(0, Y(Math.min(b, hi))), y2 = Math.min(H, Y(Math.max(a, lo))); return y2 > y1 ? `<rect x="0" y="${y1.toFixed(1)}" width="${W}" height="${(y2 - y1).toFixed(1)}" fill="${COL[l]}" opacity=".13"/>` : ""; }).join("");
      let path = "", pen = false;
      d.forEach((v, i) => { if (v == null) { pen = false; return; } path += `${pen ? "L" : "M"}${X(i).toFixed(1)},${Y(v).toFixed(1)} `; pen = true; });
      const unit = room.values.find((v) => v.key === key)?.unit || "";
      const fv = (v) => (key === "temperature" ? v.toFixed(1) : String(Math.round(v)));
      body = `<div class="chartwrap"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(t[key])} ${esc(t.history)}">${bands}<path d="${path}" fill="none" stroke="var(--ink)" stroke-width="2" vector-effect="non-scaling-stroke"/><line id="cur" x1="0" x2="0" y1="0" y2="${H}" stroke="var(--main)" stroke-width="1.5" vector-effect="non-scaling-stroke" visibility="hidden"/></svg><span class="ylab" style="top:2px">${esc(fv(hi))}</span><span class="ylab" style="top:${H - 18}px">${esc(fv(lo))}</span><i class="nowdot" style="top:${(Y(d[d.length - 1] ?? lo) - 4).toFixed(0)}px" aria-hidden="true"></i>
        <div class="axis"><span>${esc(t["a" + this._range])}</span><span id="readout" aria-live="off">${esc(t.min)} ${mn.toFixed(key === "temperature" ? 1 : 0)} · ${esc(t.max)} ${mx.toFixed(key === "temperature" ? 1 : 0)} ${esc(unit)}</span><span>${esc(t.now_)}</span></div></div>`;
      this._chartMeta = { d, unit, key, mn, mx, t, step: h.step || 900, end: h.at, room: room.key };
    }
    return `<div class="card"><h3>${esc(t.history.replace("(24 h)", "").replace(/\s*$/, ""))}</h3><div class="chips">${tabs}</div>${body}</div>`;
  }
  _rank(rooms, t) {
    const rows = rooms.map((r) => [r, r.values.find((v) => v.key === "co2")]).filter(([, v]) => v && v.raw != null).sort((a, b) => b[1].raw - a[1].raw);
    if (rows.length < 2) return "";
    const sc = this._scale("co2"), span = sc[1] - sc[0];
    return `<div class="card rank"><h3>${esc(t.rank)}</h3>${rows.map(([r, v]) => `<button class="link rrow" data-room="${esc(r.key)}"><span>${esc(r.name)}</span><span class="rbar"><i style="width:${Math.max(3, Math.min(100, ((v.raw - sc[0]) / span) * 100)).toFixed(0)}%;background:${this._lcol(v.level)}"></i></span><b>${esc(v.value)} ppm</b></button>`).join("")}</div>`;
  }
  _gauge(v) {
    const sc = this._scale(v.key); if (!sc || v.raw == null) return "";
    const [a, b, segs] = sc; const pos = Math.max(0, Math.min(100, ((v.raw - a) / (b - a)) * 100));
    const parts = segs.map(([f, to, l]) => `<i style="left:${((f - a) / (b - a)) * 100}%;width:${((to - f) / (b - a)) * 100}%;background:${COL[l]}"></i>`).join("");
    return `<div class="gauge" aria-hidden="true">${parts}<b style="left:${pos}%"></b></div>`;
  }
  _problems(room, t) {
    const rows = room.values.filter((v) => v.level >= 1 && v.raw != null).sort((a, b) => b.level - a.level).map((v) => {
      const sc = this._scale(v.key); let dir = "";
      if (v.key === "temperature" || v.key === "humidity") dir = v.raw < (v.key === "temperature" ? 17 : 30) ? t.tooLow : t.tooHigh;
      return `<li>${LVLICON[v.level]} <b>${esc(t[v.key])}</b> ${esc(v.value)} ${esc(v.unit)} ${v.level === 2 ? esc(t.isPoor) : esc(t.isFair)}${dir ? " (" + esc(dir) + ")" : ""} <small>${esc(t.limit)} ${esc(this._lim(v.key))}</small></li>`;
    });
    return rows.length ? `<ul class="probs">${rows.join("")}</ul>` : `<p class="muted">${esc(t.allgood)}</p>`;
  }
  _devices(room, t) {
    if (!room.devices.length) return "";
    const names = {};
    room.devices.forEach((d) => { const k = d.group + "|" + d.name; names[k] = (names[k] || 0) + 1; });
    const groups = {};
    room.devices.forEach((d) => {
      let name = d.name;
      if (names[d.group + "|" + d.name] > 1) { const s = this._hass.states[d.entity]; if (s && s.attributes.friendly_name) name = s.attributes.friendly_name; }
      (groups[d.group] = groups[d.group] || []).push({ ...d, label: name });
    });
    return `<div class="card"><h3>${esc(t.devices)}</h3>${Object.entries(groups).map(([g, list]) => `<div class="grp"><small>${esc(g)}</small><div class="devs">${list.map((d) => {
      const st = this._devState(d, t);
      if (d.domain === "cover") {
        return `<div class="cov"><span class="covname">${esc(d.label)} <small>${esc(st.text)}</small></span><span class="covbtns"><button class="dev" data-cov="open_cover" data-ent="${esc(d.entity)}">${esc(t.cover_open)}</button><button class="dev" data-cov="stop_cover" data-ent="${esc(d.entity)}">${esc(t.cover_stop)}</button><button class="dev" data-cov="close_cover" data-ent="${esc(d.entity)}">${esc(t.cover_close)}</button></span></div>`;
      }
      return `<button class="dev ${st.on ? "on" : ""}" data-ent="${esc(d.entity)}" data-dom="${esc(d.domain)}" aria-pressed="${st.on}"><span>${esc(d.label)}</span><small>${esc(st.text)}</small></button>`;
    }).join("")}</div></div>`).join("")}</div>`;
  }
  _mascot(level, cls = "mascot") {
    const lv = badge(level), em = { good: "🙂", fair: "😐", poor: "😷", unknown: "❔" }[lv];
    if (this._emoji) return `<span class="${cls} emo" aria-hidden="true">${em}</span>`;
    return `<img class="${cls}" src="/luftwaechter_static/mascot/${lv}.svg" data-em="${em}" width="48" height="56" alt="" aria-hidden="true" decoding="async">`;
  }
  _keysTable(t) {
    const rows = [["← →", t.kRoom], ["1–9", t.kNum], ["+ −", t.kSize], ["A", t.kAlerts], ["B", t.kCb], ["G", t.kFace], ["E", t.kCsv], ["Home · End", t.kEnds], ["T", t.kRange], ["L", t.kLang], ["Esc", t.kBack], ["/", t.kSearch], ["S", t.kSort], ["P", t.kPin], ["O", t.kOnly], ["V", t.kList], ["C", t.kCopy], ["M", t.kMenu], ["R", t.kRot], ["F", t.kFs], ["H · ?", t.kHelp]];
    return `<section class="keys"><h3>${esc(t.kTitle)}</h3><table>${rows.map(([k, d]) => `<tr><th scope="row"><kbd>${esc(k)}</kbd></th><td>${esc(d)}</td></tr>`).join("")}</table></section>`;
  }
  _helpDlg(t) {
    if (!this._help) return "";
    const lang = this._lang(), how = [...(HOW[lang] || HOW.en), [FAM.tx("swapQ", lang), FAM.tx("swap", lang)], [FAM.tx("howQ", lang), FAM.tx("how", lang)]], admin = !!(this._hass.user && this._hass.user.is_admin), G = "https://github.com/DanStasiak/luftwaechter-ha";
    const sel = this._rooms().find((r) => r.key === this._sel), ln = (u, l) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
    const val = (k) => { const v = sel && sel.values.find((y) => y.key === k); return v && v.raw != null ? ` · ${t.nowV.replace("{v}", v.value + " " + v.unit)}` : ""; };
    return `<div class="ovl" id="ovl"><div class="dlg" role="dialog" aria-modal="true" aria-label="${esc(t.helpMain)}"><div class="dh"><h2>${esc(t.helpMain)}</h2><button class="x" id="hclose" aria-label="${esc(t.close)}">✕</button></div>
      <div class="hfaces">${["good", "fair", "poor", "unknown"].map((l) => `<span>${this._mascot(l)}<small>${esc(FAM.tx(l, lang))}</small></span>`).join("")}</div><p>${esc(t.faceNote)}</p>
      <h2 class="ht">${esc(t.howTitle)}</h2>${how.map((q, i) => `<details class="how" data-how="${i}" ${this._how && this._how.has(i) ? "open" : ""}><summary>${esc(q[0])}</summary><ol>${q[1].map((s) => `<li>${esc(s)}</li>`).join("")}</ol>${q[2] && admin ? `<button class="tool act" data-go="${esc(q[2])}">${esc(q[3])}</button>` : ""}</details>`).join("")}
      <h2 class="ht">${esc(t.helpTitle)}</h2>${KEYS.map((k) => `<section><h3>${esc(t[k])} <small>${esc(this._lim(k))}${esc(val(k))}</small></h3><p>${esc(t[HELPKEY[k][0]])}</p><p><b>${esc(t.causes)}:</b> ${esc(t[HELPKEY[k][1]])}</p><p><b>${esc(t.todo)}:</b> ${esc(t[HELPKEY[k][2]])}</p></section>`).join("")}${this._keysTable(t)}<p class="muted">${esc(FAM.tx("using", lang).replace("{a}", "Luftwächter " + (this._version || "")))}</p><p class="hlinks">${ln(lang === "de" ? G + "/blob/main/README.de.md" : G, t.hGuide)} ${ln(G + "/blob/main/CHANGELOG.md", t.hNews)} ${ln(G + "/issues", t.hBug)} ${ln("https://buymeacoffee.com/dstasiak", t.coffee)} ${ln("https://paypal.biz/DanStasiak", lang === "de" ? "Mit PayPal unterstützen" : "Support via PayPal")}</p></div></div>`;
  }
  _go(path) { this._help = false; try { history.pushState(null, "", path); window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } })); } catch (e) { location.href = path; } }
  _age(e, t) {
    const u = e.attributes.updated; if (!u) return "";
    const m = Math.max(0, Math.round((Date.now() / 1000 - u) / 60));
    return `${t.updated}: ${m < 1 ? t.now : t.ago.replace("{n}", m)}`;
  }
  _render() {
    const t = { ...this._t(), ...EXTRA[this._lang()] }, e = this._house(), root = this.shadowRoot, FL = Object.fromEntries(["good", "fair", "poor", "unknown"].map((k) => [k, FAM.tx(k, this._lang())]));
    const od = root.querySelector(".dlg"), hf = od && root.activeElement ? [...od.querySelectorAll("button, a, summary")].indexOf(root.activeElement) + 1 : 0;
    const css = `${FAM.tokens}${FAM.parts}
.wrap{font-size:${[14, 16, 19][this._size] || 16}px}.wrap p{margin:0 0 6px}.muted{color:var(--muted);margin:0}
.tool,.chip{border:0;background:none;box-shadow:inset 0 0 0 1.5px var(--line);border-radius:999px;min-height:40px;padding:6px 16px;font-weight:500;color:var(--ink)}.tool:hover,.chip:hover{background:var(--tint)}.tool[aria-pressed=true],.chip.sel{background:var(--band);color:#F6FAF2;box-shadow:none}:host(.dark) .tool[aria-pressed=true],:host(.dark) .chip.sel{background:var(--hi);color:#10281B}
.tool.act{min-height:44px;font-weight:700;color:var(--act);box-shadow:inset 0 0 0 1.5px var(--act)}.tool.go{min-height:44px;font-weight:700;background:var(--act);color:var(--actink);box-shadow:none}.tool.go:hover{filter:brightness(1.08)}
.band .tool{color:#fff;font-weight:700;min-height:44px;padding:8px 20px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.5)}.band .tool:hover{background:rgba(255,255,255,.1)}.band .tool.go{background:var(--act);color:var(--actink);box-shadow:none}.band .tool[aria-pressed=true]{background:var(--hi);color:#10281B;box-shadow:none}.acts{display:flex;flex-wrap:wrap;gap:8px;flex-basis:100%;align-items:center}.acts .sp{flex:1}
.band .emo{font-size:64px;line-height:1;width:auto;height:auto;filter:none}
.card{border-radius:22px;padding:20px 22px;background:var(--surface);margin-top:16px;box-shadow:var(--lift),inset 0 0 0 1px var(--line)}.wrap h3{margin:0 0 10px;font-size:19.2px;line-height:1.25}h3 small{font:400 13.6px var(--body);color:var(--muted);margin-left:6px}
.tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr));gap:16px}
.tile{border:0;border-radius:22px;padding:18px 20px;background:var(--surface);color:var(--ink);text-align:left;display:flex;flex-direction:column;align-items:flex-start;gap:3px;box-shadow:var(--lift),inset 0 0 0 1px var(--line)}.tile>*{max-width:100%}.tile:hover{background:var(--tint)}.tile.poor{box-shadow:var(--lift),inset 0 0 0 2px var(--poor)}.tile.fair{box-shadow:var(--lift),inset 0 0 0 2px var(--fair)}
.tile b{font:700 20px/1.2 var(--display)}.th{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;justify-content:space-between;width:100%;margin-bottom:4px}.tile small{display:block;font-size:.92em}.tile .mini{color:var(--muted);font-size:.85em}.dots{display:flex;gap:5px;margin-top:10px}.dots i{width:22px;height:7px;border-radius:4px;display:block}.dots.cbd{gap:6px}.dots.cbd i{width:20px;height:20px;border-radius:6px;font-style:normal;font-size:12px;line-height:20px;text-align:center;color:#fff;font-weight:700}:host(.dark) .dots.cbd i{color:#10281B}
.legend{font-size:.82em;margin:12px 2px 0}.mold{color:var(--poort)}.spark{display:block;width:100%;height:22px;margin-top:6px}
.tiles.list{grid-template-columns:1fr;gap:10px}.tiles.list .tile{flex-direction:row;flex-wrap:wrap;align-items:center;gap:2px 14px;padding:12px 18px}.tiles.list .th{width:auto;margin:0}.tiles.list .dots{margin:0 0 0 auto}.tiles.list .spark{width:110px;margin:0}
.cols{display:grid;grid-template-columns:minmax(0,1fr);gap:0 16px}@media(min-width:860px){.cols{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
.vals{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}.val{border:0;border-radius:14px;padding:12px 14px;background:var(--tint);text-align:left;width:100%;display:block;color:var(--ink)}button.val:hover{box-shadow:inset 0 0 0 1.5px var(--main)}.val small{display:block;color:var(--muted);font-size:.85em}.val b{font:800 24px/1.2 var(--display);font-variant-numeric:tabular-nums}.val i{font-style:normal;color:var(--muted);font-size:.82em}.val small .sym{font-weight:700;margin-right:4px}
.gauge{position:relative;height:7px;border-radius:4px;margin-top:8px}.gauge i{position:absolute;top:0;bottom:0;opacity:.6}.gauge i:first-child{border-radius:4px 0 0 4px}.gauge i:nth-last-child(2){border-radius:0 4px 4px 0}.gauge b{position:absolute;top:-3px;width:4px;height:13px;background:var(--ink);border-radius:2px;transform:translateX(-2px)}
.probs,.todo{list-style:none;margin:0;padding:0;display:grid;gap:8px}.probs small{color:var(--muted);margin-left:4px}.todo{margin-bottom:8px}
.link{border:0;background:none;text-align:left;padding:4px 0;color:var(--ink)}.link b{color:var(--act);text-decoration:underline;text-underline-offset:3px}.todo .link{display:flex;gap:10px;align-items:flex-start}.todo .link .sico{width:22px;height:22px}
.chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.rsp{flex-basis:100%;height:0}
.chartwrap{position:relative}.chartwrap svg{width:100%;height:180px;display:block;border-radius:12px;touch-action:pan-y}.axis{display:flex;justify-content:space-between;font-size:.82em;color:var(--muted);margin-top:6px;gap:8px}.ylab{position:absolute;left:4px;font-size:12px;color:var(--muted);pointer-events:none;background:var(--surface);border-radius:4px;padding:0 4px}.nowdot{position:absolute;right:-4px;width:9px;height:9px;border-radius:50%;background:var(--main);border:2px solid var(--surface);pointer-events:none}
.grp{margin-top:10px}.grp>small{color:var(--muted)}.devs{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.dev{border:0;border-radius:14px;padding:10px 16px;min-height:44px;background:var(--tint);color:var(--ink);display:inline-flex;flex-direction:column;align-items:flex-start;line-height:1.25;font-weight:600}.dev small{color:var(--muted);font-size:.8em;font-weight:400}.dev:hover{box-shadow:inset 0 0 0 1.5px var(--main)}.dev.on{background:var(--band);color:#F6FAF2}.dev.on small{color:var(--soft)}
.cov{display:flex;align-items:center;gap:10px;flex-wrap:wrap;width:100%}.covname small{color:var(--muted);margin-left:4px}.covbtns{display:flex;gap:6px;margin-left:auto}.covbtns .dev{flex-direction:row}
.sum{margin:0 0 16px}.sumhead h3{margin:0 0 8px}.stats{display:none}
.stale{background:var(--tint);box-shadow:inset 5px 0 0 var(--fair);border-radius:14px;padding:12px 16px;margin-bottom:14px}.warn{color:var(--fairt);margin-bottom:6px}.out{display:flex;gap:16px;align-items:center}.out .big{font-size:38px;line-height:1}
.vent{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.venttime{font:800 24px var(--display);font-variant-numeric:tabular-nums}.vent.done{box-shadow:inset 0 0 0 2px var(--poor)}.band .venttime{font-size:16px}.ai p{margin:10px 0 0}
.rrow{display:grid;grid-template-columns:minmax(70px,26%) 1fr auto;gap:12px;align-items:center;width:100%;padding:6px 0}.rrow b{color:var(--ink);text-decoration:none}.rbar{display:block;height:10px;border-radius:5px;background:var(--tint);overflow:hidden}.rbar i{display:block;height:100%;border-radius:5px}
.onb ol{margin:8px 0 0;padding-left:20px;display:grid;gap:6px}.search{width:100%;margin:0 0 14px;padding:10px 18px;min-height:44px;border-radius:999px;border:1.5px solid var(--line);background:var(--surface);color:var(--ink)}
.acts{position:relative}.menu{position:absolute;left:0;top:calc(100% + 6px);z-index:7;width:min(320px,100%);background:var(--surface);color:var(--ink);border-radius:18px;padding:8px;display:grid;gap:2px;box-shadow:0 18px 44px rgba(0,0,0,.35),inset 0 0 0 1px var(--line)}.mi{border:0;background:none;text-align:left;padding:10px 12px;border-radius:12px;display:flex;gap:10px;align-items:center;color:var(--ink)}.mi:hover{background:var(--tint)}.mi span{width:20px;text-align:center}.mi[aria-pressed=true]::after{content:"✓";margin-left:auto;color:var(--act);font-weight:700}
.ovl{position:fixed;inset:0;background:rgba(8,16,24,.55);display:flex;align-items:center;justify-content:center;padding:16px 12px;z-index:10}.dlg{background:var(--surface);color:var(--ink);border-radius:18px;max-width:600px;max-height:calc(100dvh - 32px);overflow:auto;padding:20px;width:100%;box-shadow:0 24px 60px rgba(0,0,0,.35)}
.dh{display:flex;justify-content:space-between;align-items:center;position:sticky;top:-20px;margin:-20px -20px 0;padding:16px 20px 8px;background:var(--surface);z-index:1}.dh h2{margin:0;font-size:20.8px}.x{border:0;width:40px;height:40px;border-radius:12px;background:var(--tint);color:var(--ink);font-size:16.8px}
.hfaces{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center;font-size:13.1px;margin:4px 0 12px}.hfaces .mascot{height:64px;width:auto;display:block;margin:0 auto 4px}.hfaces .emo{font-size:40px;line-height:64px}.hfaces small{display:block;font-size:13.1px}.dlg .ht{font-size:19.2px;margin:20px 0 8px}.how{border-top:1px solid var(--line)}.how summary{padding:12px 0;font-weight:700;cursor:pointer;list-style:none;display:flex;gap:10px;align-items:baseline}.how summary::-webkit-details-marker{display:none}.how summary::before{content:"›";font:700 19.2px var(--display)}.how[open]>summary::before{transform:rotate(90deg)}.how[open]{padding-bottom:12px}.how ol{margin:0 0 10px;padding-left:22px;display:grid;gap:5px}.dlg section{border-top:1px solid var(--line);padding-top:12px;margin-top:12px}.dlg section h3{margin:0 0 4px;font-size:16px}.dlg p{margin:4px 0}.hlinks{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:12px!important}.hlinks a{color:var(--act)}
.keys table{border-collapse:collapse;width:100%}.keys th{text-align:left;white-space:nowrap;padding:3px 10px 3px 0;font-weight:400}.keys td{padding:3px 0}kbd{font:inherit;font-size:.85em;border:1px solid var(--line);border-radius:6px;padding:1px 7px;background:var(--tint)}
:host(.kiosk) .band .tool:not(#kioskoff){opacity:.45}:host(.kiosk) .band .tool:hover,:host(.kiosk) .band .tool:focus-visible{opacity:1}.kiosk #ventpill,.kiosk #q,.kiosk .ffoot{display:none}
@media (forced-colors:active){.tile{border:2px solid CanvasText!important}}@media print{.menuwrap,.tool,#ovl,.chips,.ffoot{display:none!important}.wrap{max-width:none}}`;
    if (!e) { const has = this._hass && this._hass.states && Object.keys(this._hass.states).length > 5; this._box.innerHTML = `<style>${css}</style><div class="wrap" role="main">${has ? `<div class="card">${esc(t.noHouse)}</div>` : "<p>…</p>"}</div>`; return; }
    const a = this._attrs(), rooms = this._rooms();
    const sel = rooms.find((r) => r.key === this._sel);
    let body = "", tally = "";
    if (!rooms.length) body = `<div class="card onb"><h3>${esc(t.onbTitle)}</h3><p class="muted">${esc(t.none)}</p><ol><li>${esc(t.onb1)}</li><li>${esc(t.onb2)}</li><li>${esc(t.onb3)}</li></ol></div>`;
    else if (!sel) {
      const todo = rooms.filter((r) => ["open", "close", "wait", "keep_open"].includes(r.action) || r.level === "poor" || r.level === "fair");
      const attn = rooms.filter((r) => r.level === "poor" || r.level === "fair").length;
      const goodN = rooms.filter((r) => r.level === "good").length;
      const worst = rooms.some((r) => r.level === "poor") ? "poor" : attn ? "fair" : "good";
      const sum = todo.length || this._scoreLine() || rooms.length > 1 ? `<div class="card sum"><div class="sumhead"><h3>${esc(t.attention)}</h3></div>${todo.length ? `<ul class="todo">${todo.map((r) => `<li><button class="link" data-room="${esc(r.key)}"><span>${ICON[r.action] && r.action !== "keep_closed" ? ICON[r.action] : LVLICON[["good", "fair", "poor"].indexOf(r.level)] || FAM.icon.unknown}</span><span><b>${esc(r.name)}</b>: ${esc(r.headline)}</span></button></li>`).join("")}</ul><p class="muted">${esc(t.rooms_n.replace("{a}", attn).replace("{n}", rooms.length))}</p>` : `<p class="muted">${esc(t.nothing)}</p>`}${rooms.length > 1 ? `<p class="muted goodof">${esc(t.goodOf.replace("{g}", goodN).replace("{n}", rooms.length))}</p>` : ""}${this._scoreLine() ? `<p class="muted score">${esc(this._scoreLine())}</p>` : ""}</div>` : "";
      const stats = this._stats(rooms, a.lang);
      const shown = this._only ? rooms.filter((r) => r.level !== "good") : rooms;
      tally = `<dl class="tally" aria-label="${esc(t.avgT)}">${stats.map(([k, v, u]) => `<div><dt>${esc(t[k])} Ø</dt><dd>${esc(v)}<small>${esc(u)}</small></dd></div>`).join("")}</dl>`;
      body = sum + `${shown.length ? "" : `<p class="muted">${esc(t.nothing)}</p>`}${rooms.length >= 6 ? `<input class="search" id="q" type="search" value="${esc(this._q)}" placeholder="${esc(t.search)}" aria-label="${esc(t.search)}">` : ""}<p class="muted" id="nomatch" hidden>${esc(t.noMatch)}</p><div class="tiles${this._list ? " list" : ""}">${shown.map((r) => {
        const bad = r.values.filter((v) => v.level >= 1 && v.raw != null).sort((x, y) => y.level - x.level)[0];
        const co2 = r.values.find((v) => v.key === "co2");
        return `<button class="tile ${badge(r.level)}" data-name="${esc(r.name.toLowerCase())}" data-room="${esc(r.key)}" aria-label="${esc(r.name)}: ${esc(FL[badge(r.level)])}" title="${esc(r.headline)} · ${esc(r.detail)}">
          <span class="th"><b>${this._pins.includes(r.key) ? "★ " : ""}${esc(r.name)}</b><span class="pill fbad b-${badge(r.level)}" title="${r.since >= 2 ? esc(t.sinceFor.replace("{l}", t[r.level] || t.unknown).replace("{t}", this._dur(r.since))) : ""}" >${esc(FL[badge(r.level)])}</span></span><small>${esc(r.headline)}</small>
          ${bad ? `<small style="color:${TCOL[bad.level]};font-weight:600">${esc(t[bad.key])}: ${esc(bad.value)} ${esc(bad.unit)}</small>` : ""}<small class="mini">${r.values.filter((v) => v.raw != null).map((v) => esc(v.value) + "\u00a0" + esc(v.unit)).join(" · ")}</small>${r.trend === "up" || r.trend === "down" ? `<small>${r.trend === "up" ? "↗" : "↘"} ${esc(t[r.trend === "up" ? "trendUp" : "trendDown"])}</small>` : ""}${r.mold ? `<small class="mold">${FAM.icon.drop} ${esc(t.mold)}</small>` : ""}${this._spark(r)}<div class="dots${this._cb ? " cbd" : ""}" aria-hidden="true">${r.values.map((v) => `<i title="${esc(t[v.key])}: ${esc(v.value)} ${esc(v.unit)}" style="background:${this._lcol(v.level)}">${this._cb ? this._sym(v.level) : ""}</i>`).join("")}</div></button>`;
      }).join("")}</div><p class="muted legend">${esc(t.legend)}</p>${this._rank(rooms, t)}`;
    } else {
      const li = rooms.findIndex((r) => r.key === sel.key);
      const ar = sel.trend === "up" || sel.trend === "down" ? `<p class="muted">${sel.trend === "up" ? "↗" : "↘"} ${esc(t[sel.trend === "up" ? "trendUp" : "trendDown"])}</p>` : "", lines = `${sel.warn ? `<p class="warn">${esc(sel.warn)}</p>` : ""}${ar}${this._scoreText(sel.score, t) ? `<p class="muted score">${esc(this._scoreText(sel.score, t))}</p>` : ""}${sel.since >= 2 ? `<p class="muted">${esc(t.sinceFor.replace("{l}", t[sel.level] || t.unknown).replace("{t}", this._dur(sel.since)))}</p>` : ""}`;
      body = `${this._ventCard(sel, t)}${this._aiCard(sel, t)}${lines ? `<div class="card">${lines}</div>` : ""}
      <div class="cols"><div><div class="card"><h3>${esc(t.problems)}</h3>${this._problems(sel, t)}</div>
        <div class="card"><h3>${esc(t.values)}</h3><div class="vals">${sel.values.map((v) => { const src = this._srcOf(sel, v.key), tag = src ? "button" : "div"; return `<${tag} class="val" ${src ? `type="button" data-more="${esc(src)}"` : ""} title="${esc(t.limits)}: ${esc(this._lim(v.key))}${src ? " · " + esc(t.tapVal) : ""}"><small>${this._cb ? `<span class="sym">${this._sym(v.level)}</span>` : ""}${esc(t[v.key])}</small><b>${esc(v.value)}</b> <i>${esc(v.unit)}</i>${v.counts === false && v.raw != null ? `<small class="nocount">${esc(t.noCount)}</small>` : this._gauge(v)}</${tag}>`; }).join("")}</div>${sel.dew ? `<p class="muted" style="margin-top:10px">${esc(t.dew)}: ${esc(sel.dew)} °C${sel.mold ? ` · <span class="mold">${FAM.icon.drop} ${esc(t.mold)}</span>` : ""}</p>` : ""}</div></div>
        <div>${this._chart(sel, t)}${this._devices(sel, t)}</div></div>`;
      this._pendingHist = sel;
    }
    const o = a.outside;
    const out = o ? `<div class="card out">${o.icon ? `<span class="big">${esc(o.icon)}</span>` : ""}<div><b>${esc(t.outside)}: ${esc(o.temp)} °C${o.cond ? ", " + esc(o.cond) : ""}</b>${(o.wind && o.wind !== "–") || (o.hum && o.hum !== "–") ? `<br><small>${o.wind && o.wind !== "–" ? `${esc(t.wind)} ${esc(o.wind)} km/h ${esc(o.windDir)}` : ""}${o.hum && o.hum !== "–" ? " · " + esc(o.hum) + " %" : ""}</small>` : ""}<br><small>${esc(o.tip)}</small></div></div>` : "";
    const lvl = badge(sel ? sel.level : e.state), up = this._updBar(t);
    this._bar.level(badge(e.state)); this.classList.toggle("kiosk", !!this._kiosk);
    const pill = this._vent && (!sel || sel.key !== this._vent.key) ? `<button class="tool" id="ventpill" data-room="${esc(this._vent.key)}">${FAM.icon.clock} <span class="venttime">${esc(this._fmtT(this._ventLeft()))}</span></button>` : "";
    const more = `<span class="menuwrap" id="menuwrap"><button class="tool" id="more" aria-haspopup="true" aria-expanded="${this._menu}">${esc(t.more)}</button><div class="menu" id="menu" ${this._menu ? "" : "hidden"}>${this._menuItems(rooms, sel, t)}</div></span>`;
    const acts = sel ? `<button class="tool" id="back">← ${esc(t.back)}</button><button class="tool" id="prev" aria-label="${esc(t.prev)}">‹</button><button class="tool" id="next" aria-label="${esc(t.next)}">›</button>${pill}${this._ventBtn(sel, t)}${this._aiBtn(sel, t)}${more}` : `${pill}${this._hass.user && this._hass.user.is_admin ? `<button class="tool" data-go="/config/integrations/integration/luftwaechter">${esc(t.settings)}</button>` : ""}${more}`;
    const head = `<div class="band ${sel ? "slim" : ""}"><div class="bin">${this._mascot(lvl, "face mascot")}<div class="ti"><h1 aria-live="polite">${esc(sel ? sel.name : t.title)}</h1><p class="tagl">${sel ? `<span class="fbad b-${lvl}">${esc(FL[lvl])}</span> ${esc(sel.headline)}` : esc(t.tagl)}</p><p class="sub">${esc(sel ? sel.detail : t["s_" + lvl])} <span class="upd">${esc(this._age(e, t))}</span></p></div>${tally}<div class="acts">${this._kiosk ? `<button class="tool go" id="kioskoff">${esc(t.kioskOff)}</button>` : ""}${acts}</div></div></div>`;
    this._box.innerHTML = `<style>${css}</style><div class="fupd">${up}</div>${head}<div class="wrap" role="main"><div class="stale" id="stale" role="status" ${this._staleMin() < this._staleLimit() ? "hidden" : ""}>${esc(t.stale.replace("{n}", this._staleMin()))}</div><div class="stale" id="silent" role="status" ${this._silent().length ? "" : "hidden"}>${esc(t.silent.replace("{r}", this._silent().join(", ")))}</div><div class="stale" id="mold" role="status" ${this._mold().length ? "" : "hidden"}>${FAM.icon.drop} ${esc(t.moldR.replace("{r}", this._mold().join(", ")))}</div>${body}${out}${FAM.foot("luftwaechter", this._lang(), this._version, this.classList.contains("own") || (this._narrow && !document.fullscreenEnabled) ? "" : `<button class="linkb" id="win">${esc(t.win)}</button>`)}${this._helpDlg(t)}</div>`;
    const q = (s) => root.querySelector(s), qa = (s) => root.querySelectorAll(s);
    if (this._refocus) { this._refocus = false; q("#help")?.focus(); }
    qa(".tile").forEach((b) => b.addEventListener("click", () => this._select(b.dataset.room)));
    try { const n = a.attention || 0, tot = a.total || rooms.length; const face = ({ good: "🙂", fair: "😐", poor: "😷" })[e.state] || ""; document.title = (face ? face + " " : "") + ((this._sel && rooms.find((r) => r.key === this._sel)) ? `Luftwächter · ${rooms.find((r) => r.key === this._sel).name}` : rooms.length ? `Luftwächter · ${n ? (this._lang() === "de" ? `${n} von ${tot} brauchen Aufmerksamkeit` : `${n} of ${tot} need attention`) : (this._lang() === "de" ? "Alles gut" : "All good")}` : "Luftwächter"); } catch (er) { /* ignore */ }
    if (!this._live) { this._live = document.createElement("div"); this._live.setAttribute("aria-live", "polite"); this._live.setAttribute("role", "status"); this._live.style.cssText = "position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"; }
    root.appendChild(this._live);
    const lv = {}; rooms.forEach((r) => { lv[r.key] = r.level; });
    if (this._lvPrev) { const ch = rooms.filter((r) => this._lvPrev[r.key] && this._lvPrev[r.key] !== r.level); if (ch.length) this._live.textContent = ch.map((r) => `${r.name}: ${t[r.level] || t.unknown}`).join(". "); }
    if (this._alerts && this._lvPrev && document.hidden && typeof Notification !== "undefined" && Notification.permission === "granted") {
      rooms.filter((r) => r.level === "poor" && this._lvPrev[r.key] && this._lvPrev[r.key] !== "poor").forEach((r) => { try { new Notification("Luftwächter", { body: t.alertBody.replace("{r}", r.name).replace("{l}", t.poor || "Poor"), tag: "lw-" + r.key }); } catch (er) { /* ignore */ } });
    }
    this._lvPrev = lv;
    this.shadowRoot.querySelector(".wrap")?.classList.toggle("kiosk", !!this._kiosk);
    const wrap = q(".wrap");
    if (wrap && sel && rooms.length > 1) {
      let x0 = null, y0 = 0;
      wrap.addEventListener("pointerdown", (ev) => { if (ev.pointerType === "touch") { x0 = ev.clientX; y0 = ev.clientY; } });
      wrap.addEventListener("pointerup", (ev) => { if (x0 === null) return; const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) { const rs = this._rooms(); const i = rs.findIndex((r) => r.key === this._sel); this._select(rs[(i + (dx < 0 ? 1 : rs.length - 1)) % rs.length].key); } });
    }
    q("#back")?.addEventListener("click", () => this._select(null));
    const step = (d) => { const rs = this._rooms(); const i = rs.findIndex((r) => r.key === this._sel); this._select(rs[(i + d + rs.length) % rs.length].key); };
    q("#prev")?.addEventListener("click", () => step(-1)); q("#next")?.addEventListener("click", () => step(1));
    q("#sort")?.addEventListener("click", () => this._nextSort());
    q("#pin")?.addEventListener("click", () => this._pin(sel.key));
    q("#only")?.addEventListener("click", () => { this._only = !this._only; store.set("lw_only", this._only ? "1" : "0"); this._render(); });
    q("#size")?.addEventListener("click", () => { this._size = (this._size + 1) % 3; store.set("lw_size", String(this._size)); this._render(); });
    q("#copy")?.addEventListener("click", async (ev) => { const r = sel; const txt = `${r.name}: ${r.headline}. ${r.detail}\n` + r.values.map((v) => `${t[v.key]} ${v.value} ${v.unit}`).join(", "); try { await navigator.clipboard.writeText(txt); ev.target.textContent = t.copied + " ✓"; } catch (e) { ev.target.textContent = "✗"; } });
    qa("[data-range]").forEach((b) => b.addEventListener("click", () => { this._range = b.dataset.range; store.set("lw_range", this._range); this._render(); }));
    qa(".link[data-room]").forEach((b) => b.addEventListener("click", () => this._select(b.dataset.room)));
    q("#ventstart")?.addEventListener("click", (ev) => this._ventStart(sel.key, parseInt(ev.currentTarget.dataset.min, 10) || 5));
    q("#ventstop")?.addEventListener("click", () => this._ventStop());
    q("#ventpill")?.addEventListener("click", (ev) => this._select(ev.currentTarget.dataset.room));
    q("#rot")?.addEventListener("click", () => this._rotToggle());
    q("#more")?.addEventListener("click", () => this._toggleMenu());
    q("#menu")?.addEventListener("click", () => { this._menu = false; }, true);
    q("#cb")?.addEventListener("click", () => { this._cb = !this._cb; store.set("lw_cb", this._cb ? "1" : "0"); this._render(); });
    q("#face")?.addEventListener("click", () => { this._emoji = !this._emoji; store.set("lw_face", this._emoji ? "emoji" : "mascot"); this._render(); });
    qa("img.mascot").forEach((im) => im.addEventListener("error", () => { const s = document.createElement("span"); s.className = "mascot emo"; s.setAttribute("aria-hidden", "true"); s.textContent = im.dataset.em || "❔"; im.replaceWith(s); }, { once: true }));
    q("#alerts")?.addEventListener("click", () => this._toggleAlerts());
    q("#kioskoff")?.addEventListener("click", () => this._setKiosk(false));
    q("#kiosk")?.addEventListener("click", () => { this._toggleMenu(false); this._setKiosk(!this._kiosk); });
    q("#lang")?.addEventListener("click", () => this._cycleLang());
    q("#reset")?.addEventListener("click", () => { this._resetView(); this._render(); });
    q("#print")?.addEventListener("click", () => { this._toggleMenu(false); try { window.print(); } catch (e) { /* ignore */ } });
    q("#refresh")?.addEventListener("click", () => { try { this._hass.callService("luftwaechter", "refresh", {}); } catch (e) { /* ignore */ } });
    q("#dens")?.addEventListener("click", () => { this._list = !this._list; store.set("lw_list", this._list ? "1" : "0"); this._render(); });
    q("#snd")?.addEventListener("click", () => { this._snd = !this._snd; store.set("lw_snd", this._snd ? "1" : "0"); if (this._snd) this._beep(); this._render(); });
    q("#link")?.addEventListener("click", async (ev) => { const b = ev.currentTarget; try { await navigator.clipboard.writeText(location.origin + location.pathname + "#room=" + encodeURIComponent(sel.key)); b.textContent = t.copied + " ✓"; } catch (er) { b.textContent = "✗"; } });
    const filt = () => { const v = this._q.trim().toLowerCase(); let n = 0; qa(".tile").forEach((b) => { const hide = !!v && !b.dataset.name.includes(v); b.hidden = hide; if (!hide) n++; }); const nm = q("#nomatch"); if (nm) nm.hidden = n > 0 || !v; };
    q("#q")?.addEventListener("input", (ev) => { this._q = ev.target.value; filt(); }); filt();
    q("#csv")?.addEventListener("click", () => {
      const m = this._chartMeta; if (!m || !sel || m.room !== sel.key) return;
      const rows = ["time,value"].concat(m.d.map((v, i) => `${new Date(m.end - (m.d.length - 1 - i) * m.step * 1000).toISOString()},${v == null ? "" : v}`));
      const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" })); a.download = `luftwaechter-${sel.key}-${m.key}-${this._range}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
    q("#fs")?.addEventListener("click", () => { try { document.fullscreenElement ? document.exitFullscreen() : this.requestFullscreen(); } catch (e) { /* ignore */ } });
    q("#copyall")?.addEventListener("click", async (ev) => { const b = ev.currentTarget; try { await navigator.clipboard.writeText(this._houseText(rooms, a, t)); b.textContent = "✓"; } catch (er) { b.textContent = "✗"; } });
    qa(".how").forEach((d) => d.addEventListener("toggle", () => { this._how = this._how || new Set(); this._how[d.open ? "add" : "delete"](Number(d.dataset.how)); }));
    qa("[data-go]").forEach((b) => b.addEventListener("click", () => this._go(b.dataset.go)));
    const dl = q(".dlg"); if (dl) { dl.scrollTop = this._hTop || 0; dl.addEventListener("scroll", () => { this._hTop = dl.scrollTop; }); if (hf) { const l = [...dl.querySelectorAll("button, a, summary")]; if (l[hf - 1]) l[hf - 1].focus({ preventScroll: true }); } } else this._hTop = 0;
    q("#hclose")?.addEventListener("click", () => { this._closeHelp(); });
    q("#ovl")?.addEventListener("click", (ev) => { if (ev.target.id === "ovl") { this._closeHelp(); } });
    q("#askai")?.addEventListener("click", () => this._askAi(sel.key));
    qa("[data-more]").forEach((b) => b.addEventListener("click", () => this._more(b.dataset.more)));
    q("#upnow")?.addEventListener("click", () => this._updNow());
    q("#uprestart")?.addEventListener("click", () => this._updRestart());
    q("#win")?.addEventListener("click", () => { this._toggleMenu(false); window.open(location.pathname + "?window", "luftwaechter", "popup,width=1200,height=860"); });
    qa(".chip[data-chart]").forEach((b) => b.addEventListener("click", () => { this._chartKey = b.dataset.chart; this._render(); }));
    qa(".dev[data-dom]").forEach((b) => b.addEventListener("click", () => this._toggle(b.dataset.ent, b.dataset.dom)));
    qa("[data-cov]").forEach((b) => b.addEventListener("click", () => this._call("cover", b.dataset.cov, b.dataset.ent)));
    const svg = q(".chartwrap svg");
    if (svg && this._chartMeta) {
      const m = this._chartMeta, cur = q("#cur"), ro = q("#readout");
      const mv = (ev) => {
        const r = svg.getBoundingClientRect(); const f = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width));
        const i = Math.round(f * (m.d.length - 1)); const v = m.d[i];
        cur.setAttribute("x1", f * 600); cur.setAttribute("x2", f * 600); cur.setAttribute("visibility", "visible");
        const hb = ((m.d.length - 1 - i) * m.step) / 3600;
        const when = hb >= 48 ? `${(hb / 24).toFixed(1)} ${m.t.dayU}` : `${hb.toFixed(1)} ${m.t.hourU}`;
        if (v != null) ro.textContent = `${v.toFixed(m.key === "temperature" ? 1 : 0)} ${m.unit} · -${when}`;
      };
      svg.addEventListener("pointermove", mv);
      svg.addEventListener("pointerleave", () => { cur.setAttribute("visibility", "hidden"); ro.textContent = `${m.t.min} ${m.mn.toFixed(m.key === "temperature" ? 1 : 0)} · ${m.t.max} ${m.mx.toFixed(m.key === "temperature" ? 1 : 0)} ${m.unit}`; });
    }
    if (sel && this._pendingHist) { const r = this._pendingHist; this._pendingHist = null; this._loadHist(r, this._chartKey); }
  }
}
if (!customElements.get("luftwaechter-panel")) customElements.define("luftwaechter-panel", LuftwaechterPanel);
export { LuftwaechterPanel, FAM, esc, KEYS };
