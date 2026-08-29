const lessons = [
  {
    title: "Подключение и первый звук", short: "SETUP / MIDI", time: "35 МИН", goal: "ПОЛУЧИТЬ MIDI-СИГНАЛ",
    intro: "Настроим Live и MiniLab 3 так, чтобы клавиши, пэды и энкодеры стали продолжением рук. В конце главы ты запишешь и исправишь свой первый MIDI-клип.",
    body: `<h3>01. Подключи систему</h3><p>Подключи MiniLab 3 напрямую по USB. Открой <strong>Live → Settings → Link, Tempo & MIDI</strong>. В секции Control Surface выбери <strong>MiniLab 3</strong>, а во входах включи Track и Remote.</p>
      <ol class="steps"><li><span><b>Создай Live Set</b> и сразу сохрани его как <strong>ONE_TRACK_01.als</strong>. Включи частоту 44.1 kHz и Buffer Size 128–256 samples.</span></li><li><span><b>Добавь MIDI Track</b> сочетанием Cmd/Ctrl + Shift + T. Перетащи на неё Drift или Analog из Instruments.</span></li><li><span><b>Arm</b> дорожку, сыграй несколько клавиш. Индикатор MIDI в правом верхнем углу Live должен мигать.</span></li><li><span><b>Запиши 4 такта</b> под метроном. Выдели ноты и нажми Cmd/Ctrl + U для квантизации.</span></li></ol>
      <div class="callout"><span>ЕСЛИ НЕТ ЗВУКА</span>Проверь Audio Output Device, активность дорожки, Monitor: Auto и громкость инструмента. MIDI передаёт команды, но не звук — его создаёт инструмент внутри Live.</div>
      <div class="shortcut-grid"><div>Новая MIDI-дорожка <kbd>⇧⌘T</kbd></div><div>Квантизация <kbd>⌘U</kbd></div><div>Arm выбранной дорожки <kbd>C</kbd></div><div>Метроном <kbd>⇧⌘M</kbd></div></div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 01</span><b>10 МИН</b></div><h4>Запиши четыре дубля</h4><p>Один — клавишами, один — пэдами, один с модуляцией, один с разной силой нажатия. Оставь лучший, остальные удали.</p></div>`
  },
  {
    title: "Ритм, грув и Drum Rack", short: "DRUMS / GROOVE", time: "50 МИН", goal: "СОБРАТЬ 8-ТАКТОВЫЙ ГРУВ",
    intro: "Соберём пульс трека: прямую бочку, хлопок, хай-хэты и перкуссию. Пэды MiniLab превратятся в компактную драм-машину.",
    body: `<h3>02. Каркас грува</h3><p>Создай MIDI-дорожку с <strong>Drum Rack</strong>. Найди короткие сухие сэмплы: kick, clap, closed hat и percussion. Для первой работы важнее совместимость звуков, чем их количество.</p>
      <ol class="steps"><li><span><b>Kick:</b> поставь ноту на каждую четверть — шаги 1, 5, 9, 13.</span></li><li><span><b>Clap:</b> добавь на вторую и четвёртую долю — шаги 5 и 13.</span></li><li><span><b>Closed hat:</b> поставь между бочками. Уменьши velocity каждого второго хэта.</span></li><li><span><b>Percussion:</b> запиши руками на пэдах, затем квантируй на 80%, сохранив живое смещение.</span></li></ol>
      <div class="callout"><span>ГРУВ, А НЕ ГРОМКОСТЬ</span>Опусти все фейдеры. Бочка может пиковать около −10 dBFS, мастер — оставаться ниже −6 dBFS. Запас громкости пригодится при сведении.</div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 02</span><b>20 МИН</b></div><h4>Сделай две вариации</h4><p>В такте 4 убери один kick, в такте 8 добавь короткий fill. Переключай клипы пэдами и выбери тот, от которого хочется двигаться.</p></div>`
  },
  {
    title: "Бас и связь с бочкой", short: "BASS / POCKET", time: "55 МИН", goal: "НАПИСАТЬ БАСОВЫЙ ХУК",
    intro: "Построим упругий бас на нотах A, C, E и G. Научимся оставлять место бочке и управлять динамикой через sidechain.",
    body: `<h3>03. Низ — это диалог</h3><p>Загрузи <strong>Drift</strong>: Osc 1 Saw, короткий Decay, фильтр Low-pass. Играй в октавах A1–A2. Бас не обязан звучать одновременно с каждой бочкой.</p>
      <ol class="steps"><li><span>Создай клип 2 такта и включи <b>Scale → A Minor</b> в MIDI Editor.</span></li><li><span>Начни с ритма: короткие ноты между ударами kick. Затем выбери высоты A, C, E или G.</span></li><li><span>Добавь <b>Compressor</b>, включи Sidechain, Audio From → Kick. Настрой 2–4 dB подавления.</span></li><li><span>Проверь в моно и с выключенной бочкой. У баса должен быть собственный узнаваемый ритм.</span></li></ol>
      <div class="callout"><span>ПРАВИЛО ОКТАВЫ</span>Если бас теряется на маленьких колонках, дублируй характер верхними гармониками через Saturator, а не просто прибавляй sub-низ.</div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 03</span><b>25 МИН</b></div><h4>Сыграй, затем сократи</h4><p>Запиши бас руками 8 тактов. Удали треть нот. Лучший басовый рисунок почти всегда проще первого дубля.</p></div>`
  },
  {
    title: "Аккорды и музыкальная идея", short: "CHORDS / HARMONY", time: "60 МИН", goal: "СОЗДАТЬ 8-ТАКТОВУЮ ПЕТЛЮ",
    intro: "Напишем гармоническую основу без сложной теории: четыре аккорда, правильные обращения и одна эмоциональная нота сверху.",
    body: `<h3>04. Гармония A minor</h3><p>Используй прогрессию <strong>Am — F — C — G</strong>. Ноты: A-C-E, F-A-C, C-E-G, G-B-D. Сдвигай отдельные ноты на октаву, чтобы переходы были плавными.</p>
      <ol class="steps"><li><span>Загрузи мягкий pad или Analog. Запиши каждый аккорд длиной 2 такта.</span></li><li><span>Сделай второй слой: pluck играет те же аккорды короткими off-beat нотами.</span></li><li><span>На MiniLab назначь Encoder 1 на Filter Frequency, Encoder 2 на Reverb Dry/Wet.</span></li><li><span>Запиши автоматизацию фильтра в отдельном дубле, двигая энкодер медленно.</span></li></ol>
      <div class="callout"><span>МУЗЫКАЛЬНАЯ ПРОВЕРКА</span>Петля должна работать на одном piano-пресете. Если эмоция появляется только из-за эффектов, вернись к нотам и ритму.</div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 04</span><b>25 МИН</b></div><h4>Оставь один мотив</h4><p>Над аккордами сыграй ноты E–G–A–C. Напой результат. Выбери фразу из 3–5 нот, которую можно повторить через минуту по памяти.</p></div>`
  },
  {
    title: "Саунд-дизайн и пространство", short: "SOUND / FX", time: "55 МИН", goal: "СОБРАТЬ СОБСТВЕННЫЙ ЗВУК",
    intro: "Превратим стандартные пресеты в цельную палитру трека и разберём, когда нужны EQ, delay, reverb и saturation.",
    body: `<h3>05. Один звук — одна функция</h3><p>Оставь 6–8 ключевых дорожек. Для каждого звука ответь: он даёт удар, тело, движение или пространство? Если функция неясна — выключи его.</p>
      <ol class="steps"><li><span><b>Pluck:</b> короткий decay, low-pass, немного chorus и ping-pong delay 3/16.</span></li><li><span><b>Pad:</b> медленная атака, high-pass до 150–250 Hz, reverb через Return Track.</span></li><li><span><b>Lead:</b> моно, glide 60–100 ms, automation cutoff в кульминации.</span></li><li><span><b>FX:</b> reverse cymbal перед секциями и короткий impact на первой доле.</span></li></ol>
      <div class="callout"><span>RETURN TRACKS</span>Создай два общих возврата: A — Short Room, B — Long Hall. Так пространство станет единым, а проект — легче для процессора.</div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 05</span><b>20 МИН</b></div><h4>Сохрани Instrument Rack</h4><p>Собери Macro: Brightness, Movement, Space, Character. Сохрани Rack как OT_PLUCK_01 — это первый звук твоей личной библиотеки.</p></div>`
  },
  {
    title: "Аранжировка без тупика", short: "ARRANGEMENT", time: "70 МИН", goal: "РАЗЛОЖИТЬ ТРЕК НА 112 ТАКТОВ",
    intro: "Развернём удачную петлю в историю. Энергия будет меняться через плотность, регистр, автоматизацию и переходы.",
    body: `<h3>06. От лупа к форме</h3><p>Перейди из Session View в Arrangement View клавишей Tab. Запиши запуск сцен или скопируй клипы вручную. Цель — быстро получить весь скелет, не полируя переходы.</p>
      <div class="track-map"><div class="track-row"><span>INTRO · 16</span><div class="clip-lane"><i style="width:100%;background:#b8ff34"></i></div></div><div class="track-row"><span>GROOVE · 16</span><div class="clip-lane"><i style="width:100%;background:#ff7958"></i></div></div><div class="track-row"><span>DROP · 32</span><div class="clip-lane"><i style="width:100%;background:#64b5ff"></i></div></div><div class="track-row"><span>BREAK · 16</span><div class="clip-lane"><i style="width:100%;background:#c291ff"></i></div></div><div class="track-row"><span>FINAL+OUT · 32</span><div class="clip-lane"><i style="width:100%;background:#ffd66b"></i></div></div></div>
      <ol class="steps"><li><span><b>Intro:</b> kick, texture, filtered chords. Добавляй элемент каждые 8 тактов.</span></li><li><span><b>Drop 1:</b> весь groove, бас и hook. В 8-м такте сделай микро-паузу.</span></li><li><span><b>Break:</b> убери kick и sub, оставь гармонию и автоматизацию пространства.</span></li><li><span><b>Final:</b> верни hook в верхней октаве, добавь ride. В outro постепенно убирай слои.</span></li></ol>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 06</span><b>35 МИН</b></div><h4>Сделай «серую» аранжировку</h4><p>Разложи все 112 тактов за один подход. Не выбирай новые звуки и не своди. Экспортируй первую версию и прослушай на прогулке.</p></div>`
  },
  {
    title: "Сведение и автоматизация", short: "MIX / MOTION", time: "75 МИН", goal: "ПОЛУЧИТЬ ЧИСТЫЙ ПРЕМАСТЕР",
    intro: "Сделаем трек читаемым на разной акустике: баланс, панорама, частоты, динамика и движение без магических цепочек плагинов.",
    body: `<h3>07. Сведение начинается с фейдеров</h3><p>Сохрани новую версию <strong>ONE_TRACK_MIX_01.als</strong>. Выключи все эффекты на мастере. Установи громкость мониторов тихо и собери баланс от kick + bass.</p>
      <ol class="steps"><li><span><b>Баланс:</b> по очереди добавляй drums, harmony, lead, FX. Мастер не должен клиповать.</span></li><li><span><b>EQ:</b> убирай ненужный низ у pad, FX и lead. Не режь частоты только потому, что так принято.</span></li><li><span><b>Стерео:</b> kick, bass и главный lead держи ближе к центру. Ширину отдавай hats, pad и return-эффектам.</span></li><li><span><b>Automation:</b> громкость, фильтр и sends должны вести слушателя между секциями.</span></li></ol>
      <div class="callout"><span>ТРИ ПРОВЕРКИ</span>Послушай очень тихо, в моно и без сабвуфера. Затем сравни с референсом на одинаковой воспринимаемой громкости.</div>
      <div class="exercise"><div class="exercise-head"><span>ПРАКТИКА 07</span><b>30 МИН</b></div><h4>Сделай три экспорта</h4><p>Версии A, B и C отличаются только громкостью баса и lead. Послушай на наушниках, ноутбуке и телефоне, затем выбери одну.</p></div>`
  },
  {
    title: "Финиш, экспорт и следующий трек", short: "EXPORT / RELEASE", time: "45 МИН", goal: "ЭКСПОРТИРОВАТЬ ГОТОВЫЙ ТРЕК",
    intro: "Закроем проект как музыкант: финальная проверка, лёгкий мастер, корректный экспорт и честный разбор результата.",
    body: `<h3>08. Done is a sound</h3><p>Убери всё, что не улучшает трек. Оставь 2–3 секунды тишины до первого события и хвост эффектов после последнего. Проверь отсутствие красных индикаторов.</p>
      <ol class="steps"><li><span>На мастер добавь очень лёгкий <b>Glue Compressor</b>: 1–2 dB gain reduction максимум.</span></li><li><span>Добавь <b>Limiter</b>, Ceiling −1 dB. Не гонись за громкостью: ясность важнее.</span></li><li><span>Export Audio/Video: WAV, 24-bit, 44.1 kHz, Normalize Off, Dither Off.</span></li><li><span>Экспортируй также MP3 320 kbps и отдельный premaster без limiter для будущего мастеринга.</span></li></ol>
      <div class="shortcut-grid"><div>Полный экран <kbd>⇧⌘F</kbd></div><div>Экспорт <kbd>⇧⌘R</kbd></div><div>Сохранить копию <kbd>⇧⌘S</kbd></div><div>Собрать проект <kbd>Collect All</kbd></div></div>
      <div class="callout"><span>РИТУАЛ ЗАВЕРШЕНИЯ</span>Запиши три пункта: что удалось, что мешало, чему посвятишь следующий трек. Не исправляй эту работу бесконечно — законченность тоже навык.</div>
      <div class="exercise"><div class="exercise-head"><span>ФИНАЛЬНАЯ ПРАКТИКА</span><b>ГОТОВО</b></div><h4>ONE_TRACK_FINAL.wav</h4><p>Поставь дату в имени файла, добавь автора и BPM. Отправь трек одному человеку с конкретным вопросом: «Где потерялось внимание?»</p></div>`
  }
];

let current = Number(localStorage.getItem("ot-current") || 0);
let completed = JSON.parse(localStorage.getItem("ot-completed") || "[]");
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const showToast = (text) => { const t=$("#toast"); t.textContent=text; t.classList.add("show"); clearTimeout(showToast.timer); showToast.timer=setTimeout(()=>t.classList.remove("show"),1900); };

function renderNav(){
  $("#moduleList").innerHTML = lessons.map((l,i)=>`<button class="module-button ${i===current?"active":""} ${completed.includes(i)?"done":""}" data-module="${i}"><span class="module-number">${String(i+1).padStart(2,"0")}</span><span class="module-copy"><strong>${l.title}</strong><small>${l.short}</small></span><span class="module-state">${completed.includes(i)?"✓":""}</span></button>`).join("");
  $$('[data-module]').forEach(b=>b.onclick=()=>{current=Number(b.dataset.module);renderLesson();});
  const n=completed.length; $("#progressText").textContent=`${n} / 8`; $("#progressBar").style.width=`${n/8*100}%`;
}
function renderLesson(){
  const l=lessons[current], n=String(current+1).padStart(2,"0");
  $("#chapterLabel").textContent=`ГЛАВА ${n}`; $("#lessonTime").textContent=l.time; $("#lessonCount").textContent=`${n} / 08`; $("#lessonGoal").textContent=`ЦЕЛЬ: ${l.goal}`;
  $("#lessonContent").innerHTML=`<header class="lesson-hero"><span class="chapter-index">${n}</span><span class="lesson-kicker">МОДУЛЬ ${n} · ${l.short}</span><h2>${l.title}</h2><p>${l.intro}</p></header><div class="lesson-body">${l.body}</div>`;
  const done=completed.includes(current), btn=$("#completeLesson"); btn.classList.toggle("done",done); btn.innerHTML=done?"<span>✓</span> ГЛАВА ПРОЙДЕНА":"<span>○</span> ОТМЕТИТЬ ПРОЙДЕННЫМ";
  $("#prevLesson").disabled=current===0; $("#nextLesson").disabled=current===lessons.length-1; localStorage.setItem("ot-current",current); renderNav(); $("#lessonContent").scrollTop=0;
}
$("#prevLesson").onclick=()=>{if(current>0){current--;renderLesson();}}; $("#nextLesson").onclick=()=>{if(current<7){current++;renderLesson();}};
$("#completeLesson").onclick=()=>{ if(completed.includes(current)) completed=completed.filter(x=>x!==current); else {completed.push(current);showToast(current===7?"Трек закончен. Это только начало.":"Глава отмечена как пройденная");} localStorage.setItem("ot-completed",JSON.stringify(completed)); renderLesson(); };

const notes=[60,61,62,63,64,65,66,67,68,69,70,71], noteNames=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"], keyMap={a:60,w:61,s:62,e:63,d:64,f:65,t:66,g:67,y:68,h:69,u:70,j:71,k:72};
function buildKeys(){ $("#miniKeyboard").innerHTML=notes.map(n=>`<button class="key ${[1,3,6,8,10].includes(n%12)?"black":""}" data-note="${n}" aria-label="${noteNames[n%12]}"></button>`).join(""); $$('.key').forEach(k=>{k.onpointerdown=()=>playNote(Number(k.dataset.note));k.onpointerup=()=>releaseNote(Number(k.dataset.note));}); }
let audioCtx;
function audio(){return audioCtx||(audioCtx=new(window.AudioContext||window.webkitAudioContext)())} const voices=new Map();
function playNote(note,velocity=0.75){if(voices.has(note))return;const ctx=audio(),osc=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();osc.type="sawtooth";osc.frequency.value=440*Math.pow(2,(note-69)/12);filter.type="lowpass";filter.frequency.value=950;gain.gain.setValueAtTime(0,ctx.currentTime);gain.gain.linearRampToValueAtTime(.12*velocity,ctx.currentTime+.015);osc.connect(filter).connect(gain).connect(ctx.destination);osc.start();voices.set(note,{osc,gain});$(`[data-note="${Math.min(71,Math.max(60,note))}"]`)?.classList.add("active");$("#lastNote").textContent=`${noteNames[note%12]}${Math.floor(note/12)-1} · ${note}`;}
function releaseNote(note){const v=voices.get(note);if(!v)return;v.gain.gain.exponentialRampToValueAtTime(.001,audio().currentTime+.15);v.osc.stop(audio().currentTime+.16);voices.delete(note);$(`[data-note="${Math.min(71,Math.max(60,note))}"]`)?.classList.remove("active");}
document.addEventListener("keydown",e=>{if(keyMap[e.key]!==undefined&&!e.repeat)playNote(keyMap[e.key]);});document.addEventListener("keyup",e=>{if(keyMap[e.key]!==undefined)releaseNote(keyMap[e.key]);});
async function initMidi(){if(!navigator.requestMIDIAccess)return;try{const access=await navigator.requestMIDIAccess();const connect=()=>{const inputs=[...access.inputs.values()];$("#midiStatus").classList.toggle("online",inputs.length>0);$("#midiStatus").innerHTML=`<i></i> MIDI: ${inputs.length?inputs[0].name:"НЕ ПОДКЛЮЧЕНА"}`;inputs.forEach(input=>input.onmidimessage=({data})=>{const [cmd,note,vel]=data;if((cmd&0xf0)===0x90&&vel>0)playNote(note,vel/127);else if((cmd&0xf0)===0x80||((cmd&0xf0)===0x90&&vel===0))releaseNote(note);});};connect();access.onstatechange=connect;}catch{showToast("MIDI-доступ недоступен в этом браузере");}}

const drums=[{name:"K",color:"#b8ff34",freq:62},{name:"C",color:"#ff7958",freq:180},{name:"H",color:"#64b5ff",freq:5200},{name:"P",color:"#c291ff",freq:420}];let pattern=drums.map(()=>Array(8).fill(false)),seqTimer=null,seqStep=0;
function renderSeq(){$("#sequencer").innerHTML=drums.map((d,r)=>`<span class="seq-label">${d.name}</span>${pattern[r].map((on,c)=>`<button class="step ${on?"active":""}" style="--step-color:${d.color}" data-row="${r}" data-col="${c}" aria-label="${d.name} шаг ${c+1}"></button>`).join("")}`).join("");$$('.step').forEach(s=>s.onclick=()=>{pattern[+s.dataset.row][+s.dataset.col]=!pattern[+s.dataset.row][+s.dataset.col];renderSeq();});}
function hit(d,row){const ctx=audio(),o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(d.freq,ctx.currentTime);if(row===0)o.frequency.exponentialRampToValueAtTime(35,ctx.currentTime+.12);o.type=row===2?"square":"triangle";g.gain.setValueAtTime(row===2?.025:.1,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+(row===2?.045:.15));o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.16);}
function tick(){ $$('.step').forEach(s=>s.classList.toggle("playhead",+s.dataset.col===seqStep));pattern.forEach((row,r)=>{if(row[seqStep])hit(drums[r],r)});$("#stepReadout").textContent=`STEP ${seqStep+1}`;seqStep=(seqStep+1)%8; }
function toggleSeq(){if(seqTimer){clearInterval(seqTimer);seqTimer=null;$("#seqPlay").textContent="▶ PLAY";$("#stepReadout").textContent="STOP";$$('.step').forEach(s=>s.classList.remove("playhead"));}else{audio();tick();seqTimer=setInterval(tick,60000/122/2);$("#seqPlay").textContent="■ STOP";}}
$("#seqPlay").onclick=toggleSeq;$("#demoPlay").onclick=function(){toggleSeq();this.classList.toggle("active",!!seqTimer)};$("#seqClear").onclick=()=>{pattern=drums.map(()=>Array(8).fill(false));renderSeq();};$("#seqPreset").onclick=()=>{pattern=[[1,0,1,0,1,0,1,0],[0,0,1,0,0,0,1,0],[0,1,0,1,0,1,0,1],[0,0,0,1,0,0,1,0]].map(r=>r.map(Boolean));renderSeq();showToast("House-паттерн загружен");};
$$('[data-setup]').forEach(i=>{i.checked=localStorage.getItem(`ot-${i.dataset.setup}`)==="1";i.onchange=()=>localStorage.setItem(`ot-${i.dataset.setup}`,i.checked?"1":"0")});
$("#themePulse").onclick=()=>{document.body.classList.add("pulse");setTimeout(()=>document.body.classList.remove("pulse"),500)};
$("#downloadPlan").onclick=()=>{const text=`ONE TRACK — MELODIC HOUSE\n122 BPM · A MINOR · 4/4\n\n01 INTRO — 16 тактов\n02 GROOVE — 16 тактов\n03 DROP — 32 такта\n04 BREAK — 16 тактов\n05 FINAL DROP — 24 такта\n06 OUTRO — 8 тактов\n\nДорожки: Kick, Clap, Hats, Perc, Bass, Chords, Pluck, Lead, FX\nЭкспорт: WAV · 24-bit · 44.1 kHz · -1 dB ceiling`;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain"}));a.download="one-track-plan.txt";a.click();URL.revokeObjectURL(a.href);showToast("План трека скачан");};
buildKeys();renderSeq();renderLesson();initMidi();
