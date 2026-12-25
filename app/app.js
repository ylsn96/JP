(function () {
  const STORAGE_KEY = "jp_n1_journey_state_v1";

  const state = {
    lessons: [],
    currentDay: 1,
    completedDays: new Set(),
    showRomaji: true,
    showFurigana: true,
    showPitch: true,
    speechRate: 1.0,
    activeTab: "review",
    flashcardIdx: 0,
    flashcardFlipped: false,
    quizAnswers: {}
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved.currentDay) state.currentDay = saved.currentDay;
        if (Array.isArray(saved.completedDays)) state.completedDays = new Set(saved.completedDays);
        if (typeof saved.showRomaji === "boolean") state.showRomaji = saved.showRomaji;
        if (typeof saved.showFurigana === "boolean") state.showFurigana = saved.showFurigana;
        if (typeof saved.showPitch === "boolean") state.showPitch = saved.showPitch;
        if (typeof saved.speechRate === "number") state.speechRate = saved.speechRate;
      }
    } catch (_) {}

    const params = new URLSearchParams(window.location.search);
    const dayParam = parseInt(params.get("day"), 10);
    if (!Number.isNaN(dayParam) && dayParam > 0) {
      state.currentDay = dayParam;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentDay: state.currentDay,
        completedDays: Array.from(state.completedDays).sort((a, b) => a - b),
        showRomaji: state.showRomaji,
        showFurigana: state.showFurigana,
        showPitch: state.showPitch,
        speechRate: state.speechRate
      }));
    } catch (_) {}
  }

  // Clean reading for pitch visualizer: strip parenthetical notes, tildes, and take primary form before / or →
  function cleanPitchReading(kana) {
    if (!kana) return "";
    let s = String(kana).split(/[\/／→]/)[0];
    s = s.replace(/[（(][^）)]*[）)]/g, "");
    s = s.replace(/[〜～・、。！？\s]/g, "");
    return s;
  }

  // Split Japanese kana string into moras (combining small ゃゅょぁぃぅぇぉ with previous kana)
  function splitMoras(kana) {
    const cleaned = cleanPitchReading(kana);
    const small = new Set(["ゃ", "ゅ", "ょ", "ぁ", "ぃ", "ぅ", "ぇ", "ぉ", "ャ", "ュ", "ョ", "ァ", "ィ", "ゥ", "ェ", "ォ"]);
    const moras = [];
    for (const ch of cleaned) {
      if (small.has(ch) && moras.length > 0) {
        moras[moras.length - 1] += ch;
      } else {
        moras.push(ch);
      }
    }
    return moras;
  }

  function renderPitchVisualizer(reading, pitch, pitchLabel) {
    if (pitch === null || pitch === undefined || !reading) return "";
    const moras = splitMoras(reading);
    if (!moras.length) return "";
    const label = pitchLabel || `(${pitch})`;
    let html = `<div class="pitch-box"><span class="pitch-num" title="东京标准语声调">${label}</span><span class="pitch-moras">`;
    moras.forEach((m, i) => {
      const idx = i + 1; // 1-based mora
      let isHigh = false;
      let isDrop = false;
      if (pitch === 0) {
        isHigh = idx >= 2;
      } else if (pitch === 1) {
        isHigh = idx === 1;
        isDrop = idx === 1;
      } else {
        isHigh = idx >= 2 && idx <= pitch;
        isDrop = idx === pitch;
      }
      html += `<span class="mora ${isHigh ? "high" : "low"} ${isDrop ? "drop" : ""}">${escapeHtml(m)}</span>`;
    });
    // Show following particle pitch behavior only for short words/nouns (not full sentences ending in ます/です)
    const cleaned = cleanPitchReading(reading);
    const isSentence = /(ます|です|でした|ません|ください|ですか)$/.test(cleaned) || moras.length > 7;
    if (!isSentence) {
      const particleHigh = pitch === 0;
      html += `<span class="mora particle ${particleHigh ? "high" : "low"}">(が)</span>`;
    }
    html += `</span></div>`;
    return html;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTokens(tokens, sizeClass = "") {
    if (!Array.isArray(tokens) || !tokens.length) return "";
    return `<span class="jp-line ${sizeClass}">` + tokens.map(t => {
      const hasKanji = t.reading && t.reading !== t.text;
      const furi = hasKanji ? escapeHtml(t.reading) : "";
      const roma = t.romaji ? escapeHtml(t.romaji) : "";
      return `<span class="jp-tok"><span class="furi">${furi}</span><span class="base">${escapeHtml(t.text)}</span><span class="roma">${roma}</span></span>`;
    }).join("") + `</span>`;
  }

  // Preload system voices (Chrome/Android populates voices asynchronously)
  let cachedVoices = [];
  let activeOnlineAudio = null;
  if ("speechSynthesis" in window) {
    const refreshVoices = () => {
      try { cachedVoices = window.speechSynthesis.getVoices() || []; } catch (_) {}
    };
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = refreshVoices;
  }

  function stopAllAudio() {
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    if (activeOnlineAudio) {
      try { activeOnlineAudio.pause(); } catch (_) {}
      activeOnlineAudio = null;
    }
  }

  // Fallback Japanese TTS for Android phones without Japanese system voice packs (e.g. HyperOS / MIUI)
  // Uses Baidu JP TTS (reliable for single words & full sentences in mainland China) with Youdao JP TTS fallback
  function speakOnlineJapanese(cleanText) {
    const chunks = (cleanText.match(/[^。！？!?]+[。！？!?]?/g) || [cleanText])
      .map(s => s.trim())
      .filter(Boolean);
    if (!chunks.length) return;

    let idx = 0;
    const playChunk = (useBackup) => {
      if (idx >= chunks.length) {
        activeOnlineAudio = null;
        return;
      }
      const enc = encodeURIComponent(chunks[idx]);
      const url = useBackup
        ? `https://dict.youdao.com/dictvoice?audio=${enc}&le=jap`
        : `https://fanyi.baidu.com/gettts?lan=jp&text=${enc}&spd=3&source=web`;
      const audio = new Audio(url);
      audio.playbackRate = state.speechRate;
      activeOnlineAudio = audio;
      audio.onended = () => {
        idx++;
        playChunk(false);
      };
      audio.onerror = () => {
        if (!useBackup) {
          playChunk(true);
        } else {
          activeOnlineAudio = null;
        }
      };
      audio.play().catch(() => {
        if (!useBackup) {
          playChunk(true);
        } else {
          activeOnlineAudio = null;
        }
      });
    };
    playChunk(false);
  }

  // Audio playback: uses native Japanese system voice when available, otherwise falls back to online Japanese voice
  function speakJapanese(text) {
    speakTTS(text);
  }

  // Sanitize display text before sending to Japanese TTS so it never reads tildes, arrows, or parenthetical readings twice
  function sanitizeForTTS(text) {
    if (!text) return "";
    let s = String(text);
    // Remove parenthetical readings/notes like （しだい） or （提前做好）
    s = s.replace(/[（(][^）)]*[）)]/g, "");
    // Remove placeholder tildes 〜 / ～
    s = s.replace(/[〜～]/g, "");
    // Replace arrows / slashes with natural Japanese pause
    s = s.replace(/\s*[→\/／・]\s*/g, "、");
    return s.trim();
  }

  function speakTTS(text) {
    const cleanText = sanitizeForTTS(text);
    if (!cleanText) return;
    stopAllAudio();

    const hasSpeech = "speechSynthesis" in window;
    const voices = hasSpeech ? (window.speechSynthesis.getVoices() || cachedVoices) : [];
    const jpVoices = voices.filter(v => v.lang && /^ja([-_]|$)/i.test(v.lang));

    // If the device has no Japanese TTS voice (common on mainland China Android phones), use online Japanese voice
    if (!hasSpeech || jpVoices.length === 0) {
      speakOnlineJapanese(cleanText);
      return;
    }

    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "ja-JP";
    utter.rate = state.speechRate;
    const preferred = jpVoices.find(v => /nanami|haruka|kyoko|o-ren|google/i.test(v.name)) || jpVoices[0];
    if (preferred) utter.voice = preferred;
    window.speechSynthesis.speak(utter);
  }

  function applyDisplayToggles() {
    document.body.classList.toggle("hide-romaji", !state.showRomaji);
    document.body.classList.toggle("hide-furigana", !state.showFurigana);
    document.body.classList.toggle("hide-pitch", !state.showPitch);
    document.getElementById("toggle-romaji").checked = state.showRomaji;
    document.getElementById("toggle-furigana").checked = state.showFurigana;
    document.getElementById("toggle-pitch").checked = state.showPitch;
    document.getElementById("btn-speed").textContent = `语速 ${state.speechRate.toFixed(2).replace(/\.00$/, ".0")}x`;
  }

  function getLessonByDay(day) {
    return state.lessons.find(l => l.day === day) || state.lessons[0];
  }

  function renderSidebar() {
    const filter = document.getElementById("level-filter").value;
    const listEl = document.getElementById("lesson-list");
    const filtered = filter === "ALL" ? state.lessons : state.lessons.filter(l => l.level === filter);

    const groups = new Map();
    filtered.forEach(l => {
      const key = `${l.level} · Week ${l.week}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(l);
    });

    let html = "";
    groups.forEach((lessons, groupTitle) => {
      html += `<div class="week-group-title">${escapeHtml(groupTitle)}</div>`;
      lessons.forEach(l => {
        const isDone = state.completedDays.has(l.day);
        const isActive = l.day === state.currentDay;
        html += `
          <button class="lesson-item ${isDone ? "done" : ""} ${isActive ? "active" : ""}" data-day="${l.day}">
            <span class="lesson-status-dot">✓</span>
            <div>
              <div class="lesson-item-meta">Day ${String(l.day).padStart(3, "0")} · ${escapeHtml(l.weekday || "")}</div>
              <div class="lesson-item-title">${escapeHtml(l.title)}</div>
            </div>
          </button>
        `;
      });
    });

    listEl.innerHTML = html || `<p style="padding:12px;color:#777;font-size:13px;">该级别教材尚未生成，学到前一阶段 70% 时将批量生成。</p>`;

    listEl.querySelectorAll(".lesson-item").forEach(btn => {
      btn.addEventListener("click", () => {
        state.currentDay = parseInt(btn.dataset.day, 10);
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        saveState();
        renderAll();
        document.getElementById("sidebar").classList.remove("open");
        const bd = document.getElementById("sidebar-backdrop");
        if (bd) bd.classList.remove("open");
      });
    });

    const total = state.lessons.length;
    const doneCount = state.lessons.filter(l => state.completedDays.has(l.day)).length;
    document.getElementById("progress-ratio").textContent = `${doneCount} / ${total} 课`;
    document.getElementById("progress-fill").style.width = total ? `${Math.round((doneCount / total) * 100)}%` : "0%";
  }

  function renderReviewPanel(lesson) {
    const offsets = [1, 3, 7];
    const reviewItems = [];
    offsets.forEach(offset => {
      const targetDay = lesson.day - offset;
      const prev = state.lessons.find(l => l.day === targetDay);
      if (prev) {
        reviewItems.push({ offset, lesson: prev });
      }
    });

    let html = "";
    if (lesson.pronunciation_note) {
      const pn = lesson.pronunciation_note;
      html += `
        <div class="card card-accent">
          <h3>🎙️ ${escapeHtml(pn.title)}</h3>
          <p style="margin:0 0 12px;">${escapeHtml(pn.content)}</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;">
            ${(pn.examples || []).map(ex => `
              <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:9px;padding:10px 12px;min-width:210px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong>${escapeHtml(ex.surface)}</strong>
                  <button class="btn-audio" data-speak="${escapeHtml(ex.speak_text || ex.surface)}">🔊 听</button>
                </div>
                <div class="roma" style="font-size:12px;color:#5b7294;margin-top:2px;">${escapeHtml(ex.romaji)}</div>
                ${renderPitchVisualizer(ex.reading, ex.pitch, ex.pitch_label)}
                <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">${escapeHtml(ex.meaning)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }

    if (!reviewItems.length) {
      html += `
        <div class="card card-indigo">
          <h3>🌱 第 1 课：欢迎开启你的 N5→N1 旅程！</h3>
          <p>从明天（Day 2）开始，这里会自动根据艾宾浩斯遗忘曲线，为你抽取 <strong>1天前、3天前、7天前</strong> 的核心词汇、声调与语法进行 8 分钟快闪复习。</p>
          <p style="margin-bottom:0;">今天请先仔细阅读上方的声调规则，然后点击上方标签页进入 <strong>「2. 核心词汇 &amp; 声调」</strong> 开始学习！</p>
        </div>
      `;
    } else {
      html += `<div class="card card-indigo"><h3>🔁 今日艾宾浩斯快闪复习（预计 8 分钟）</h3><p style="margin:0;color:var(--text-muted);font-size:13px;">先看日语朗读并回忆中文意思和声调，再对照答案；点击 🔊 跟读一遍。</p></div>`;
      reviewItems.forEach(({ offset, lesson: prev }) => {
        const sampleVocab = (prev.vocabulary || []).slice(0, 4);
        const sampleGrammar = (prev.grammar || [])[0];
        html += `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <span class="badge vermilion">${offset} 天前复习 · Day ${String(prev.day).padStart(3, "0")}</span>
              <span style="font-size:13px;color:var(--text-muted);">${escapeHtml(prev.title)}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;">
              ${sampleVocab.map(v => `
                <div style="background:var(--surface-soft);border:1px solid var(--border);border-radius:8px;padding:10px 12px;">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
                    ${renderTokens(v.tokens, "sm")}
                    <button class="btn-audio" data-speak="${escapeHtml(v.speak_text || v.word)}">🔊</button>
                  </div>
                  ${renderPitchVisualizer(v.reading, v.pitch, v.pitch_label)}
                  <div style="font-size:13px;color:var(--indigo);margin-top:4px;">${escapeHtml(v.meaning)}</div>
                </div>
              `).join("")}
            </div>
            ${sampleGrammar ? `<div style="margin-top:10px;padding:8px 12px;background:var(--indigo-soft);border-radius:8px;font-size:13px;"><strong>回顾语法：</strong>${escapeHtml(sampleGrammar.pattern)} — ${escapeHtml(sampleGrammar.meaning)}</div>` : ""}
          </div>
        `;
      });
    }

    document.getElementById("badge-review").textContent = reviewItems.length;
    document.getElementById("panel-review").innerHTML = html;
  }

  function renderVocabPanel(lesson) {
    const vocabs = lesson.vocabulary || [];
    document.getElementById("badge-vocab").textContent = vocabs.length;
    const dayPad = String(lesson.day).padStart(3, "0");

    const html = `
      <div class="vocab-grid">
        ${vocabs.map((v, idx) => {
          const audioPath = `audio/day-${dayPad}/vocab-${String(idx + 1).padStart(2, "0")}.mp3`;
          return `
            <div class="vocab-card">
              <div class="vocab-top">
                <div>
                  ${renderTokens(v.tokens, "lg")}
                  <div>${renderPitchVisualizer(v.reading, v.pitch, v.pitch_label)}</div>
                </div>
                <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
                  <button class="btn-audio" data-speak="${escapeHtml(v.speak_text || v.word)}" data-audio="${audioPath}">🔊 朗读</button>
                  <div>
                    ${v.pos ? `<span class="badge">${escapeHtml(v.pos)}</span>` : ""}
                    ${v.keigo_level ? `<span class="badge matcha">${escapeHtml(v.keigo_level)}</span>` : ""}
                  </div>
                </div>
              </div>
              <div class="vocab-meaning">${escapeHtml(v.meaning)}</div>
              ${v.note ? `<div class="vocab-note">💡 ${escapeHtml(v.note)}</div>` : ""}
              ${v.example ? `
                <div class="vocab-example">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                    ${renderTokens(v.example.tokens, "sm")}
                    <button class="btn-audio" data-speak="${escapeHtml(v.example.plain_jp)}">🔊</button>
                  </div>
                  <div class="zh-text">${escapeHtml(v.example.zh)}</div>
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
    document.getElementById("panel-vocab").innerHTML = html;
  }

  function renderGrammarPanel(lesson) {
    const grammars = lesson.grammar || [];
    document.getElementById("badge-grammar").textContent = grammars.length;

    let html = grammars.map((g, idx) => `
      <div class="card card-indigo">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h3 style="margin:0;">语法 ${idx + 1}：${escapeHtml(g.pattern)}</h3>
          <span class="badge gold">${escapeHtml(g.meaning)}</span>
        </div>
        ${g.romaji ? `<div class="roma" style="font-size:13px;color:#5b7294;margin-top:4px;">${escapeHtml(g.romaji)}</div>` : ""}
        <p style="margin:10px 0 6px;"><strong>接续：</strong>${escapeHtml(g.formation)}</p>
        <p style="margin:0 0 10px;">${escapeHtml(g.explanation)}</p>
        ${g.workplace_tip ? `<div style="background:var(--matcha-soft);color:var(--matcha);padding:9px 12px;border-radius:8px;font-size:13px;margin-bottom:12px;"><strong>🏢 职场/礼貌度提示：</strong>${escapeHtml(g.workplace_tip)}</div>` : ""}
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${(g.examples || []).map(ex => `
            <div class="vocab-example">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                ${renderTokens(ex.tokens, "sm")}
                <button class="btn-audio" data-speak="${escapeHtml(ex.plain_jp)}">🔊 听例句</button>
              </div>
              <div class="zh-text">${escapeHtml(ex.zh)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `).join("");

    if (lesson.keigo_spotlight) {
      const k = lesson.keigo_spotlight;
      html += `
        <div class="card card-matcha">
          <h3>🙇 ${escapeHtml(k.title)}</h3>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-bottom:10px;">
            <div style="background:var(--surface-soft);padding:10px 12px;border-radius:8px;border:1px solid var(--border);">
              <div style="font-size:12px;color:var(--text-muted);">普通/朋友间（タメ口）</div>
              <div style="font-size:16px;font-weight:600;margin-top:2px;">${escapeHtml(k.casual)}</div>
            </div>
            <div style="background:var(--matcha-soft);padding:10px 12px;border-radius:8px;border:1px solid #b7dfc9;">
              <div style="font-size:12px;color:var(--matcha);">职场/礼貌表达（丁寧・敬語）</div>
              <div style="font-size:16px;font-weight:600;color:var(--matcha);margin-top:2px;">${escapeHtml(k.polite)}</div>
            </div>
          </div>
          <p style="margin:0;font-size:13.5px;">${escapeHtml(k.tip)}</p>
        </div>
      `;
    }

    document.getElementById("panel-grammar").innerHTML = html;
  }

  function renderDialoguePanel(lesson) {
    const d = lesson.dialogue;
    if (!d) {
      document.getElementById("panel-dialogue").innerHTML = `<div class="card">本课无情景对话。</div>`;
      return;
    }
    const dayPad = String(lesson.day).padStart(3, "0");
    const fullText = (d.lines || []).map(l => l.plain_jp).join("。");

    const html = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <div>
            <h3 style="margin:0 0 4px;">💬 ${escapeHtml(d.title)}</h3>
            <p style="margin:0;font-size:13px;color:var(--text-muted);">${escapeHtml(d.setting)}</p>
          </div>
          <button class="btn-audio" data-speak="${escapeHtml(fullText)}">🔊 连续播放整段对话</button>
        </div>
        <div>
          ${(d.lines || []).map((line, idx) => {
            const audioPath = `audio/day-${dayPad}/dialogue-${String(idx + 1).padStart(2, "0")}.mp3`;
            return `
              <div class="dialogue-line">
                <div class="speaker-tag">${escapeHtml(line.speaker)}</div>
                <div>
                  ${renderTokens(line.tokens)}
                  <div class="zh-text">${escapeHtml(line.zh)}</div>
                  ${line.note ? `<div class="dialogue-note">✨ ${escapeHtml(line.note)}</div>` : ""}
                </div>
                <button class="btn-audio" data-speak="${escapeHtml(line.plain_jp)}" data-audio="${audioPath}">🔊 跟读</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
      <div class="card card-accent">
        <h3>🎧 影子跟读（Shadowing）三步法</h3>
        <ol style="margin:0;padding-left:20px;font-size:13.5px;">
          <li>将右上角语速调至 <strong>0.75x</strong>，开启罗马音与声调，逐句点击「🔊 跟读」模仿高低音阶。</li>
          <li>调回 <strong>1.0x</strong> 正常语速，关闭「罗马音」，只看假名与振假名跟读 2 遍。</li>
          <li>不看中文翻译，听整段对话并在脑中同步浮现职场画面。</li>
        </ol>
      </div>
    `;
    document.getElementById("panel-dialogue").innerHTML = html;
  }

  function renderFlashcardsPanel(lesson) {
    const vocabs = lesson.vocabulary || [];
    if (!vocabs.length) {
      document.getElementById("panel-flashcards").innerHTML = `<div class="card">本课暂无词汇卡。</div>`;
      return;
    }
    if (state.flashcardIdx >= vocabs.length) state.flashcardIdx = 0;
    const v = vocabs[state.flashcardIdx];

    const html = `
      <div class="flashcard-stage">
        <p style="font-size:13px;color:var(--text-muted);">第 ${state.flashcardIdx + 1} / ${vocabs.length} 张 · 点击卡片翻转查看释义与例句</p>
        <div class="flashcard-box" id="flashcard-box">
          ${!state.flashcardFlipped ? `
            <div>${renderTokens(v.tokens, "lg")}</div>
            <div style="margin-top:10px;">${renderPitchVisualizer(v.reading, v.pitch, v.pitch_label)}</div>
            <div style="margin-top:16px;">
              <button class="btn-audio" id="fc-speak" data-speak="${escapeHtml(v.speak_text || v.word)}">🔊 听发音</button>
            </div>
            <div style="margin-top:14px;font-size:12px;color:var(--text-muted);">点击卡片翻转</div>
          ` : `
            <div style="font-size:22px;font-weight:700;color:var(--indigo);margin-bottom:8px;">${escapeHtml(v.meaning)}</div>
            ${v.note ? `<div style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(v.note)}</div>` : ""}
            ${v.example ? `
              <div class="vocab-example" style="text-align:left;width:100%;">
                ${renderTokens(v.example.tokens, "sm")}
                <div class="zh-text">${escapeHtml(v.example.zh)}</div>
              </div>
            ` : ""}
          `}
        </div>
        <div class="flashcard-actions">
          <button class="btn-secondary" id="fc-prev">← 上一张</button>
          <button class="btn-primary" id="fc-flip">翻转卡片</button>
          <button class="btn-secondary" id="fc-next">下一张 →</button>
        </div>
      </div>
    `;
    const panel = document.getElementById("panel-flashcards");
    panel.innerHTML = html;

    document.getElementById("flashcard-box").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      state.flashcardFlipped = !state.flashcardFlipped;
      renderFlashcardsPanel(lesson);
      bindAudioButtons(panel);
    });
    document.getElementById("fc-flip").addEventListener("click", () => {
      state.flashcardFlipped = !state.flashcardFlipped;
      renderFlashcardsPanel(lesson);
      bindAudioButtons(panel);
    });
    document.getElementById("fc-prev").addEventListener("click", () => {
      state.flashcardIdx = (state.flashcardIdx - 1 + vocabs.length) % vocabs.length;
      state.flashcardFlipped = false;
      renderFlashcardsPanel(lesson);
      bindAudioButtons(panel);
    });
    document.getElementById("fc-next").addEventListener("click", () => {
      state.flashcardIdx = (state.flashcardIdx + 1) % vocabs.length;
      state.flashcardFlipped = false;
      renderFlashcardsPanel(lesson);
      bindAudioButtons(panel);
    });
  }

  function renderQuizPanel(lesson) {
    const quizzes = lesson.quiz || [];
    document.getElementById("badge-quiz").textContent = quizzes.length;
    const panel = document.getElementById("panel-quiz");

    const html = quizzes.map((q, qIdx) => {
      const key = `${lesson.day}-${qIdx}`;
      const chosen = state.quizAnswers[key];
      const answered = chosen !== undefined;
      return `
        <div class="quiz-item">
          <div style="font-weight:600;margin-bottom:6px;">Q${qIdx + 1}. ${escapeHtml(q.question)}</div>
          <div class="quiz-options">
            ${(q.options || []).map((opt, oIdx) => {
              let cls = "";
              if (answered) {
                if (oIdx === q.answer) cls = "correct";
                else if (oIdx === chosen) cls = "wrong";
              }
              return `<button class="quiz-opt ${cls}" data-qidx="${qIdx}" data-oidx="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${escapeHtml(opt)}</button>`;
            }).join("")}
          </div>
          ${answered ? `<div class="quiz-explain">${chosen === q.answer ? "✅ 回答正确！" : "❌ 再仔细看看："} ${escapeHtml(q.explanation)}</div>` : ""}
        </div>
      `;
    }).join("");

    panel.innerHTML = html || `<div class="card">本课暂无小测题。</div>`;
    panel.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        const qIdx = parseInt(btn.dataset.qidx, 10);
        const oIdx = parseInt(btn.dataset.oidx, 10);
        state.quizAnswers[`${lesson.day}-${qIdx}`] = oIdx;
        renderQuizPanel(lesson);
      });
    });
  }

  function bindAudioButtons(root = document) {
    root.querySelectorAll(".btn-audio").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        speakJapanese(btn.dataset.speak, btn.dataset.audio);
      };
    });
  }

  function renderAll() {
    if (!state.lessons.length) {
      document.getElementById("lesson-title").textContent = "未检测到课程数据";
      document.getElementById("lesson-subtitle").textContent = "请先运行 build_materials 脚本生成 data/manifest.js 与课程包。";
      return;
    }

    const lesson = getLessonByDay(state.currentDay);
    state.currentDay = lesson.day;

    applyDisplayToggles();
    renderSidebar();

    document.getElementById("lesson-badges").innerHTML = `
      <span class="badge">${escapeHtml(lesson.level)}</span>
      <span class="badge vermilion">Day ${String(lesson.day).padStart(3, "0")} · Week ${lesson.week} ${escapeHtml(lesson.weekday || "")}</span>
      <span class="badge gold">⏱ 约 ${lesson.estimated_minutes || 50} 分钟</span>
      ${(lesson.theme_tags || []).map(t => `<span class="badge matcha">${escapeHtml(t)}</span>`).join("")}
    `;
    document.getElementById("lesson-title").textContent = lesson.title;
    document.getElementById("lesson-subtitle").textContent = lesson.subtitle || "";

    const completeBtn = document.getElementById("btn-complete");
    const isDone = state.completedDays.has(lesson.day);
    completeBtn.classList.toggle("completed", isDone);
    completeBtn.textContent = isDone ? "✓ 今日已完成" : "✓ 标记今日完成";

    renderReviewPanel(lesson);
    renderVocabPanel(lesson);
    renderGrammarPanel(lesson);
    renderDialoguePanel(lesson);
    renderFlashcardsPanel(lesson);
    renderQuizPanel(lesson);
    bindAudioButtons(document);

    const idx = state.lessons.findIndex(l => l.day === lesson.day);
    document.getElementById("btn-prev-day").disabled = idx <= 0;
    document.getElementById("btn-next-day").disabled = idx >= state.lessons.length - 1;
  }

  function bindGlobalEvents() {
    document.getElementById("toggle-romaji").addEventListener("change", (e) => {
      state.showRomaji = e.target.checked;
      saveState();
      applyDisplayToggles();
    });
    document.getElementById("toggle-furigana").addEventListener("change", (e) => {
      state.showFurigana = e.target.checked;
      saveState();
      applyDisplayToggles();
    });
    document.getElementById("toggle-pitch").addEventListener("change", (e) => {
      state.showPitch = e.target.checked;
      saveState();
      applyDisplayToggles();
    });
    document.getElementById("btn-speed").addEventListener("click", () => {
      state.speechRate = state.speechRate === 1.0 ? 0.75 : 1.0;
      saveState();
      applyDisplayToggles();
    });
    document.getElementById("btn-complete").addEventListener("click", () => {
      if (state.completedDays.has(state.currentDay)) {
        state.completedDays.delete(state.currentDay);
      } else {
        state.completedDays.add(state.currentDay);
      }
      saveState();
      renderAll();
    });

    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.activeTab = btn.dataset.tab;
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.toggle("active", p.id === `panel-${state.activeTab}`));
      });
    });

    document.getElementById("level-filter").addEventListener("change", renderSidebar);

    document.getElementById("btn-prev-day").addEventListener("click", () => {
      const idx = state.lessons.findIndex(l => l.day === state.currentDay);
      if (idx > 0) {
        state.currentDay = state.lessons[idx - 1].day;
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("btn-next-day").addEventListener("click", () => {
      const idx = state.lessons.findIndex(l => l.day === state.currentDay);
      if (idx >= 0 && idx < state.lessons.length - 1) {
        state.currentDay = state.lessons[idx + 1].day;
        state.flashcardIdx = 0;
        state.flashcardFlipped = false;
        saveState();
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
      const sb = document.getElementById("sidebar");
      const bd = document.getElementById("sidebar-backdrop");
      const opening = !sb.classList.contains("open");
      sb.classList.toggle("open", opening);
      if (bd) bd.classList.toggle("open", opening);
    });

    const backdropEl = document.getElementById("sidebar-backdrop");
    if (backdropEl) {
      backdropEl.addEventListener("click", () => {
        document.getElementById("sidebar").classList.remove("open");
        backdropEl.classList.remove("open");
      });
    }

    document.getElementById("btn-export-progress").addEventListener("click", () => {
      const payload = {
        current_day: state.currentDay,
        completed_days: Array.from(state.completedDays).sort((a, b) => a - b),
        paused: false,
        settings: {
          show_romaji: state.showRomaji,
          show_furigana: state.showFurigana,
          show_pitch: state.showPitch,
          speech_rate: state.speechRate
        }
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("input-import-progress").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (data.current_day) state.currentDay = data.current_day;
          if (Array.isArray(data.completed_days)) state.completedDays = new Set(data.completed_days);
          saveState();
          renderAll();
          alert("进度导入成功！");
        } catch (err) {
          alert("无法解析 progress.json：" + err.message);
        }
      };
      reader.readAsText(file, "utf-8");
    });
  }

  function loadLessonScriptsAndInit() {
    loadState();
    bindGlobalEvents();

    const files = (window.JP_MANIFEST && Array.isArray(window.JP_MANIFEST.lesson_scripts))
      ? window.JP_MANIFEST.lesson_scripts
      : [];

    if (!files.length) {
      state.lessons = (window.JP_LESSONS || []).sort((a, b) => a.day - b.day);
      renderAll();
      return;
    }

    let loaded = 0;
    files.forEach(src => {
      const s = document.createElement("script");
      s.src = `../${src}`;
      s.onload = s.onerror = () => {
        loaded++;
        if (loaded === files.length) {
          state.lessons = (window.JP_LESSONS || []).sort((a, b) => a.day - b.day);
          renderAll();
        }
      };
      document.body.appendChild(s);
    });
  }

  window.addEventListener("DOMContentLoaded", loadLessonScriptsAndInit);
})();
