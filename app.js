// =========================================================
// Интерактивная логика портала, симулятор Scratch и экспорт Word
// =========================================================

const currentYear = new Date().getFullYear();
document.getElementById('cert-year').textContent = currentYear + ' г.';
document.getElementById('footer-year').textContent = currentYear;

let currentLang = 'ru';
let stars = 0;
let selectedFileName = '';
let sorterIdx = 0;
let sorterCompleted = false;

function addStars(n) {
    stars = Math.min(25, stars + n);
    document.getElementById('star-count').textContent = stars;
    document.getElementById('cert-stars').textContent = stars + ' ★';
}

function syncCertName() {
    const name = document.getElementById('student-name').value.trim();
    const cls = document.getElementById('student-class').value;
    document.getElementById('cert-name-val').textContent = name || (currentLang === 'ru' ? 'Юный Изобретатель' : 'Жас Өнертапқыш');
    document.getElementById('cert-class-val').textContent = cls;
}

function selectAvatar(btn, emoji) {
    document.querySelectorAll('.avatar-btn').forEach(b => {
        b.classList.remove('bg-cyan-500/20', 'border-2', 'border-cyan-400');
        b.classList.add('bg-slate-950', 'border', 'border-slate-700');
    });
    btn.classList.remove('bg-slate-950', 'border', 'border-slate-700');
    btn.classList.add('bg-cyan-500/20', 'border-2', 'border-cyan-400');
    document.getElementById('cert-avatar').textContent = emoji;
}

function speakText(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = currentLang === 'ru' ? 'ru-RU' : 'kk-KZ';
        window.speechSynthesis.speak(u);
    }
}

function renderDevices() {
    const grid = document.getElementById('devices-grid');
    grid.innerHTML = devices.map(d => {
        const title = currentLang === 'ru' ? d.ru : d.kz;
        const desc = currentLang === 'ru' ? d.descRu : d.descKz;
        const tag = d.type === 'in'
            ? (currentLang === 'ru' ? 'ВВОД' : 'ЕНГІЗУ')
            : (currentLang === 'ru' ? 'ВЫВОД' : 'ШЫҒАРУ');
        const tagColor = d.type === 'in'
            ? 'text-cyan-300 bg-cyan-500/15 border-cyan-400/40'
            : 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/40';
        return `
            <div onclick="speakText('${title}. ${desc}')" class="cyber-card rounded-xl p-3.5 cursor-pointer flex flex-col justify-between">
                <div class="flex items-start justify-between">
                    <span class="text-3xl">${d.icon}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded border ${tagColor}">${tag}</span>
                </div>
                <div class="mt-2">
                    <div class="font-bold text-sm text-white">${title}</div>
                    <p class="text-[11px] text-slate-400 mt-0.5 leading-snug">${desc}</p>
                </div>
            </div>
        `;
    }).join('');
}

function updateSorterUI() {
    const d = devices[sorterIdx];
    document.getElementById('sorter-icon').textContent = d.icon;
    document.getElementById('sorter-name').textContent = currentLang === 'ru' ? d.ru : d.kz;
    document.getElementById('sorter-progress').textContent = currentLang === 'ru'
        ? `Устройство ${sorterIdx + 1} из ${devices.length}`
        : `Құрылғы ${sorterIdx + 1} / ${devices.length}`;
}

function answerSorter(choice) {
    const d = devices[sorterIdx];
    if (d.type === choice) {
        if (!sorterCompleted) addStars(1);
        sorterIdx++;
        if (sorterIdx >= devices.length) {
            sorterCompleted = true;
            sorterIdx = 0;
            confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
            alert(currentLang === 'ru' ? 'Отлично! Все 10 устройств определены верно!' : 'Тамаша! Барлық 10 құрылғы дұрыс анықталды!');
        }
        updateSorterUI();
    } else {
        alert(currentLang === 'ru' ? 'Попробуй ещё раз! Подумай, информация идёт В компьютер или ИЗ компьютера?' : 'Қайталап көр! Ақпарат компьютерге ЕНЕ ме әлде ШЫҒА ма?');
    }
}

function resetSorter() {
    sorterIdx = 0;
    updateSorterUI();
}

function renderSafety() {
    const grid = document.getElementById('safety-grid');
    grid.innerHTML = safetyCards.map(c => `
        <div class="cyber-card rounded-xl p-5 space-y-2">
            <div class="text-3xl">${c.icon}</div>
            <h4 class="font-bold text-base text-fuchsia-300">${currentLang === 'ru' ? c.ruT : c.kzT}</h4>
            <p class="text-xs sm:text-sm text-slate-300 leading-relaxed">${currentLang === 'ru' ? c.ruD : c.kzD}</p>
        </div>
    `).join('');
}

function loadMission(num) {
    [1, 2, 3].forEach(i => {
        const b = document.getElementById('m-tab-' + i);
        b.className = i === num
            ? 'px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs'
            : 'px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 font-bold text-xs';
    });
    const actor = document.getElementById('sprite-actor');
    const target = document.getElementById('stage-target');
    const status = document.getElementById('stage-status');
    const blocks = document.getElementById('mission-blocks');
    actor.style.transform = 'translate(-48px, 0px)';

    if (num === 1) {
        document.getElementById('mission-title').textContent = currentLang === 'ru' ? 'Миссия 1: Сбор энерго-звёзд с помощью цикла' : '1-миссия: Цикл көмегімен жұлдыздарды жинау';
        document.getElementById('mission-desc').textContent = currentLang === 'ru' ? 'Нажми на блок «Повторить 4 раза», чтобы дрон-кот собрал звёзды.' : 'Жұлдыздарды жинау үшін «4 рет қайталау» блогын бас.';
        target.textContent = '⭐⭐⭐';
        blocks.innerHTML = `<div onclick="runMission(1)" class="scratch-block bg-amber-500 text-slate-950"><i class="fa-solid fa-rotate-right mr-2"></i>Повторить 4 раза → Идти 30 шагов</div>`;
    } else if (num === 2) {
        document.getElementById('mission-title').textContent = currentLang === 'ru' ? 'Миссия 2: Обход метеорита по условию' : '2-миссия: Шарт бойынша метеоритті айналып өту';
        document.getElementById('mission-desc').textContent = currentLang === 'ru' ? 'Нажми на блок ветвления «Если касается метеорита», чтобы облететь угрозу.' : 'Қауіпті айналып өту үшін «Егер метеоритке тисе» блогын бас.';
        target.textContent = '☄️';
        blocks.innerHTML = `<div onclick="runMission(2)" class="scratch-block bg-orange-500 text-white"><i class="fa-solid fa-code-branch mr-2"></i>Если &lt;касается ☄️&gt;, то подпрыгнуть вверх (Y +50)</div>`;
    } else {
        document.getElementById('mission-title').textContent = currentLang === 'ru' ? 'Миссия 3: Телепорт по координатам X, Y' : '3-миссия: X, Y координаттары бойынша телепорт';
        document.getElementById('mission-desc').textContent = currentLang === 'ru' ? 'Нажми на блок координат, чтобы переместить спрайт к кристаллу и получить +10 очков.' : 'Спрайтты кристаллға жылжытып +10 ұпай алу үшін координаттар блогын бас.';
        target.textContent = '💎';
        blocks.innerHTML = `<div onclick="runMission(3)" class="scratch-block bg-sky-500 text-white"><i class="fa-solid fa-location-crosshairs mr-2"></i>Перейти в X: 65, Y: -10 и Изменить [Очки] на 10</div>`;
    }
    status.textContent = currentLang === 'ru' ? 'Ожидание запуска блока...' : 'Блокты іске қосуды күтуде...';
}

function runMission(num) {
    const actor = document.getElementById('sprite-actor');
    const status = document.getElementById('stage-status');
    const vars = document.getElementById('stage-vars');
    if (num === 1) {
        actor.style.transform = 'translate(55px, 0px)';
        vars.textContent = 'Очки: 3 | X: 55, Y: 0';
        status.textContent = 'Миссия 1 выполнена! Цикл сработал (+1 ★)';
    } else if (num === 2) {
        actor.style.transform = 'translate(50px, -45px)';
        vars.textContent = 'Очки: 5 | X: 50, Y: 45';
        status.textContent = 'Миссия 2 выполнена! Метеорит пройден (+1 ★)';
    } else {
        actor.style.transform = 'translate(65px, 10px)';
        vars.textContent = 'Очки: 10 | X: 65, Y: -10';
        status.textContent = 'Миссия 3 выполнена! Координаты точны (+1 ★)';
    }
    addStars(1);
}

function renderScratchPracticals() {
    const box = document.getElementById('scratch-practicals-list');
    box.innerHTML = scratchPracticals.map(p => {
        const title = currentLang === 'ru' ? p.titleRu : p.titleKz;
        const goal = currentLang === 'ru' ? p.goalRu : p.goalKz;
        const steps = currentLang === 'ru' ? p.stepsRu : p.stepsKz;
        return `
            <div class="cyber-card rounded-xl p-5 flex flex-col justify-between space-y-3">
                <div class="space-y-2">
                    <span class="text-[11px] font-cyber px-2.5 py-0.5 rounded bg-amber-500/20 border border-amber-400/50 text-amber-300">${p.num}</span>
                    <h5 class="font-bold text-base text-white">${title}</h5>
                    <p class="text-xs text-cyan-300"><strong>Цель:</strong> ${goal}</p>
                    <ol class="list-decimal list-inside text-xs text-slate-300 space-y-1.5 pt-1">
                        ${steps.map(s => `<li>${s}</li>`).join('')}
                    </ol>
                </div>
                <a href="https://scratch.mit.edu/projects/editor/" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center w-full py-2 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold transition">
                    <i class="fa-solid fa-play mr-1.5"></i>Выполнить в Scratch Online
                </a>
            </div>
        `;
    }).join('');
}

function saveTeacherEmail() {
    localStorage.setItem('cyber_teacher_email', document.getElementById('teacher-email').value.trim());
}

function handleFileSelect(input) {
    if (input.files && input.files[0]) {
        selectedFileName = input.files[0].name;
        document.getElementById('file-label-title').textContent = 'Файл прикреплён: ' + selectedFileName;
        document.getElementById('file-label-sub').textContent = 'Размер: ' + Math.round(input.files[0].size / 1024) + ' КБ • Готов к отправке';
        document.getElementById('drop-zone').classList.add('border-emerald-400', 'bg-emerald-950/20');
    }
}

function buildHomeworkText() {
    const stName = document.getElementById('student-name').value.trim() || 'Ученик 2 класса';
    const stClass = document.getElementById('student-class').value;
    const task = document.getElementById('hw-task-select').value;
    const comment = document.getElementById('hw-comment').value.trim();
    const fileInfo = selectedFileName ? selectedFileName : 'Файл не прикреплён (не забудьте прикрепить .sb3 в письме!)';
    return `Здравствуйте!

Ученик(ца): ${stName} (${stClass} класс)
Выполненная работа: ${task}
Набрано звёзд на портале: ${stars} / 25
Прикреплённый файл проекта: ${fileInfo}
Комментарий: ${comment || 'Без комментариев'}

Отправлено с образовательного портала «КиберАкадемия Юных Изобретателей».`;
}

function sendHomeworkEmail() {
    const email = document.getElementById('teacher-email').value.trim() || 'kassymovrakhimzhan@gmail.com';
    const stName = document.getElementById('student-name').value.trim() || 'Ученик 2 класса';
    const task = document.getElementById('hw-task-select').value;
    const subject = encodeURIComponent(`ДЗ по Цифровой грамотности: ${stName} — ${task}`);
    const body = encodeURIComponent(buildHomeworkText());
    const msg = document.getElementById('hw-status-msg');
    msg.textContent = selectedFileName
        ? `Открывается почтовый клиент для отправки на ${email}. Обязательно прикрепите выбранный файл «${selectedFileName}» к письму!`
        : `Открывается почтовый клиент для отправки на ${email}. Не забудьте вложить файл проекта (.sb3) перед отправкой!`;
    msg.classList.remove('hidden');
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
}

function copyHomeworkReport() {
    navigator.clipboard.writeText(buildHomeworkText());
    const msg = document.getElementById('hw-status-msg');
    msg.textContent = 'Текст отчёта о выполнении скопирован в буфер обмена!';
    msg.classList.remove('hidden');
}

function renderQuiz() {
    const box = document.getElementById('quiz-container');
    box.innerHTML = quizData.map((item, idx) => {
        const q = currentLang === 'ru' ? item.qRu : item.qKz;
        const opts = currentLang === 'ru' ? item.optsRu : item.optsKz;
        return `
            <div class="bg-slate-950/90 border border-slate-800 rounded-xl p-3.5 space-y-2">
                <p class="font-bold text-xs sm:text-sm text-white">${q}</p>
                <div class="grid sm:grid-cols-3 gap-2">
                    ${opts.map((o, oIdx) => `
                        <label class="flex items-center gap-2 text-xs text-slate-300 bg-slate-900 p-2 rounded-lg border border-slate-800 hover:border-cyan-400 cursor-pointer">
                            <input type="radio" name="q_${idx}" value="${oIdx}" class="accent-cyan-400">
                            <span>${o}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    }).join('');
}

function checkQuiz() {
    let score = 0;
    quizData.forEach((item, idx) => {
        const checked = document.querySelector(`input[name="q_${idx}"]:checked`);
        if (checked && parseInt(checked.value) === item.ans) score++;
    });
    document.getElementById('test-score-badge').textContent = `${score} / ${quizData.length}`;
    addStars(score);
    syncCertName();
    if (score >= 8) {
        confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
    alert(currentLang === 'ru'
        ? `Ваш результат: ${score} из ${quizData.length}! Именная Грамота обновлена справа.`
        : `Сіздің нәтижеңіз: ${score} / ${quizData.length}! Атаулы Мадақтама оң жақта жаңартылды.`);
}

function renderKtpTable() {
    const tbody = document.getElementById('ktp-tbody');
    let rowsHtml = ktpRows.map(r => `
        <tr class="hover:bg-slate-900/80 transition">
            <td class="p-3 border-r border-slate-800 font-bold text-center text-cyan-400">${r.n}</td>
            <td class="p-3 border-r border-slate-800 font-semibold text-white">${currentLang === 'ru' ? r.modRu : r.modKz}</td>
            <td class="p-3 border-r border-slate-800 text-slate-200">${currentLang === 'ru' ? r.topRu : r.topKz}</td>
            <td class="p-3 border-r border-slate-800 text-slate-300 text-xs">${currentLang === 'ru' ? r.goalRu : r.goalKz}</td>
            <td class="p-3 border-r border-slate-800 bg-cyan-950/30 text-cyan-100 text-xs font-medium">${currentLang === 'ru' ? r.pracRu : r.pracKz}</td>
            <td class="p-3 border-r border-slate-800 text-center font-bold text-white">${r.totH}</td>
            <td class="p-3 border-r border-slate-800 text-center text-amber-300 font-semibold">${r.thH}</td>
            <td class="p-3 border-r border-slate-800 text-center text-emerald-300 font-semibold">${r.prH}</td>
            <td class="p-3 text-center text-slate-500">___.___.20__</td>
        </tr>
    `).join('');

    rowsHtml += `
        <tr class="bg-slate-900 font-extrabold text-white border-t-2 border-cyan-500/50">
            <td colspan="5" class="p-3 text-right text-cyan-300">${currentLang === 'ru' ? 'ИТОГО ПО КУРСУ:' : 'КУРС БОЙЫНША БАРЛЫҒЫ:'}</td>
            <td class="p-3 text-center text-white">11 ч.</td>
            <td class="p-3 text-center text-amber-300">4 ч.</td>
            <td class="p-3 text-center text-emerald-300">7 ч.</td>
            <td class="p-3"></td>
        </tr>
    `;
    tbody.innerHTML = rowsHtml;
}

function openKtp() {
    document.getElementById('ktp-body').classList.remove('hidden');
}

function toggleKtpBody() {
    document.getElementById('ktp-body').classList.toggle('hidden');
}

function downloadKtpWord() {
    let tableRows = ktpRows.map(r => `
        <tr>
            <td style="text-align:center;">${r.n}</td>
            <td>${r.modRu}</td>
            <td>${r.topRu}</td>
            <td>${r.goalRu}</td>
            <td style="background:#f0f9ff;">${r.pracRu}</td>
            <td style="text-align:center;font-weight:bold;">${r.totH}</td>
            <td style="text-align:center;">${r.thH}</td>
            <td style="text-align:center;">${r.prH}</td>
            <td></td>
            <td></td>
        </tr>
    `).join('');

    const docHtml = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><meta charset='utf-8'><title>КТП КиберАкадемия 2 класс</title>
    <style>
        body { font-family: "Times New Roman", serif; font-size: 11pt; }
        table { border-collapse: collapse; width: 100%; margin-top: 10px; }
        th, td { border: 1px solid #000; padding: 5px; vertical-align: top; font-size: 10pt; }
        th { background-color: #e2e8f0; text-align: center; font-weight: bold; }
    </style>
    </head>
    <body>
        <p style="text-align:center;font-weight:bold;">МИНИСТЕРСТВО ПРОСВЕЩЕНИЯ РЕСПУБЛИКИ КАЗАХСТАН<br>ОБЩЕОБРАЗОВАТЕЛЬНАЯ ШКОЛА</p>
        <table style="border:none;">
            <tr>
                <td style="border:none;width:50%;"><strong>УТВЕРЖДАЮ</strong><br>Директор школы _________________<br>«___» ______________ 20___ г.</td>
                <td style="border:none;width:50%;text-align:right;"><strong>РАССМОТРЕНО</strong><br>на заседании МО учителей информатики<br>Протокол № ___ от «___» ________ 20___ г.<br>Руководитель МО _________________</td>
            </tr>
        </table>
        <h3 style="text-align:center;">КАЛЕНДАРНО-ТЕМАТИЧЕСКИЙ ПЛАН С ПРАКТИЧЕСКИМ МОДУЛЕМ<br>по образовательному веб-порталу «КиберАкадемия Юных Изобретателей»</h3>
        <p><strong>Предмет:</strong> Цифровая грамотность &nbsp;|&nbsp; <strong>Класс:</strong> 2 класс &nbsp;|&nbsp; <strong>Языки обучения:</strong> Русский / Казахский<br>
        <strong>Учитель:</strong> _______________________________________</p>
        <table>
            <thead>
                <tr>
                    <th>№ п/п</th>
                    <th>Раздел / Модуль веб-сайта</th>
                    <th>Тема занятия</th>
                    <th>Цели обучения (ГОСО РК)</th>
                    <th>Практика (отдельный блок заданий)</th>
                    <th>Всего часов</th>
                    <th>Теория (ч.)</th>
                    <th>Практика (ч.)</th>
                    <th>Дата по плану</th>
                    <th>Дата по факту</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
                <tr>
                    <td colspan="5" style="text-align:right;font-weight:bold;">ИТОГО ПО КУРСУ:</td>
                    <td style="text-align:center;font-weight:bold;">11 ч.</td>
                    <td style="text-align:center;font-weight:bold;">4 ч.</td>
                    <td style="text-align:center;font-weight:bold;">7 ч.</td>
                    <td></td>
                    <td></td>
                </tr>
            </tbody>
        </table>
    </body>
    </html>`;

    const blob = new Blob(['\ufeff', docHtml], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'КТП_с_практикой_КиберАкадемия_2_класс.doc';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function toggleLang() {
    currentLang = currentLang === 'ru' ? 'kz' : 'ru';
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[currentLang][key]) el.textContent = i18n[currentLang][key];
    });
    renderDevices();
    updateSorterUI();
    renderSafety();
    loadMission(1);
    renderScratchPracticals();
    renderQuiz();
    renderKtpTable();
    syncCertName();
}

// INIT
const savedEmail = localStorage.getItem('cyber_teacher_email');
if (savedEmail) document.getElementById('teacher-email').value = savedEmail;
renderDevices();
updateSorterUI();
renderSafety();
loadMission(1);
renderScratchPracticals();
renderQuiz();
renderKtpTable();
syncCertName();
