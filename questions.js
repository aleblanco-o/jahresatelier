(() => {
  "use strict";
  const projects = ["Twelve Lives", "Somewhere We Could Stay", "The Art of Living"];
  const experiments = [
    "Eine Woche ohne Smartphone leben",
    "Fremde zum Abendessen einladen",
    "Einen Monat lang täglich etwas Kreatives veröffentlichen",
    "Ohne festes Tagesziel mit dem Rad losfahren",
    "Eine Woche in einer alternativen Gemeinschaft leben",
    "Einen Tag lang die andere Person planen lassen, mit gemeinsam vereinbarten Grenzen",
    "Einen Pop-up-Kaffeestand organisieren",
    "Einen Monat lang den Tagesrhythmus ändern"
  ];
  const publicity = ["Nur wir zwei", "Freunde und Familie", "Social Media", "Künstlerische Veröffentlichung", "Berufliche Perspektive"];
  const budgets = ["Unter 100 €", "100–250 €", "250–500 €", "500–1.000 €", "Flexibel"];
  const titles = ["Projektideen", "Experimente", "Publikum", "Budget", "Herzenswunsch"];
  window.questionInfo = {projects, experiments, publicity, budgets, titles};
  window.questionStep = 0;

  const prompts = [
    ["Welche Idee begeistert dich?", "1 bedeutet „kaum“, 10 heißt „Am liebsten sofort!“"],
    ["Was würdest du ausprobieren?", "Wähle für jedes Experiment, worauf du Lust hast."],
    ["Mit wem möchtest du euer Projekt teilen?", "Du kannst mehrere Möglichkeiten kombinieren. „Nur wir zwei“ schließt die anderen aus."],
    ["Welches Monatsbudget passt für dich?", "Rechne für euch beide zusammen, zusätzlich zu euren normalen Ausgaben."],
    ["Was wolltet ihr schon immer zusammen machen?", "Welche kleine Version davon könntet ihr an einem freien Nachmittag ausprobieren?"]
  ];
  const details = [
    "Unsere Erlebnisse bleiben privat.",
    "Wir zeigen ausgewählten Menschen, was wir machen.",
    "Wir teilen den Prozess öffentlich, etwa auf Instagram oder YouTube.",
    "Wir zeigen das fertige Werk als Buch, Film oder Ausstellung.",
    "Ich kann mir vorstellen, daraus langfristig einen Beruf zu machen."
  ];
  const reactions = [["yes","Gern"], ["maybe","Vielleicht"], ["no","Nein"]];
  const line = {
    check:'M5 12l4.5 4.5L19 7',
    next:'M5 12h14m-6-6 6 6-6 6',
    back:'M19 12H5m6-6-6 6 6 6',
    ideas:'M12 3c-1.1 6-3 8-9 9 6 1 7.9 3 9 9 1-6 3-8 9-9-6-1-8-3-9-9ZM19 2v5m-2.5-2.5h5',
    test:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8',
    audience:'M15 20v-1a6 6 0 0 0-12 0v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm7-7a4 4 0 0 1 0 7m2 3q4 1 4 6',
    money:'M19 6a9 9 0 1 0 0 12M3 10h11M3 14h10',
    wish:'M12 21 3.5 12C-1 6 6 0 12 6c6-6 13 0 8.5 6Z'
  };
  const navIcons = ["ideas", "test", "audience", "money", "wish"];
  const icon = (name, size=18) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${line[name]}"/></svg>`;

  const css = `
  .qz{--ink:#153d37;--fern:#106956;--muted:#4e6d65;--hair:rgba(38,92,77,.14);display:grid;grid-template-columns:clamp(220px,23%,278px) minmax(0,1fr);align-items:start;gap:clamp(16px,2.2vw,28px);color:var(--ink);text-align:left;margin:0 auto;width:100%;isolation:isolate}
  .qz *{box-sizing:border-box}
  .qz button,.qz textarea{font:inherit;color:inherit;letter-spacing:inherit;line-height:1.35}
  .qz button{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;background:none;box-shadow:none;padding:0;border:1px solid transparent;transition:background .15s,box-shadow .15s,border-color .15s}
  .qz button:focus-visible,.qz textarea:focus-visible{outline:3px solid #289e93;outline-offset:3px;z-index:1}
  .qz svg{flex-shrink:0;display:block}
  .qz-rail,.qz-body{background:rgba(254,255,253,.82);border-radius:26px;box-shadow:0 12px 35px rgba(43,83,74,.065),0 2px 6px rgba(43,83,74,.04);border:1px solid rgba(255,255,255,.92);backdrop-filter:blur(16px);min-width:0}
  .qz-rail{padding:24px 12px 14px;background:rgba(252,255,253,.65)}
  .qz-railhead{padding:0 10px 20px}
  .qz-railhead strong{display:block;font-size:19px;letter-spacing:-.03em;font-weight:650}
  .qz-done{display:block;font-size:13px;margin:6px 0 11px;color:var(--muted)}
  .qz-track{height:6px;background:#dceae4;border-radius:20px;overflow:hidden}
  .qz-track span{display:block;background:linear-gradient(90deg,#2c8a77,#66b59c);height:100%;border-radius:inherit;transition:width .25s}
  .qz-menu{display:grid;gap:4px}
  .qz-menu button{position:relative;font-size:14px;min-height:48px;justify-content:flex-start;padding:8px 11px;border-radius:14px;gap:10px;font-weight:540}
  .qz-menu button[aria-current=step]{background:#d6eee4;color:#0c5948;font-weight:650}
  .qz-tick{margin-left:auto;border:1.5px solid #b1c9bf;border-radius:100%;width:17px;height:17px;display:grid;place-items:center}
  .qz-tick svg{visibility:hidden}
  .qz-menu button[data-done=true] .qz-tick{background:var(--fern);border-color:transparent;color:white}
  .qz-menu button[data-done=true] .qz-tick svg{visibility:visible}
  .qz-body{padding:clamp(22px,3vw,40px);background:rgba(255,255,254,.89)}
  .qz-key{font-size:12px;letter-spacing:.11em;text-transform:uppercase;font-weight:670;color:var(--fern);display:flex;gap:8px;align-items:center}
  .qz h2{color:inherit;margin:10px 0 8px;font:inherit;line-height:1.16;font-size:clamp(25px,2.55vw,34px);letter-spacing:-.035em;font-weight:650;text-wrap:balance;outline:none}
  .qz p{font-size:15px;line-height:1.5;color:var(--muted);max-width:70ch;margin:0}
  .qz-fields{margin:24px 0}
  .qz-foot{border-top:1px solid var(--hair);padding-top:20px;display:flex;gap:12px;align-items:center;flex-wrap:wrap}
  .qz .qz-back,.qz .qz-action,.qz .qz-alt{font-size:14px;font-weight:600;min-height:44px;border-radius:24px}
  .qz .qz-back{color:var(--muted);margin-right:auto;gap:6px}
  .qz .qz-alt{font-size:13px;font-weight:530;color:var(--fern)}
  .qz .qz-action{padding:11px 20px;background:linear-gradient(180deg,#21826c,#0f6757);border-color:#17735f;color:#fff;box-shadow:inset 0 1px 0 #ffffff35,0 4px 10px #0e655621}
  .qz-rating{display:grid;grid-template-columns:clamp(96px,16%,144px) minmax(0,1fr);align-items:center;gap:10px 20px;padding:17px 0;border-top:1px solid var(--hair)}
  .qz-rating:last-child{padding-bottom:0}
  .qz-rating .art{display:block;width:100%;height:88px;border-radius:15px;grid-row:span 2;object-fit:cover}
  .qz-label{font-size:17px;font-weight:620;letter-spacing:-.02em;align-self:end}
  .qz-numbers{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:5px;align-self:start}
  .qz-numbers button,.qz-votes button{border:1px solid var(--hair);border-radius:11px;min-height:42px;font-size:14px;font-variant-numeric:tabular-nums;background:#f5f9f7;font-weight:550}
  .qz-ex{display:grid;grid-template-columns:minmax(0,1fr) 239px;align-items:center;gap:16px;padding:10px 0;border-top:1px solid var(--hair);font-size:14px;font-weight:510;line-height:1.4}
  .qz-ex:last-child{padding-bottom:0}
  .qz-votes{display:grid;grid-template-columns:1fr 1.4fr 1fr;gap:4px}
  .qz-votes button{min-height:36px;font-size:13px}
  .qz-numbers button[aria-pressed=true],.qz-votes button[aria-pressed=true]{background:var(--fern);border-color:var(--fern);color:white;box-shadow:inset 0 1px 1px #ffffff38,0 3px 7px #09554720}
  .qz-votes button[data-value=maybe][aria-pressed=true]{background:#fae3b6;color:#714607;border-color:#dfa749}
  .qz-votes button[data-value=no][aria-pressed=true]{background:#f9deda;color:#893729;border-color:#d29388}
  .qz-choice{display:grid;gap:8px}
  .qz-choice button{text-align:left;justify-content:flex-start;gap:16px;border-radius:16px;min-height:58px;padding:13px 15px;border-color:var(--hair);background:rgba(255,255,255,.66);font-size:15px;font-weight:580}
  .qz-choice button small{display:block;color:var(--muted);font-size:13px;margin-top:3px;font-weight:400}
  .qz-choice button[aria-pressed=true]{background:#e5f6ee;border-color:#55a28e;color:#145e50}
  .qz-mark{width:22px;height:22px;display:grid;place-items:center;flex-shrink:0;background:#fff;border:1.5px solid #9db8af;color:transparent;border-radius:7px}
  .qz-mark.round{border-radius:50%}
  .qz-choice button[aria-pressed=true] .qz-mark{background:var(--fern);border-color:transparent;color:#fff}
  .qz textarea{background:#f8fbf9;border:1px solid #bdd5ca;border-radius:16px;font-size:17px;line-height:1.65;padding:20px;width:100%;min-height:220px;resize:vertical;display:block}
  .qz textarea::placeholder{color:#607a71}
  .qz-hint{margin:16px 0 0;display:flex;gap:10px;color:var(--muted);font-size:14px;line-height:1.55}
  @media(hover:hover){
    .qz-menu button:not([aria-current]):hover,.qz-fields button[aria-pressed=false]:hover{border-color:#82ad9e;background:#edf8f3}
    .qz .qz-action:hover{background:#085946}
    .qz .qz-back:hover,.qz .qz-alt:hover{color:#114d45;text-decoration:underline}
  }
  @media(max-width:900px){
    .qz{grid-template-columns:minmax(0,1fr);gap:14px}
    .qz-rail{padding:14px}
    .qz-railhead{display:flex;gap:10px;justify-content:space-between;align-items:center;padding:1px 6px 12px}
    .qz-railhead strong{font-size:16px}
    .qz-done{margin:0;font-size:12px}
    .qz-track{display:none}
    .qz-menu{grid-template-columns:repeat(5,minmax(0,1fr))}
    .qz-menu button{justify-content:center;flex-direction:column;gap:4px;font-size:13px}
    .qz-tick{display:none}
    .qz-menu button[data-done=true] .qz-tick{display:grid;position:absolute;top:3px;right:4px}
  }
  @media(max-width:650px){
    .qz-body,.qz-rail{border-radius:21px}
    .qz-rail{padding:11px 8px 8px}
    .qz-menu button{padding:6px;min-height:42px}
    .qz-menu button>svg{width:20px;height:20px}
    .qz-stepname{display:none}
    .qz-body{padding:20px 15px}
    .qz-rating{grid-template-columns:60px minmax(0,1fr);gap:12px}
    .qz-label{align-self:center;font-size:16px}
    .qz-rating .art{height:43px;grid-row:span 1;border-radius:9px}
    .qz-numbers{grid-column:span 2;gap:3px}
    .qz-numbers button{border-radius:8px;font-size:13px}
    .qz-foot{gap:10px}
    .qz .qz-alt{order:3;min-height:32px;width:100%}
    .qz .qz-action{padding:10px 14px}
    .qz-fields{margin:18px 0}
    .qz-ex{grid-template-columns:1fr;gap:9px;padding:14px 0}
    .qz-votes button{min-height:40px}
    .qz-choice button{padding:12px;gap:12px}
    .qz textarea{padding:13px}
  }
  @media(max-width:365px){.qz-numbers{grid-template-columns:repeat(5,1fr)}.qz-menu button[data-done=true] .qz-tick{right:0;top:0}}
  @media(prefers-reduced-motion:reduce){.qz *{transition:none!important}}
  `;

  function completed(person) {
    return [
      projects.every((_,i) => person.ratings[i] > 0),
      experiments.every((_,i) => !!person.experiments[i]),
      !!person.publicity.length,
      !!person.budget,
      !!person.dream.trim()
    ];
  }
  function content(step) {
    switch(step) {
      case 0:
        return projects.map((label,i)=>`<div class="qz-rating">
          ${art([0,5,31][i])}
          <span class="qz-label">${label}</span>
          <div class="qz-numbers" role="group" aria-label="${label}">
            ${Array.from({length:10},(_,k)=>`<button type="button" data-choice="ratings" data-index="${i}" data-value="${k+1}" aria-label="${label}, ${k+1} von 10">${k+1}</button>`).join("")}
          </div>
        </div>`).join("");
      case 1:
        return experiments.map((label,i)=>`<div class="qz-ex">
          <span>${label}</span>
          <div class="qz-votes" role="group" aria-label="${label}">${reactions.map(([key,text])=>`<button type="button" data-choice="experiments" data-index="${i}" data-value="${key}">${text}</button>`).join("")}</div>
        </div>`).join("");
      case 2:
      case 3: {
        const multi = step === 2;
        return `<div class="qz-choice">${(multi ? publicity : budgets).map((text,i)=>`<button type="button" data-choice="${multi ? "publicity" : "budget"}" data-index="${i}">
          <span class="qz-mark ${multi?"":"round"}">${icon("check",16)}</span>
          <span>${text}${multi ? `<small>${details[i]}</small>` : ""}</span>
        </button>`).join("")}</div>`;
      }
      case 4:
        return `<textarea aria-label="Dein Herzenswunsch" rows="6" placeholder="Ich würde so gern einmal mit dir …"></textarea>
          <div class="qz-hint">${icon("ideas")}<span>Stell dir den ersten Morgen vor. Wo wacht ihr auf? Was macht ihr als Erstes?</span></div>`;
    }
  }

  window.showQuestions = function showQuestions(root) {
    if (!document.getElementById("qz-style")) {
      const style = document.createElement("style");
      style.id = "qz-style";
      style.textContent = css;
      document.head.append(style);
    }
    const {app} = window;
    const person = app.data.person === "P2" ? "P2" : "P1";
    const other = person === "P2" ? "P1" : "P2";
    const current = app.data[person];
    const step = Math.min(4, Math.max(0, Math.floor(window.questionStep)||0));
    const [title, intro] = prompts[step];

    root.innerHTML = `<div class="qz">
      <div class="qz-rail">
        <div class="qz-railhead">
          <strong>${label(person)} · Antworten</strong>
          <span class="qz-done" aria-live="polite"></span>
          <div class="qz-track" aria-hidden="true"><span></span></div>
        </div>
        <div class="qz-menu" role="navigation" aria-label="Fragen">
          ${titles.map((label,i)=>`<button type="button" data-step="${i}" ${i===step?'aria-current="step"':""} title="${label}">
            ${icon(navIcons[i])}<span class="qz-stepname">${label}</span><span class="qz-tick">${icon("check",13)}</span>
          </button>`).join("")}
        </div>
      </div>
      <section class="qz-body" aria-labelledby="qz-title">
        <div class="qz-key">${icon(navIcons[step])} Frage ${step + 1} von 5 · ${titles[step]}</div>
        <h2 tabindex="-1" id="qz-title">${title}</h2>
        <p>${intro}</p>
        <div class="qz-fields">${content(step)}</div>
        <div class="qz-foot">
          <button type="button" class="qz-back" data-action="back">${icon("back")}${step?"Zurück":"Zu den Ideen"}</button>
          <button type="button" class="qz-alt" data-action="skip"></button>
          <button type="button" class="qz-action" data-action="next"></button>
        </div>
      </section>
    </div>`;
    const shell = root.querySelector(".qz");
    const alt = shell.querySelector(".qz-alt");
    const next = shell.querySelector(".qz-action");
    const missingOther = completed(app.data[other]).indexOf(false);
    function refresh() {
      const flags = completed(current);
      const n = flags.filter(Boolean).length;
      const progress = `${n} von 5 beantwortet`;
      const status = shell.querySelector(".qz-done");
      if (progress !== status.textContent) status.textContent = progress;
      shell.querySelector(".qz-track span").style.width = n*20 + "%";
      shell.querySelectorAll("[data-step]").forEach((el,i) => {
        el.dataset.done = flags[i];
        el.setAttribute("aria-label", `Frage ${1+i}, ${titles[i]}, ${flags[i]?"beantwortet":"offen"}`);
      });
      shell.querySelectorAll("[data-choice]").forEach(el => {
        const {choice,index,value} = el.dataset;
        const chosen = choice === "publicity" ? current.publicity.includes(publicity[index])
          : choice === "budget" ? current.budget === budgets[index]
          : current[choice][index] === (choice === "ratings" ? Number(value) : value);
        el.setAttribute("aria-pressed", chosen);
      });
      const buttonText = step < 4 ? (flags[step] ? "Weiter" : "Später beantworten")
        : n < 5 ? "Offene Fragen" : missingOther >= 0 && !Pair.enabled ? "Weiter mit " + label(other) : "Zum Vergleich";
      alt.style.display = step === 4 && buttonText !== "Zum Vergleich" ? "inline-flex" : "none";
      alt.textContent = "Zum Vergleich";
      next.innerHTML = buttonText + icon("next");
    }
    function update() {
      app.save();
      refresh();
    }
    function move(index) {
      window.questionStep = index;
      showQuestions(root);
      root.querySelector("#qz-title").focus({preventScroll:true});
      const top = root.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * .4) window.scrollTo(0,0);
    }
    const input = shell.querySelector("textarea");
    if (input) {
      input.value = current.dream;
      input.addEventListener("input", () => {
        current.dream = input.value;
        update();
      });
    }
    shell.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button) return;
      const {choice,index,value,action,step:jump} = button.dataset;
      if (jump !== undefined) return move(Number(jump));
      if (action === "back") return step ? move(step-1) : app.go('home');
      if (action === "skip") return app.go("results");
      if (action === "next") {
        if (step < 4) return move(step+1);
        const firstMissing = completed(current).indexOf(false);
        if (firstMissing >= 0) return move(firstMissing);
        if (missingOther < 0 || Pair.enabled) return app.go("results");
        app.data.person = other;
        window.questionStep = missingOther;
        app.save();
        return app.go("questions");
      }
      const selected = button.getAttribute("aria-pressed") === "true";
      switch(choice) {
        case "ratings": current.ratings[index] = selected ? null : Number(value); break;
        case "experiments": current.experiments[index] = selected ? null : value; break;
        case "publicity": {
          const label = publicity[index];
          if (selected) current.publicity = current.publicity.filter(item => item !== label);
          else if (label === publicity[0]) current.publicity = [label];
          else current.publicity = [...current.publicity.filter(item => item !== publicity[0]), label];
          break;
        }
        case "budget": current.budget = selected ? "" : budgets[index]; break;
        default: return;
      }
      update();
    });
    refresh();
  };
})();
