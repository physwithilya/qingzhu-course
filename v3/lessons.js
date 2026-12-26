globalThis.QZCreate = ({ U, Je, Ou, Uu, Ll, QzExactNativeAudio, playingAudio, P2, Xd, Zd, Sg, Qd, Wi, Ao, U2, en }) => {
  const themes = globalThis.QZThemes;
  const qzTheme = (t) => themes[t.number], qzNum = (t) => String(t.number).padStart(2, "0");
  const qzScope = globalThis.__QZ_COURSE__, qzSingle = qzScope.length === 1;
  const qzTopic = (route = location.hash.slice(1)) => qzScope.find((t) => t.id === route.split("/")[1]) || qzScope[0];
  const qzForms = (n, a, b, c) => n % 100 >= 11 && n % 100 <= 14 ? c : n % 10 === 1 ? a : [2, 3, 4].includes(n % 10) ? b : c;
  const qzLink = (key, t = qzTopic()) => key === "progress" ? "#progress" : "#topic/" + t.id + "/" + key;
  function QZTitle({ topic }) {
    const lines = qzTheme(topic)[0].split("|");
    const host = U.useRef(null);
    U.useLayoutEffect(() => {
      const box = host.current;
      let live = true;
      const resize = () => {
        if (!live) return;
        const width = box.clientWidth;
        if (!width) return;
        const items = [...box.children];
        items.forEach((el) => el.style.removeProperty("--fit"));
        const sizes = items.map((el) => el.offsetWidth);
        if (innerWidth <= 760 && items.length === 3) sizes[0] = sizes[1] = sizes[0] + sizes[1] + width * 0.045;
        items.forEach((el, i) => el.style.setProperty("--fit", Math.min(1, (width - 3) / sizes[i])));
      };
      resize();
      document.fonts.ready.then(resize);
      const ro = new ResizeObserver(resize);
      ro.observe(box);
      return () => {
        live = false;
        ro.disconnect();
      };
    }, [topic.id]);
    return /* @__PURE__ */ U.createElement("h1", { "aria-label": topic.title, ref: host, "data-lines": lines.length }, lines.map((line, i) => i === 1 ? /* @__PURE__ */ U.createElement("em", { key: i }, line) : /* @__PURE__ */ U.createElement("span", { key: i }, line)), lines.length === 1 && /* @__PURE__ */ U.createElement("em", { className: "qz-chapter-zh", lang: "zh" }, /* @__PURE__ */ U.createElement(QZGlyph, { text: topic.title_zh })));
  }
  function QZFooter({ failed, route }) {
    const topic = qzTopic(route);
    const lesson = qzSingle || route.startsWith("topic/");
    const next = qzScope[topic.number];
    return /* @__PURE__ */ U.createElement("footer", { className: "qz-colophon" }, /* @__PURE__ */ U.createElement("div", { className: "qz-closing" }, /* @__PURE__ */ U.createElement("div", { className: "qz-signature" }, /* @__PURE__ */ U.createElement("a", { href: qzSingle ? qzLink("material", topic) : "#topics", "aria-label": qzSingle ? "К началу урока" : "Все темы", lang: "zh", onClick: () => window.scrollTo({ top: 0 }) }, "青竹"), /* @__PURE__ */ U.createElement("div", null, /* @__PURE__ */ U.createElement("small", null, "Преподаватель китайского языка"), /* @__PURE__ */ U.createElement("strong", null, "Романова Дарья Романовна"))), /* @__PURE__ */ U.createElement("div", { className: "qz-last-links" }, lesson && !qzSingle && /* @__PURE__ */ U.createElement("a", { href: next ? qzLink("material", next) : "#topics" }, next ? "Урок " + qzNum(next) : "Все темы", " ", /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow", size: 18 })), /* @__PURE__ */ U.createElement("a", { href: "#progress" }, /* @__PURE__ */ U.createElement(QZIcon, { name: "folder", size: 19 }), "Мои работы"), /* @__PURE__ */ U.createElement("button", { type: "button", "aria-label": "Наверх", title: "Наверх", onClick: () => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "up", size: 20 })))), /* @__PURE__ */ U.createElement("div", { className: "qz-imprint" }, /* @__PURE__ */ U.createElement("span", null, /* @__PURE__ */ U.createElement(QZIcon, { name: failed ? "note" : "save", size: 17 }), failed ? "Сохранение недоступно. Скачай ответы перед выходом." : document.documentElement.hasAttribute("data-preview") ? "Ответы в пробной версии сохраняются в этом браузере отдельно от курса." : "Ответы сохраняются в этом браузере."), /* @__PURE__ */ U.createElement("span", { className: "qz-printmark" }, lesson ? "Урок " + qzNum(topic) : "青竹", /* @__PURE__ */ U.createElement("i", null), lesson ? /* @__PURE__ */ U.createElement("span", { lang: "zh" }, topic.title_zh) : "Китайский язык")));
  }
  function QZQuizMap({ tasks, answers, index, go, homework }) {
    const done = (w) => Boolean(String(answers[w.id] ?? "").trim());
    const count = tasks.filter(done).length;
    return /* @__PURE__ */ U.createElement("aside", { className: "quiz-aside qz-map" }, /* @__PURE__ */ U.createElement("section", null, /* @__PURE__ */ U.createElement("div", { className: "qz-map-meta" }, /* @__PURE__ */ U.createElement("h3", null, "Задания"), /* @__PURE__ */ U.createElement("span", { "aria-live": "polite" }, count, " из ", tasks.length)), /* @__PURE__ */ U.createElement("div", { className: "qz-map-grid" }, tasks.map((task, i) => /* @__PURE__ */ U.createElement("button", { key: task.id, type: "button", "aria-label": "Задание " + (i + 1) + (done(task) ? ", есть ответ" : ""), "aria-current": index === i ? "step" : void 0, "data-filled": done(task), onClick: () => go(i) }, i + 1))), /* @__PURE__ */ U.createElement("p", null, count === tasks.length ? homework ? "Добавь творческий ответ и проверь работу." : "Можно проверить работу." : count ? "Зелёным отмечены задания с ответом." : "Выбери номер, чтобы перейти к заданию."), homework && /* @__PURE__ */ U.createElement("button", { className: "qz-creative-link", type: "button", onClick: () => document.getElementById("creative-answer")?.focus() }, "Творческое задание ", /* @__PURE__ */ U.createElement(QZIcon, { name: "down", size: 16 }))), /* @__PURE__ */ U.createElement("div", { className: "qz-map-note" }, /* @__PURE__ */ U.createElement(QZIcon, { name: "note" }), /* @__PURE__ */ U.createElement("p", null, homework ? "После проверки скачай отчёт и отправь его преподавателю." : "Ответ можно изменить до проверки. После неё появятся пояснения."), /* @__PURE__ */ U.createElement("a", { href: "#progress" }, "Мои работы ", /* @__PURE__ */ U.createElement(QZIcon, { name: "out", size: 15 }))));
  }
  function QZPrompt({ task, current, total }) {
    U.useLayoutEffect(() => {
      const active = document.querySelector(".quiz-progress button.current");
      if (!active || !active.offsetWidth) return;
      const bar = active.parentElement;
      const shift = active.getBoundingClientRect().left - bar.getBoundingClientRect().left + (active.offsetWidth - bar.clientWidth) / 2;
      bar.scrollBy({ left: shift, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    }, [current]);
    return /* @__PURE__ */ U.createElement("div", { className: "quiz-kicker" }, /* @__PURE__ */ U.createElement("span", null, task.type === "choice" ? "Выбери ответ" : task.type === "order" ? "Собери фразу" : "Впиши ответ"), /* @__PURE__ */ U.createElement("span", null, "Задание ", current + 1, " из ", total));
  }
  function qzJump(i, go) {
    go(i);
    const el = document.querySelector(".quiz-main");
    if (el && el.getBoundingClientRect().top < parseInt(getComputedStyle(document.documentElement).getPropertyValue("--bar") || "74") + 4) qzScroll("qz-task");
  }
  function QZIcon({ name, size = 21 }) {
    const paths = {
      save: "M5 3h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 7 3 3 5-6m-4 10v4m-5 0h10",
      play: "M7 4.6v14.8L19 12Z",
      pause: "M7 5v14h3V5zM14 5v14h3V5z",
      arrow: "M4 12h16m-6-6 6 6-6 6",
      back: "M20 12H4m6-6-6 6 6 6",
      down: "M12 3v17m-6-6 6 6 6-6",
      up: "M12 21V4m-6 6 6-6 6 6",
      out: "M5 19 19 5M7 5h12v12",
      menu: "M2 9h20M2 15h20",
      close: "M5 5l14 14M5 19 19 5",
      clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2",
      book: "M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15",
      folder: "M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 10h18",
      note: "M6 3h13a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM3 7h4m-4 5h4m-4 5h4m4-10h5m-5 4h4",
      mic: "M9 5a3 3 0 1 1 6 0v6a3 3 0 0 1-6 0zM5 10v1a7 7 0 0 0 14 0v-1m-7 8v4M9 22h6",
      audio: "M3 13v-2a9 9 0 1 1 18 0v2M3 13h4v7H5a2 2 0 0 1-2-2Zm18 0h-4v7h2a2 2 0 0 0 2-2Z",
      ink: "m10 14 9-11q2-2 3 0L12 16M10 14q-4-2-5 3-.5 2-3 3 8 2 10-4z",
      training: "M4 7h16v14H4zM7 3h10m-8 11 2 2 5-5",
      wave: "M2 10v4m4-8v12m4-15v18m4-14v10m4-12v14m4-9v4",
      card: "M6 8h15v13H6zM3 17H2V3h15v1",
      flip: "M2 10a10 10 0 0 1 17-5l2 3m0-6v6h-6M22 14a10 10 0 0 1-17 5l-2-3m0 6v-6h6"
    };
    return /* @__PURE__ */ U.createElement("svg", { width: size, height: size, "aria-hidden": "true", viewBox: "0 0 24 24", fill: name === "play" || name === "pause" ? "currentColor" : "none", stroke: "currentColor", strokeWidth: "1.55", strokeLinecap: "round", strokeLinejoin: "round" }, /* @__PURE__ */ U.createElement("path", { d: paths[name] }));
  }
  function QZGlyph({ text }) {
    const paths = Array.from(text).map((h) => globalThis.QZ2_HANZI?.[h]?.strokes);
    if (paths.some((p) => !p)) return /* @__PURE__ */ U.createElement("span", { lang: "zh" }, text);
    return /* @__PURE__ */ U.createElement("svg", { className: "qz-glyph", role: "img", "aria-label": text, viewBox: "0 0 " + paths.length * 1024 + " 1024", fill: "currentColor" }, paths.map((strokes, i) => /* @__PURE__ */ U.createElement("g", { key: i, transform: "translate(" + 1024 * i + " 900) scale(1 -1)" }, strokes.map((s, j) => /* @__PURE__ */ U.createElement("path", { key: j, d: s })))));
  }
  function qzScroll(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  function QZMark() {
    return /* @__PURE__ */ U.createElement("a", { className: "qz-mark", href: qzSingle ? qzLink("material") : "#topics", onClick: () => window.scrollTo({ top: 0 }), "aria-label": qzSingle ? "К началу урока" : "Все темы курса" }, /* @__PURE__ */ U.createElement("span", { lang: "zh" }, "青竹"), "qīngzhú");
  }
  function QZNavigation({ route, openSettings }) {
    const [open, toggle] = U.useState(false), button = U.useRef(null);
    U.useEffect(() => {
      toggle(false);
    }, [route]);
    const here = route.split("?")[0].split("/").pop();
    const items = [["material", "Урок " + qzNum(qzTopic(route))], ["classwork", "Классная работа"], ["homework", "Домашняя работа"], ["method", "Методичка"]];
    return /* @__PURE__ */ U.createElement("header", { className: "qz-mast " + (open ? "is-open " : "") + (here === "material" ? "is-home" : ""), onKeyDown: (e) => {
      if (e.key === "Escape") {
        toggle(false);
        button.current?.focus();
      }
    }, onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
    } }, /* @__PURE__ */ U.createElement("div", { className: "qz-top" }, /* @__PURE__ */ U.createElement(QZMark, null), /* @__PURE__ */ U.createElement("nav", { "aria-label": "Разделы урока", id: "qz-menu" }, items.map(([key, name]) => /* @__PURE__ */ U.createElement("a", { key, href: qzLink(key), "aria-current": key === here ? "page" : void 0, onClick: () => {
      toggle(false);
      if (key === here) window.scrollTo({ top: 0 });
    } }, name))), /* @__PURE__ */ U.createElement("div", { className: "qz-actions" }, /* @__PURE__ */ U.createElement("a", { href: "#progress", "aria-current": here === "progress" ? "page" : void 0 }, /* @__PURE__ */ U.createElement(QZIcon, { name: "folder", size: 19 }), "Мои работы"), /* @__PURE__ */ U.createElement("button", { type: "button", onClick: openSettings, "aria-label": "Настройки аудио", title: "Настройки аудио" }, /* @__PURE__ */ U.createElement(QZIcon, { name: "audio" })), /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-toggle", "aria-label": "Меню урока", ref: button, "aria-expanded": open, "aria-controls": "qz-menu", onClick: () => toggle((v) => !v) }, /* @__PURE__ */ U.createElement(QZIcon, { name: open ? "close" : "menu" })))));
  }
  function QZRead({ topic }) {
    const [active, setActive] = U.useState(-1), [err, error] = U.useState(false);
    const current = U.useRef(null), words = qzTheme(topic)[1].split(" ").map((h) => topic.vocab.find((w) => w.h === h));
    const cancel = () => {
      const a = current.current;
      if (a) {
        clearTimeout(a.qzTimer);
        a.onpause = a.onended = a.onerror = null;
        Uu(a);
        current.current = null;
      }
    };
    U.useEffect(() => () => cancel(), []);
    function play(start, sequence = false) {
      cancel();
      error(false);
      if (active >= 0 && (sequence || active === start)) {
        setActive(-1);
        return;
      }
      let i = start;
      const a = current.current = new Audio();
      const done = (fail = false) => {
        if (current.current !== a) return;
        cancel();
        setActive(-1);
        error(fail);
      };
      function next() {
        if (current.current !== a) return;
        const source = QzExactNativeAudio(words[i].h);
        if (!source) {
          done(true);
          return;
        }
        a.src = Je(source.assetPath || "/assets/native-audio/" + source.file);
        Ou(a);
        setActive(i);
        a.play().catch(() => done(true));
      }
      a.onpause = () => {
        if (!a.ended) done();
      };
      a.onerror = () => done(true);
      a.onended = () => {
        if (!sequence || ++i === words.length) {
          done();
          return;
        }
        a.qzTimer = setTimeout(() => {
          if (playingAudio() === a) next();
          else done();
        }, 230);
      };
      next();
    }
    return /* @__PURE__ */ U.createElement("div", { className: "qz-say", role: "group", "aria-label": "Слова урока", "data-wide": words.some((w) => w.h.length > 1) }, /* @__PURE__ */ U.createElement("div", { className: "qz-three" }, words.map(({ h, p }, i) => /* @__PURE__ */ U.createElement("button", { type: "button", key: h, "aria-label": "Послушать " + h, "aria-pressed": active === i, onClick: () => play(i) }, /* @__PURE__ */ U.createElement(QZGlyph, { text: h }), /* @__PURE__ */ U.createElement("span", null, p)))), /* @__PURE__ */ U.createElement("button", { className: "qz-all", type: "button", onClick: () => play(0, true), "aria-label": active >= 0 ? "Остановить" : "Послушать все три слова", title: active >= 0 ? "Остановить" : "Послушать все три слова" }, /* @__PURE__ */ U.createElement(QZIcon, { name: active >= 0 ? "pause" : "play", size: 23 })), err && /* @__PURE__ */ U.createElement("small", { role: "alert" }, "Запись не открылась. Попробуй ещё раз."));
  }
  function QZSources({ topic, onRead }) {
    return /* @__PURE__ */ U.createElement("div", { className: "qz-sources" }, ["book", "workbook"].map((k, i) => /* @__PURE__ */ U.createElement("button", { type: "button", key: k, onClick: () => onRead(i ? "wb" : "sb", topic[k].pdf[0], topic.id) }, /* @__PURE__ */ U.createElement(QZIcon, { name: i ? "note" : "book", size: 24 }), /* @__PURE__ */ U.createElement("span", null, i ? "Тетрадь" : "Учебник", /* @__PURE__ */ U.createElement("small", null, "стр. ", topic[k].printed.join("–"))), /* @__PURE__ */ U.createElement(QZIcon, { name: "out", size: 15 }))));
  }
  function QZCover({ topic, onRead }) {
    return /* @__PURE__ */ U.createElement("section", { className: "qz-cover", "aria-label": "Обложка урока" }, /* @__PURE__ */ U.createElement("div", { className: "qz-panorama" }, /* @__PURE__ */ U.createElement("img", { alt: "", src: "./v3/villa.webp", fetchPriority: "high", width: "1706", height: "922" }), /* @__PURE__ */ U.createElement(QZRead, { topic })), /* @__PURE__ */ U.createElement("div", { className: "qz-title" }, /* @__PURE__ */ U.createElement(QZTitle, { topic }), /* @__PURE__ */ U.createElement("p", null, /* @__PURE__ */ U.createElement("span", null, topic.time, " минут"), /* @__PURE__ */ U.createElement("i", { "aria-hidden": "true" }), /* @__PURE__ */ U.createElement("span", null, topic.vocab.length, " ", qzForms(topic.vocab.length, "слово", "слова", "слов"))), /* @__PURE__ */ U.createElement("button", { className: "qz-start", type: "button", onClick: () => qzScroll("words") }, "Начать урок ", /* @__PURE__ */ U.createElement(QZIcon, { name: "down", size: 18 }))), /* @__PURE__ */ U.createElement(QZSources, { topic, onRead }), /* @__PURE__ */ U.createElement("div", { className: "qz-autograph" }, "Дарья Романова"));
  }
  function QZBar({ home, tab, topic, onRead }) {
    const [visible, select] = U.useState("words");
    const anchors = [["words", "card", "Словарь"], ["sounds", "mic", "Произношение"], [topic.phonetics ? "rules" : "grammar", "book", "Теория"]];
    const pages = [["audio", "audio", "Аудирование"], ["writing", "ink", "Письмо"], ["training", "training", "Тренажёры"]];
    U.useEffect(() => {
      if (!home) return;
      const update = () => {
        const ids = anchors.map((a) => a[0]).concat("pairs", "strokes");
        select(ids.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= Math.min(280, window.innerHeight * 0.36)).pop() || "words");
      };
      update();
      window.addEventListener("scroll", update, { passive: true });
      return () => window.removeEventListener("scroll", update);
    }, [home]);
    const [menu, show] = U.useState(false);
    return /* @__PURE__ */ U.createElement("nav", { className: "qz-bar", "aria-label": "Материалы урока", onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) show(false);
    }, onKeyDown: (e) => {
      if (e.key === "Escape") {
        show(false);
        e.currentTarget.querySelector(".qz-more").focus();
      }
    } }, /* @__PURE__ */ U.createElement("div", { className: "qz-rail" }, home ? anchors.map(([id, icon, label]) => /* @__PURE__ */ U.createElement("button", { key: id, type: "button", onClick: () => qzScroll(id), "aria-current": visible === id ? "location" : void 0 }, /* @__PURE__ */ U.createElement(QZIcon, { name: icon }), label)) : /* @__PURE__ */ U.createElement("a", { href: qzLink("material") }, /* @__PURE__ */ U.createElement(QZIcon, { name: "back" }), "К уроку"), pages.map(([k, icon, label]) => /* @__PURE__ */ U.createElement("a", { key: k, href: qzLink(k), "aria-current": tab === k ? "page" : void 0, "data-near": home && (k === "training" && visible === "pairs" || k === "writing" && visible === "strokes") }, /* @__PURE__ */ U.createElement(QZIcon, { name: icon }), label)), /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-more", "aria-label": "Ещё разделы", title: "Все разделы", "aria-expanded": menu, onClick: () => show((v) => !v) }, /* @__PURE__ */ U.createElement(QZIcon, { name: menu ? "close" : "menu" }), /* @__PURE__ */ U.createElement("span", null, "Ещё"))), menu && /* @__PURE__ */ U.createElement("div", { className: "qz-popup", onClick: () => show(false) }, ["material", "classwork", "homework", "method", "progress"].map((key, i) => /* @__PURE__ */ U.createElement("a", { key, href: qzLink(key), onClick: () => window.scrollTo({ top: 0 }) }, ["Обложка урока", "Классная работа", "Домашняя работа", "Методичка", "Мои работы"][i], /* @__PURE__ */ U.createElement(QZIcon, { name: "out", size: 16 }))), pages.map(([key, icon, name]) => /* @__PURE__ */ U.createElement("a", { className: "qz-extra", href: qzLink(key), key, "aria-current": key === tab ? "page" : void 0, onClick: () => window.scrollTo({ top: 0 }) }, name, /* @__PURE__ */ U.createElement(QZIcon, { name: icon, size: 17 }))), /* @__PURE__ */ U.createElement(QZSources, { topic, onRead })));
  }
  function QZCards({ topic, speak }) {
    const host = U.useRef(null), slider = U.useRef(null);
    const [active, choose] = U.useState(0), [reverse, flip] = U.useState(false), [latin, pinyin] = U.useState(true);
    const words = topic.vocab;
    U.useEffect(() => {
      if (!globalThis.Swiper) return;
      const s = new Swiper(host.current, { slidesPerView: 1, spaceBetween: 24, speed: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 380, allowTouchMove: true, grabCursor: true, a11y: { scrollOnFocus: false }, on: { slideChange(w) {
        choose(w.activeIndex);
        flip(false);
      } } });
      slider.current = s;
      return () => {
        s.destroy(true, true);
        slider.current = null;
      };
    }, []);
    function go(i) {
      if (i < 0 || i >= words.length) return;
      if (slider.current) slider.current.slideTo(i);
      choose(i);
      flip(false);
    }
    return /* @__PURE__ */ U.createElement("section", { id: "words", tabIndex: "-1", className: "qz-cards" }, /* @__PURE__ */ U.createElement("div", { className: "qz-lead" }, /* @__PURE__ */ U.createElement("h2", null, "Знакомство ", /* @__PURE__ */ U.createElement("br", null), " ", /* @__PURE__ */ U.createElement("em", null, "со словом")), /* @__PURE__ */ U.createElement("p", null, "Послушай слово и назови перевод. Переверни карточку, чтобы проверить себя."), /* @__PURE__ */ U.createElement("div", { className: "qz-index", role: "group", "aria-label": "Выбор слова" }, words.map((w, i) => /* @__PURE__ */ U.createElement("button", { type: "button", key: w.h, "aria-label": "Карточка " + w.h, "aria-pressed": i === active, onClick: () => go(i) }, /* @__PURE__ */ U.createElement(QZGlyph, { text: w.h })))), /* @__PURE__ */ U.createElement("label", { className: "qz-pinyin" }, /* @__PURE__ */ U.createElement("input", { type: "checkbox", checked: latin, onChange: () => pinyin((v) => !v) }), "Показывать пиньинь")), /* @__PURE__ */ U.createElement("div", { className: "qz-deck", onKeyDown: (e) => {
      if (e.key === "ArrowLeft") go(active - 1);
      if (e.key === "ArrowRight") go(active + 1);
    } }, /* @__PURE__ */ U.createElement("div", { className: "swiper qz-swiper", ref: host }, /* @__PURE__ */ U.createElement("div", { className: "swiper-wrapper" }, words.map(({ h, p, r }, i) => /* @__PURE__ */ U.createElement("div", { key: h, className: "swiper-slide", hidden: !globalThis.Swiper && active !== i, inert: active !== i ? true : void 0, "aria-hidden": i !== active }, /* @__PURE__ */ U.createElement("button", { className: "qz-face", type: "button", "aria-pressed": reverse && active === i, "aria-label": reverse ? r + ". Показать иероглиф " + h : "Показать перевод " + h, onClick: () => flip((v) => !v) }, /* @__PURE__ */ U.createElement("span", { className: "qz-leaf", "aria-hidden": "true" }, /* @__PURE__ */ U.createElement("span", { className: "qz-side" }, /* @__PURE__ */ U.createElement("strong", null, /* @__PURE__ */ U.createElement(QZGlyph, { text: h })), /* @__PURE__ */ U.createElement("span", null, latin ? p : "")), /* @__PURE__ */ U.createElement("span", { className: "qz-side qz-verso" }, /* @__PURE__ */ U.createElement("strong", { "data-long": r.length > 15 }, r), /* @__PURE__ */ U.createElement("span", { lang: "zh" }, h))))))), /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-flip", onClick: () => flip((v) => !v) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "flip", size: 16 }), reverse ? "Иероглиф" : "Перевод"), /* @__PURE__ */ U.createElement(Ll, { key: words[active].h, text: words[active].h, className: "qz-listen" })), /* @__PURE__ */ U.createElement("div", { className: "qz-dial" }, /* @__PURE__ */ U.createElement("button", { type: "button", disabled: active === 0, "aria-label": "Назад", onClick: () => go(active - 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "back" })), /* @__PURE__ */ U.createElement("span", { "aria-live": "polite" }, String(active + 1).padStart(2, "0"), /* @__PURE__ */ U.createElement("span", null, /* @__PURE__ */ U.createElement("i", { style: { width: 100 * (active + 1) / words.length + "%" } })), words.length), /* @__PURE__ */ U.createElement("button", { type: "button", disabled: active === words.length - 1, "aria-label": "Дальше", onClick: () => go(active + 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow" })))), /* @__PURE__ */ U.createElement(P2, { topic, speak }), /* @__PURE__ */ U.createElement(QZContinue, { index: 1 }));
  }
  function QZLesson({ topic: e, tab, ...props }) {
    const names = { classwork: "Классная работа", homework: "Домашняя работа", writing: "Письмо", audio: "Аудирование", method: "Методичка", training: "Тренажёры" };
    const home = !Object.prototype.hasOwnProperty.call(names, tab), onRead = props.onRead;
    return /* @__PURE__ */ U.createElement("div", { "data-lesson": e.number, className: "qz-book " + (home ? "qz-home" : "qz-inside") }, /* @__PURE__ */ U.createElement(QZMotion, { tab }), home ? /* @__PURE__ */ U.createElement(QZCover, { topic: e, onRead }) : /* @__PURE__ */ U.createElement("section", { className: "qz-ribbon" }, /* @__PURE__ */ U.createElement("h1", null, names[tab]), /* @__PURE__ */ U.createElement("p", null, "Урок ", qzNum(e), " ", /* @__PURE__ */ U.createElement("span", null), " ", e.title)), /* @__PURE__ */ U.createElement(QZBar, { tab, topic: e, home, onRead }), /* @__PURE__ */ U.createElement("div", { className: "container lesson-page", key: tab }, home ? /* @__PURE__ */ U.createElement(QZMaterials, { topic: e, ...props }) : tab === "method" ? /* @__PURE__ */ U.createElement(Sg, { topic: e, onRead }) : tab === "audio" ? /* @__PURE__ */ U.createElement(U.Fragment, null, /* @__PURE__ */ U.createElement(Q2Voice, { topic: e }), /* @__PURE__ */ U.createElement(Qd, { topic: e, QuestionComponent: en, ...props })) : tab === "writing" ? /* @__PURE__ */ U.createElement(U.Fragment, null, /* @__PURE__ */ U.createElement(Q2Stroke, { topic: e }), /* @__PURE__ */ U.createElement(Wi, { topic: e, onRead })) : tab === "training" ? /* @__PURE__ */ U.createElement(U.Fragment, null, /* @__PURE__ */ U.createElement(Q2Sort, { topic: e }), /* @__PURE__ */ U.createElement(Ao, { topic: e, QuestionComponent: en, ...props })) : /* @__PURE__ */ U.createElement(U2, { topic: e, mode: tab, ...props, key: e.id + "-" + tab + "-" + (props.session.user?.id || "guest") + "-" + (window.location.hash.split("?")[1] || "") })));
  }
  const QZList = U.createContext(null);
  function qzParts(t) {
    const titles = qzTheme(t)[2].replace("|", " ");
    return [["words", "Словарь"], ["sounds", "Произношение"], ["rules", "Тоны"], ["grammar", titles], ["theory", "Разбор на примерах"], ["pairs", "Найди пару"], ["assemble", qzSortTitle(t)], ["strokes", "Порядок черт"], ["writing-area", "Прописи"]];
  }
  function QZPageTurn() {
    const QZfolios = U.useContext(QZList).visible;
    const [index, set] = U.useState(-1), [show, toggle] = U.useState(false), root = U.useRef(null);
    U.useEffect(() => {
      let frame = 0;
      const ids = QZfolios.map(([id]) => document.getElementById(id));
      const update = () => {
        frame = 0;
        const entries = ids.map((el) => el?.getBoundingClientRect().top ?? Infinity);
        let current = entries.findLastIndex ? entries.findLastIndex((t) => t <= Math.min(280, innerHeight * 0.36)) : entries.filter((t) => t <= innerHeight * 0.36).length - 1;
        set(current);
        const page = document.querySelector(".qz-reading");
        if (page) {
          const v = page.getBoundingClientRect();
          let p = (innerHeight * 0.35 - v.top) / Math.max(1, v.height - innerHeight * 0.65);
          document.querySelector(".qz-bar")?.style.setProperty("--read", Math.max(0, Math.min(1, p)));
        }
      };
      const request = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", request, { passive: true });
      window.addEventListener("resize", request);
      const ro = globalThis.ResizeObserver ? new ResizeObserver(request) : null;
      ids.forEach((node) => {
        if (node) ro?.observe(node);
      });
      return () => {
        window.removeEventListener("scroll", request);
        window.removeEventListener("resize", request);
        ro?.disconnect();
        cancelAnimationFrame(frame);
      };
    }, []);
    const go = (i) => {
      toggle(false);
      if (i < 0) window.scrollTo({ top: 0 });
      else if (i < QZfolios.length) qzScroll(QZfolios[i][0]);
      else qzScroll("qz-finish");
    };
    if (index < 0) return null;
    return /* @__PURE__ */ U.createElement("div", { className: "qz-turner", ref: root, role: "navigation", "aria-label": "Листать урок", onKeyDown: (e) => {
      if (e.key === "Escape") toggle(false);
    }, onBlur: (e) => {
      if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
    } }, /* @__PURE__ */ U.createElement("button", { type: "button", "aria-label": "Предыдущая часть", title: QZfolios[index - 1]?.[1] || "Обложка", onClick: () => go(index - 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "up", size: 17 })), /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-folio", "aria-label": "Оглавление", title: "Оглавление", "aria-expanded": show, onClick: () => toggle((v) => !v) }, /* @__PURE__ */ U.createElement("b", { key: index }, index + 1), /* @__PURE__ */ U.createElement("span", null, QZfolios.length)), /* @__PURE__ */ U.createElement("button", { type: "button", "aria-label": "Следующая часть", title: QZfolios[index + 1]?.[1] || "К заданиям", onClick: () => go(index + 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "down", size: 17 })), show && /* @__PURE__ */ U.createElement("div", { className: "qz-contents" }, QZfolios.map(([id, name], i) => /* @__PURE__ */ U.createElement("button", { type: "button", onClick: () => go(i), key: id, "aria-current": i === index ? "location" : void 0 }, name))));
  }
  function QZContinue({ index }) {
    const { all, visible } = U.useContext(QZList);
    const [id, name] = visible.find((row) => all.indexOf(row) >= index);
    return /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-continue", onClick: () => qzScroll(id) }, name, /* @__PURE__ */ U.createElement(QZIcon, { name: "down", size: 17 }));
  }
  function QZMotion({ tab }) {
    U.useEffect(() => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)");
      const page = document.querySelector(".qz-book");
      if (!page || !Element.prototype.animate) return;
      const active = /* @__PURE__ */ new Set();
      const run = (el, frames, ms, delay = 0) => {
        if (reduce.matches || !el) return;
        const a = el.animate(frames, { duration: ms, delay, easing: "cubic-bezier(.19,.9,.28,1)", fill: "backwards" });
        active.add(a);
        a.onfinish = a.oncancel = () => active.delete(a);
      };
      const press = (e) => {
        const b = e.target.closest("button:not(:disabled),.qz-next a,.button,summary");
        if (!b || !page.contains(b) || b.closest("canvas,.qz-turner") || b.matches(".options button,.quiz-progress button,.qz-map-grid button,.qz-face,.q2-tile,.qz-index button,.qz-three button")) return;
        run(b, [{ scale: "1" }, { scale: ".975", offset: 0.23 }, { scale: "1.008", offset: 0.63 }, { scale: "1" }], 395);
        if (b.matches(".qz-all,.q2-play,.qz-listen,.native-audio-button")) {
          run(b, [{ boxShadow: "0 0 0 1px #71957b94" }, { boxShadow: "0 0 0 17px #71957b00" }], 680);
        }
      };
      page.addEventListener("click", press, true);
      const enter = (entries) => entries.forEach((item) => {
        if (!item.isIntersecting) return;
        const el = item.target;
        observer.unobserve(el);
        if (el.matches(".q2-tool-heading")) {
          run(el, [{ clipPath: "inset(4% 12% 4% 0 round 40px)", opacity: 0.65, translate: "0 18px" }, { clipPath: "inset(0% 0% 0% 0 round 20px)", opacity: 1, translate: "0 0" }], 920);
        } else {
          run(el, [{ translate: "0 15px", opacity: 0.42 }, { translate: "0 0", opacity: 1 }], 470);
        }
      });
      const observer = globalThis.IntersectionObserver ? new IntersectionObserver(enter, { rootMargin: "0px 0px -4% 0px", threshold: 0 }) : null;
      page.querySelectorAll(".qz-lead,.qz-deck,.q2-tool-heading,.q2-wave-panel,.tone-explorer,.qz-lesson-tabs,.qz-rule,.qz-pair-grid,.q2-tiles,.q2-stroke-body,.notebook-boards>*,.qz-next,.recording-card,.timeline>*,.method-two,.practice-panel").forEach((el) => observer?.observe(el));
      return () => {
        observer?.disconnect();
        page.removeEventListener("click", press, true);
        active.forEach((a) => a.cancel());
      };
    }, [tab]);
    return null;
  }
  function QZTheory({ topic, speak, onRead }) {
    const [at, setAt] = U.useState(0), track = U.useRef(null), start = U.useRef(null);
    const [direction, setDirection] = U.useState(1);
    const change = (i) => {
      if (i < 0 || i >= topic.theory.length || i === at) return;
      setDirection(i > at ? 1 : -1);
      setAt(i);
      if (track.current.getBoundingClientRect().top < 65) qzScroll("theory");
    };
    return /* @__PURE__ */ U.createElement("section", { className: "qz-lessons", id: "theory", tabIndex: "-1", ref: track, "data-current": at, "data-direction": direction }, /* @__PURE__ */ U.createElement("div", { className: "qz-theory-head" }, /* @__PURE__ */ U.createElement("h2", null, "Разбор ", /* @__PURE__ */ U.createElement("em", null, "на примерах")), /* @__PURE__ */ U.createElement("div", { className: "qz-lesson-tabs", role: "group", "aria-label": "Выбери правило" }, topic.theory.map((item, i) => /* @__PURE__ */ U.createElement("button", { key: i, type: "button", "aria-pressed": i === at, title: item.title, onClick: () => change(i) }, qzTheme(topic)[4].split("|")[i] || item.title)))), /* @__PURE__ */ U.createElement("div", { className: "qz-bound", onTouchStart: (e) => {
      const t = e.touches[0];
      start.current = e.touches.length === 1 && !e.target.closest("a,button,input,textarea,select,summary") ? [t.clientX, t.clientY] : null;
    }, onTouchEnd: (e) => {
      if (!start.current) return;
      const t = e.changedTouches[0], dx = t.clientX - start.current[0], dy = t.clientY - start.current[1];
      start.current = null;
      if (Math.abs(dx) > 68 && Math.abs(dx) > 2 * Math.abs(dy)) change(at + (dx < 0 ? 1 : -1));
    } }, /* @__PURE__ */ U.createElement(Zd, { topic, QuestionComponent: en, speak, onRead })), /* @__PURE__ */ U.createElement("div", { className: "qz-dial" }, /* @__PURE__ */ U.createElement("button", { type: "button", disabled: !at, "aria-label": "Предыдущее правило", onClick: () => change(at - 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "back" })), /* @__PURE__ */ U.createElement("span", { "aria-live": "polite" }, "0", at + 1, /* @__PURE__ */ U.createElement("span", null, /* @__PURE__ */ U.createElement("i", { style: { width: (at + 1) * 100 / topic.theory.length + "%" } })), "0", topic.theory.length), /* @__PURE__ */ U.createElement("button", { type: "button", disabled: at + 1 === topic.theory.length, "aria-label": "Следующее правило", onClick: () => change(at + 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow" }))), /* @__PURE__ */ U.createElement(QZContinue, { index: 5 }));
  }
  function QZExample({ text }) {
    return /^[\p{Script=Han}]+$/u.test(text) ? /* @__PURE__ */ U.createElement(QZGlyph, { text }) : /* @__PURE__ */ U.createElement("span", null, text);
  }
  const qzSortTitle = (t) => t.number === 1 ? "Расставь числа" : t.number === 2 ? "Собери число" : "Собери фразу";
  function Q2Sort({ topic }) {
    const tasks = qzTheme(topic).slice(5);
    const [idx, setIdx] = U.useState(0), [selected, select] = U.useState(null), [feedback, set] = U.useState("");
    const [label, value] = tasks[idx], answer = value.split(" ");
    const [order, reorder] = U.useState(() => [...answer.slice(1), answer[0]]);
    const host = U.useRef(null), dragging = U.useRef(false);
    function change(next, where = null) {
      reorder(next);
      select(where);
      set("");
    }
    U.useEffect(() => {
      const node = host.current;
      if (!node || !globalThis.Sortable) return;
      let old;
      const sort = Sortable.create(node, {
        animation: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 175,
        draggable: ".q2-tile",
        ghostClass: "q2-ghost",
        delayOnTouchOnly: true,
        delay: 110,
        touchStartThreshold: 5,
        onStart: () => {
          old = Array.from(node.children);
          dragging.current = true;
        },
        onEnd: () => {
          const next = Array.from(node.children, (n) => n.dataset.tile);
          old.forEach((n) => node.appendChild(n));
          change(next);
          requestAnimationFrame(() => {
            dragging.current = false;
          });
        }
      });
      return () => sort.destroy();
    }, []);
    function swap(from, to, keep = true) {
      if (from == null || to < 0 || to >= order.length) return;
      const next = order.slice();
      [next[from], next[to]] = [next[to], next[from]];
      change(next, keep ? to : null);
    }
    function advance() {
      const n = (idx + 1) % tasks.length;
      const cards = tasks[n][1].split(" ");
      setIdx(n);
      change([...cards.slice(1), cards[0]]);
    }
    return /* @__PURE__ */ U.createElement("section", { className: "q2-tool q2-sort", "data-result": feedback }, /* @__PURE__ */ U.createElement("div", { className: "q2-tool-heading" }, /* @__PURE__ */ U.createElement("h2", null, qzSortTitle(topic)), /* @__PURE__ */ U.createElement("p", null, "Перетащи карточки или нажми на две, чтобы поменять их местами.")), /* @__PURE__ */ U.createElement("div", { className: "q2-sort-prompt" }, /* @__PURE__ */ U.createElement("span", null, idx + 1, " / ", tasks.length), /* @__PURE__ */ U.createElement("b", { key: idx }, label)), /* @__PURE__ */ U.createElement("div", { className: "q2-tiles", ref: host, style: { "--tiles": order.length } }, order.map((c, i) => /* @__PURE__ */ U.createElement("button", { key: idx + "-" + c, type: "button", className: "q2-tile" + (selected === i ? " selected" : ""), "data-tile": c, lang: "zh", "aria-pressed": selected === i, onClick: () => {
      if (dragging.current) return;
      selected === null || selected === i ? select(selected === i ? null : i) : swap(selected, i, false);
    }, onKeyDown: (ev) => {
      if (["ArrowRight", "ArrowLeft"].includes(ev.key)) {
        ev.preventDefault();
        swap(i, i + (ev.key === "ArrowLeft" ? -1 : 1));
      }
    } }, /* @__PURE__ */ U.createElement(QZGlyph, { text: c })))), /* @__PURE__ */ U.createElement("div", { className: "q2-sort-actions" }, /* @__PURE__ */ U.createElement("button", { className: "button outline", type: "button", disabled: selected === null || selected === 0, "aria-label": "Передвинуть влево", onClick: () => swap(selected, selected - 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "back", size: 17 })), /* @__PURE__ */ U.createElement("button", { className: "button outline", type: "button", disabled: selected === null || selected === order.length - 1, "aria-label": "Передвинуть вправо", onClick: () => swap(selected, selected + 1) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow", size: 17 })), /* @__PURE__ */ U.createElement("button", { type: "button", className: "button", onClick: () => {
      select(null);
      set(order.join("") === answer.join("") ? "correct" : "wrong");
    } }, "Проверить"), /* @__PURE__ */ U.createElement("button", { type: "button", className: "button outline", onClick: advance }, idx === tasks.length - 1 ? "Сначала" : "Дальше")), /* @__PURE__ */ U.createElement("p", { className: "q2-notice " + feedback, role: "status" }, feedback === "correct" ? "Верно! " + answer.join("") : feedback === "wrong" ? "Попробуй другой порядок." : selected !== null ? "Выбери вторую карточку или нажми на стрелку." : ""));
  }
  function qzShuffle(n) {
    const a = Array.from({ length: n }, (_, i) => i);
    for (let k = n - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * k);
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  }
  function QZPairs({ vocab }) {
    const rounds = Math.ceil(vocab.length / 6);
    const [round, turn] = U.useState(0);
    const part = (k) => vocab.slice(Math.round(k * vocab.length / rounds), Math.round((k + 1) * vocab.length / rounds));
    const words = part(round), size = words.length;
    const [order, reorder] = U.useState(() => qzShuffle(size)), [done, match] = U.useState([]), [chosen, pick] = U.useState(null), [miss, setMiss] = U.useState(null);
    function choose(side, n) {
      setMiss(null);
      if (!chosen || chosen.side === side) {
        pick(chosen?.n === n ? null : { side, n });
        return;
      }
      if (chosen.n !== n) {
        setMiss({ side, n });
        return;
      }
      match((prev) => [...prev, n]);
      pick(null);
    }
    const reset = (k) => {
      turn(k);
      reorder(qzShuffle(part(k).length));
      pick(null);
      match([]);
      setMiss(null);
    };
    const btn = (side, n) => /* @__PURE__ */ U.createElement("button", { key: n, type: "button", disabled: done.includes(n), onClick: () => choose(side, n), "aria-label": side ? words[n].r : words[n].h, "aria-pressed": chosen?.side === side && chosen?.n === n, "data-wrong": miss?.side === side && miss?.n === n }, side ? words[n].r : /* @__PURE__ */ U.createElement(QZGlyph, { text: words[n].h }));
    const complete = done.length === size;
    return /* @__PURE__ */ U.createElement("section", { id: "pairs", tabIndex: "-1", className: "qz-pairs" }, /* @__PURE__ */ U.createElement("div", null, /* @__PURE__ */ U.createElement("h2", null, "Найди ", /* @__PURE__ */ U.createElement("em", null, "пару")), /* @__PURE__ */ U.createElement("p", null, "Соедини китайские слова с переводами. Можно начать с любой стороны."), /* @__PURE__ */ U.createElement("div", { className: "qz-tally", "aria-label": "Соединено " + done.length + " из " + size }, words.map((w, i) => /* @__PURE__ */ U.createElement("i", { key: i, className: i < done.length ? "qz-lit" : "" }))), /* @__PURE__ */ U.createElement("p", { role: "status" }, miss ? "Попробуй другую пару." : complete ? "Все пары совпали!" : chosen ? chosen.side ? "Теперь выбери слово." : "Теперь выбери перевод." : done.length ? "Верно! Найди следующую пару." : "Выбери слово или перевод."), /* @__PURE__ */ U.createElement("div", { className: "qz-rounds" }, /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-refresh", onClick: () => reset(round) }, /* @__PURE__ */ U.createElement(QZIcon, { name: "flip", size: 17 }), "Перемешать"), rounds > 1 && /* @__PURE__ */ U.createElement("button", { type: "button", className: "qz-refresh", onClick: () => reset((round + 1) % rounds) }, "Набор ", round + 1, " из ", rounds, " ", /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow", size: 17 })))), /* @__PURE__ */ U.createElement("div", { className: "qz-pair-grid", key: round, style: { "--rows": size }, "data-long": words.some((w) => w.r.length > 22) }, /* @__PURE__ */ U.createElement("div", null, words.map((w, i) => btn(0, i))), /* @__PURE__ */ U.createElement("svg", { viewBox: "0 0 100 " + size * 100, preserveAspectRatio: "none", "aria-hidden": "true" }, done.map((i) => {
      const a = i * 100 + 50, b = order.indexOf(i) * 100 + 50;
      return /* @__PURE__ */ U.createElement("path", { key: i, fill: "none", pathLength: "1", vectorEffect: "non-scaling-stroke", d: "M0 " + a + " C55 " + a + " 45 " + b + " 100 " + b });
    })), /* @__PURE__ */ U.createElement("div", null, order.map((i) => btn(1, i)))), /* @__PURE__ */ U.createElement(QZContinue, { index: 6 }));
  }
  function QZMaterials({ topic: e, speak, onRead }) {
    const parts = U.useMemo(() => {
      const all = qzParts(e);
      return { all, visible: all.filter(([id]) => id !== "rules" || e.phonetics) };
    }, [e]);
    const [first, last] = qzTheme(e)[2].split("|");
    return /* @__PURE__ */ U.createElement(QZList.Provider, { value: parts }, /* @__PURE__ */ U.createElement("div", { className: "qz-reading" }, /* @__PURE__ */ U.createElement(QZPageTurn, null), /* @__PURE__ */ U.createElement(QZCards, { topic: e, speak }), /* @__PURE__ */ U.createElement("div", { id: "sounds", tabIndex: "-1" }, /* @__PURE__ */ U.createElement(Q2Voice, { topic: e }), /* @__PURE__ */ U.createElement(QZContinue, { index: 2 })), e.phonetics && /* @__PURE__ */ U.createElement("div", { id: "rules", tabIndex: "-1" }, /* @__PURE__ */ U.createElement(Xd, { number: e.number, onRead }), /* @__PURE__ */ U.createElement(QZContinue, { index: 3 })), /* @__PURE__ */ U.createElement("section", { className: "qz-grammar", id: "grammar", tabIndex: "-1" }, /* @__PURE__ */ U.createElement("h2", null, first, " ", /* @__PURE__ */ U.createElement("em", null, last)), /* @__PURE__ */ U.createElement("div", { className: "qz-rule-grid" }, e.grammar.map((g, i) => /* @__PURE__ */ U.createElement("article", { className: "qz-rule", key: i }, /* @__PURE__ */ U.createElement("div", { className: "qz-specimen", "aria-hidden": "true" }, /* @__PURE__ */ U.createElement(QZExample, { text: qzTheme(e)[3].split("|")[i] })), /* @__PURE__ */ U.createElement("h3", null, g.title), /* @__PURE__ */ U.createElement("p", null, g.text)))), /* @__PURE__ */ U.createElement(QZContinue, { index: 4 })), /* @__PURE__ */ U.createElement(QZTheory, { topic: e, speak, onRead }), /* @__PURE__ */ U.createElement(QZPairs, { vocab: e.vocab }), /* @__PURE__ */ U.createElement("div", { id: "assemble", tabIndex: "-1" }, /* @__PURE__ */ U.createElement(Q2Sort, { topic: e }), /* @__PURE__ */ U.createElement(QZContinue, { index: 7 })), /* @__PURE__ */ U.createElement("div", { id: "strokes", tabIndex: "-1" }, /* @__PURE__ */ U.createElement(Q2Stroke, { topic: e }), /* @__PURE__ */ U.createElement(QZContinue, { index: 8 })), /* @__PURE__ */ U.createElement("section", { className: "lesson-section qz-write", id: "writing-area", tabIndex: "-1" }, /* @__PURE__ */ U.createElement("h2", null, "Письмо ", /* @__PURE__ */ U.createElement("em", null, "от руки")), /* @__PURE__ */ U.createElement(Wi, { topic: e, onRead, compact: true })), /* @__PURE__ */ U.createElement("div", { className: "qz-next", id: "qz-finish", tabIndex: "-1" }, /* @__PURE__ */ U.createElement("a", { href: qzLink("classwork") }, "Классная работа ", /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow" })), /* @__PURE__ */ U.createElement("a", { href: qzLink("homework") }, "Домашняя работа ", /* @__PURE__ */ U.createElement(QZIcon, { name: "arrow" })))));
  }
  const q2 = (tag, props, ...kids) => U.createElement(tag, props, ...kids);
  const q2btn = (label, onClick, props = {}) => q2("button", { type: "button", className: "button outline small", onClick, ...props }, label);
  function Q2Stroke({ topic }) {
    const chars = [...new Set(topic.vocab.flatMap((w) => Array.from(w.h)))].filter((c) => globalThis.QZ2_HANZI?.[c]);
    const [char, setChar] = U.useState(chars[0] || "六"), [mode, setMode] = U.useState("view"), [notice, setNotice] = U.useState("Посмотри, в каком порядке пишутся черты.");
    const mount = U.useRef(null), writer = U.useRef(null);
    U.useEffect(() => {
      const box = mount.current;
      if (!box || !globalThis.HanziWriter) return;
      box.replaceChildren();
      const w = HanziWriter.create(box, char, { width: 236, height: 236, padding: 14, showOutline: true, showCharacter: true, strokeColor: "#193c30", outlineColor: "#b5c2aa", drawingColor: "#193c30", highlightColor: "#a45a49", strokeAnimationSpeed: 0.8, delayBetweenStrokes: 250, showHintAfterMisses: 2, charDataLoader: (c, done) => done(globalThis.QZ2_HANZI[c]) });
      writer.current = w;
      setMode("view");
      setNotice("Посмотри, в каком порядке пишутся черты.");
      return () => {
        try {
          w.cancelQuiz();
          w.pauseAnimation();
        } catch {
        }
        box.replaceChildren();
        writer.current = null;
      };
    }, [char]);
    const animate = () => {
      const w = writer.current;
      if (!w) return;
      w.cancelQuiz();
      setMode("view");
      setNotice("Следи за движением каждой черты.");
      w.animateCharacter({ onComplete: () => setNotice("Теперь попробуй написать самостоятельно.") });
    };
    const quiz = () => {
      const w = writer.current;
      if (!w) return;
      try {
        w.cancelQuiz();
        w.pauseAnimation();
      } catch {
      }
      setMode("quiz");
      setNotice("Начинай с первой черты. Пиши по направляющим.");
      w.quiz({ onMistake: () => setNotice("Попробуй ещё раз: следуй порядку и направлению черт."), onCorrectStroke: () => setNotice("Верно! Продолжай."), onComplete: (summary) => {
        setMode("done");
        setNotice(summary.totalMistakes ? "Готово! Ошибок при написании: " + summary.totalMistakes + "." : "Отлично! Все черты написаны верно.");
      } });
    };
    return q2(
      "section",
      { className: "q2-tool q2-stroke", id: "q2-stroke" },
      q2("div", { className: "q2-tool-heading" }, q2("span", { className: "q2-small-label" }, "书写 · Каллиграфия"), q2("h2", null, "Черта за чертой"), q2("p", null, "Посмотри образец, а затем напиши иероглиф сам.")),
      q2(
        "div",
        { className: "q2-stroke-body" },
        q2("div", { className: "q2-ink-grid" }, q2("div", { ref: mount, key: char, className: "q2-hanzi-target", "aria-label": "Поле для написания " + char })),
        q2(
          "div",
          { className: "q2-stroke-side" },
          q2("div", { className: "q2-character-tabs", role: "group", "aria-label": "Иероглиф для тренировки" }, chars.map((c) => q2("button", { type: "button", lang: "zh", key: c, className: c === char ? "active" : "", "aria-pressed": c === char, onClick: () => setChar(c) }, c))),
          q2("p", { className: "q2-stroke-count" }, globalThis.QZ2_HANZI[char].strokes.length + " " + qzForms(globalThis.QZ2_HANZI[char].strokes.length, "черта", "черты", "черт")),
          q2("div", { className: "q2-tool-buttons" }, q2btn("Показать порядок", animate, { className: "button" }), q2btn(mode === "quiz" ? "Начать заново" : "Написать самому", quiz)),
          q2("p", { className: "q2-notice", role: "status" }, notice),
          q2("small", { className: "muted" }, "Ниже можно писать без подсказок.")
        )
      )
    );
  }
  function Q2Voice({ topic }) {
    const [index, setIndex] = U.useState(0), [ready, setReady] = U.useState(false), [playing, setPlaying] = U.useState(false), [elapsed, setElapsed] = U.useState(0), [duration, setDuration] = U.useState(0), [rate, setRate] = U.useState(1), [loop, setLoop] = U.useState(false), [err, setErr] = U.useState("");
    const [recStatus, setRecStatus] = U.useState(""), [recActive, setRecActive] = U.useState(false), [recPending, setRecPending] = U.useState(false), [recURL, setRecURL] = U.useState(""), [recName, setRecName] = U.useState("");
    const host = U.useRef(null), wave = U.useRef(null), media = U.useRef(null), mic = U.useRef(null), record = U.useRef(null), recordURL = U.useRef(""), alive = U.useRef(false), localPlayer = U.useRef(null), timer = U.useRef(null);
    const word = topic.vocab[index], entry = QzExactNativeAudio(word.h);
    U.useEffect(() => {
      alive.current = true;
      return () => {
        alive.current = false;
        clearTimeout(timer.current);
        try {
          if (record.current?.state === "recording") record.current.stop();
        } catch {
        }
        mic.current?.getTracks().forEach((t) => t.stop());
        if (recordURL.current) URL.revokeObjectURL(recordURL.current);
      };
    }, []);
    U.useEffect(() => {
      setReady(false);
      setPlaying(false);
      setElapsed(0);
      setDuration(0);
      setErr("");
      if (!entry || !host.current || !globalThis.WaveSurfer) {
        setErr("Запись недоступна.");
        return;
      }
      const audio = new Audio();
      media.current = audio;
      audio.preload = "metadata";
      audio.preservesPitch = true;
      const ws = WaveSurfer.create({ container: host.current, media: audio, height: 74, barWidth: 3, barGap: 3, barRadius: 3, waveColor: "#a0af96", progressColor: "#193c30", cursorColor: "#a45a49", cursorWidth: 2, normalize: true });
      wave.current = ws;
      let active = true;
      ws.on("ready", (d) => {
        if (active) {
          setReady(true);
          setDuration(d);
          audio.playbackRate = rate;
          audio.loop = loop;
        }
      });
      ws.on("timeupdate", (t) => active && setElapsed(t));
      ws.on("play", () => {
        if (active) {
          Ou(audio);
          setPlaying(true);
          localPlayer.current?.pause();
        }
      });
      ws.on("pause", () => active && setPlaying(false));
      ws.on("finish", () => active && setPlaying(false));
      ws.on("error", () => active && setErr("Не удалось загрузить запись. Попробуй послушать её в словаре."));
      ws.load(Je(entry.assetPath || "/assets/native-audio/" + entry.file)).catch(() => {
        if (active) setErr("Не удалось загрузить запись. Попробуй послушать её в словаре.");
      });
      return () => {
        active = false;
        Uu(audio);
        ws.destroy();
        audio.removeAttribute("src");
        audio.load();
        wave.current = null;
        media.current = null;
      };
    }, [word.h]);
    U.useEffect(() => {
      if (media.current) {
        media.current.playbackRate = rate;
        media.current.preservesPitch = true;
        media.current.loop = loop;
      }
    }, [rate, loop, ready]);
    const time = (t) => Math.max(0, t || 0).toFixed(1).replace(".", ",");
    const startRecord = async () => {
      if (!navigator.mediaDevices?.getUserMedia || !globalThis.MediaRecorder) {
        setRecStatus("Запись с микрофона недоступна в этом браузере.");
        return;
      }
      if (recPending || recActive) return;
      try {
        setRecPending(true);
        setRecStatus("Разреши доступ к микрофону.");
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!alive.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        media.current?.pause();
        localPlayer.current?.pause();
        mic.current = stream;
        const mr = new MediaRecorder(stream), chunks = [];
        record.current = mr;
        mr.ondataavailable = (e) => {
          if (e.data.size) chunks.push(e.data);
        };
        mr.onstop = () => {
          clearTimeout(timer.current);
          stream.getTracks().forEach((t) => t.stop());
          mic.current = null;
          if (!alive.current) return;
          setRecActive(false);
          if (recordURL.current) URL.revokeObjectURL(recordURL.current);
          const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || "audio/webm" }));
          recordURL.current = url;
          setRecURL(url);
          setRecName("qingzhu-" + word.h + "." + (mr.mimeType.includes("mp4") ? "m4a" : mr.mimeType.includes("ogg") ? "ogg" : "webm"));
          setRecStatus("Готово: " + word.h + ". Сравни свою запись с образцом или скачай её.");
        };
        mr.start();
        setRecPending(false);
        setRecActive(true);
        setRecStatus("Запись идёт. Произнеси " + word.h + " и нажми «Завершить» (не более 30 секунд).");
        timer.current = setTimeout(() => {
          if (mr.state === "recording") mr.stop();
        }, 3e4);
      } catch {
        mic.current?.getTracks().forEach((t) => t.stop());
        mic.current = null;
        if (alive.current) {
          setRecPending(false);
          setRecActive(false);
          setRecStatus("Микрофон недоступен. Можно продолжить обычное аудирование.");
        }
      }
    };
    const source = entry?.sourceType === "teacher-recording" ? "Запись Дарьи Романовой" : entry?.sourceType === "human-dictionary" ? "Живая словарная запись" : "Оригинальная запись учебника";
    return q2(
      "section",
      { className: "q2-tool q2-voice", id: "q2-voice" },
      q2("div", { className: "q2-tool-heading" }, q2("span", { className: "q2-small-label" }, "听说 · Произношение"), q2("h2", null, "Послушай и повтори"), q2("p", null, "Выбери слово и послушай, как оно звучит.")),
      q2("div", { className: "q2-voice-select" }, q2("label", null, "Слово", q2("select", { value: index, disabled: recActive || recPending, onChange: (e) => setIndex(Number(e.target.value)) }, topic.vocab.map((w, i) => q2("option", { key: w.h, value: i }, w.h + " · " + w.r)))), q2("div", { key: word.h, className: "q2-voice-word" }, q2("b", { lang: "zh" }, word.h), q2("span", null, word.p))),
      q2(
        "div",
        { className: "q2-wave-panel" },
        q2("div", { className: "q2-wave-title" }, q2("span", null, source), q2("span", null, time(elapsed) + " / " + time(duration) + " с")),
        q2("div", { className: "q2-wave-row" }, q2("button", { type: "button", className: "q2-play", disabled: !ready, "aria-label": playing ? "Пауза" : "Послушать " + word.h, onClick: () => {
          const w = wave.current;
          if (w) {
            if (!playing) Ou(media.current);
            w.playPause().catch(() => setErr("Не удалось воспроизвести запись."));
          }
        } }, q2(QZIcon, { name: playing ? "pause" : "play" })), q2("div", { className: "q2-wave", ref: host, "aria-label": "Звуковая волна" })),
        q2("div", { className: "q2-voice-controls" }, q2btn("С начала", () => {
          wave.current?.pause();
          wave.current?.setTime(0);
        }, { disabled: !ready }), q2("label", null, "Темп ", q2("select", { value: rate, onChange: (e) => setRate(Number(e.target.value)) }, [0.75, 0.9, 1].map((r) => q2("option", { value: r, key: r }, r + "×")))), q2("label", { className: "q2-loop" }, q2("input", { type: "checkbox", checked: loop, onChange: (e) => setLoop(e.target.checked) }), "Повтор")),
        err && q2("p", { role: "status", className: "q2-notice" }, err)
      ),
      q2(
        "div",
        { className: "q2-record" },
        q2("div", null, q2("b", null, "Моя запись"), q2("p", null, "Запиши произношение и сравни его с образцом. Запись не отправляется на сервер.")),
        q2btn(recActive ? "Завершить" : recPending ? "Ожидаем микрофон…" : "Записать голос", recActive ? () => record.current?.stop() : startRecord, { className: "button outline small q2-mic", disabled: recPending }),
        recURL && q2("audio", { ref: localPlayer, controls: true, src: recURL, onPlay: () => {
          media.current?.pause();
          Ou(localPlayer.current);
        } }),
        recURL && q2("a", { className: "button outline small", href: recURL, download: recName }, "Скачать запись"),
        recStatus && q2("p", { className: "q2-notice", role: "status" }, recStatus)
      )
    );
  }
  return { QZNavigation, QZFooter, QZLesson, QZQuizMap, QZPrompt, qzJump };
};
