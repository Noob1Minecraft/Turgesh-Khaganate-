// ============================================
// ТЮРГЕШСКИЙ КАГАНАТ - ПОЛНАЯ РАБОЧАЯ ВЕРСИЯ
// С картой, историей, диалогами, завоеваниями и персонажами
// ============================================

// ---------- ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ----------
let clans = 3;
const maxClans = 10;
let enemyAlive = true;

// ИСТОРИЧЕСКИЕ ДАННЫЕ (699-756)
const historyData = [
    { year: 699, event: "Основание Тюргешского каганата", desc: "Ушлик-каган объединяет племена в Семиречье" },
    { year: 704, event: "Поход в Согдиану", desc: "Тюргеши захватывают Самарканд и Бухару" },
    { year: 706, event: "Смерть Ушлик-кагана", desc: "Начало правления Сакал-кагана" },
    { year: 711, event: "Вторжение Восточно-тюркского каганата", desc: "Чжэньчжу-каган захватывает Суяб" },
    { year: 716, event: "Сулук-каган приходит к власти", desc: "Начало золотого века каганата" },
    { year: 723, event: "БИТВА «ЖАЖДА»", desc: "Сулук-каган уничтожает арабскую армию в Фергане" },
    { year: 726, event: "Осада Кашгара", desc: "Тюргеши захватывают китайскую крепость" },
    { year: 731, event: "Битва на реке Чу", desc: "Разгром арабского корпуса (20 000 воинов)" },
    { year: 735, event: "Поход в Тохаристан", desc: "Изгнание арабов из северного Афганистана" },
    { year: 737, event: "ГИБЕЛЬ СУЛУК-КАГАНА", desc: "Убит своим полководцем Бага-тарханом" },
    { year: 738, event: "Гражданская война", desc: "Начало распада каганата" },
    { year: 748, event: "Разрушение Суяба", desc: "Китайская армия уничтожает столицу" },
    { year: 751, event: "БИТВА НА ТАЛАСЕ", desc: "Тюргеши и арабы побеждают китайскую армию" },
    { year: 756, event: "ПАДЕНИЕ КАГАНАТА", desc: "Карлуки захватывают власть" }
];

// ПРАВИТЕЛИ
const rulers = [
    { name: "Ушлик-каган", reign: "699-706", desc: "Основатель каганата" },
    { name: "Сакал-каган", reign: "706-711", desc: "Сын Ушлика" },
    { name: "Чжэньчжу-каган", reign: "711-716", desc: "Правитель-воин" },
    { name: "СУЛУК-КАГАН", reign: "716-737", desc: "Великий каган, «Бодающийся верблюд»" },
    { name: "Туварсан-каган", reign: "737-739", desc: "Сын Сулука" },
    { name: "Бага-тархан", reign: "739-742", desc: "Узурпатор" },
    { name: "Иль-Этмиш-каган", reign: "742-756", desc: "Последний каган" }
];

// ИНТЕРЕСНЫЕ ФАКТЫ (будут переведены через словарь)
const facts = [
    "Сулук-каган был женат на дочери китайского императора и арабской принцессе",
    "В битве на Таласе китайские пленные научили арабов делать бумагу",
    "Тюргеши первыми начали чеканить монеты с тюркскими рунами",
    "Суяб был крупнейшим городом с населением 50 000 человек",
    "Арабы называли тюргешей «красные тюрки» из-за их знамён"
];

// ========== МНОГОЯЗЫЧНОСТЬ ==========
const translations = {
    // Русский
    ru: {
        clanTitle: "𐰆𐰣:𐰸:𐰉𐰆𐰑𐰣 — ОН ОК БУДУН",
        historyBtn: "📖 ИСТОРИЯ КАГАНАТА",
        elderBtn: "👴 АКСАКАЛ",
        sulukBtn: "👑 СУЛУК-КАГАН",
        conquestBtn: "⚔️ ЗАВОЕВАНИЯ",
        conquestTitle: "⚔️ ЗАВОЕВАНИЕ ТЕРРИТОРИЙ",
        controlled: "✓ Под контролем",
        power: "⚔️ Сила",
        yourPower: "👥 Твоя сила",
        questTitle: "📜 ТЕКУЩАЯ ЗАДАЧА",
        questText1: "Поговори с аксакалом у юрты",
        questText2: "Завоюй соседние территории",
        questText3: "Осталось объединить последние племена",
        victory: "🏆 ТЫ СТАЛ КАГАНОМ!",
        victoryDesc: "10 племён объединились под твоим знаменем",
        restart: "Начать заново",
        // Диалоги
        elderDialogue: [
            "Сын мой, степь в огне. Три рода уже с тобой. Сулук-каган пал, но знамя не угасло.",
            "Карлуки на севере ждут тебя. Они помнят клятву отцов.",
            "Согдийцы в городах дадут серебро, если защитишь караваны.",
            "Да пребудет с тобой сила Тенгри! Собери 10 племён и стань каганом."
        ],
        sulukDialogue: [
            "Ты пришёл, воин. Я чувствую в тебе силу великих багатуров.",
            "Помни: арабы сильны числом, но мы сильны духом. Бейся в степи, заманивай в ловушки.",
            "Собери 10 племён он ок будун. Карлуки, согдийцы, чигили — все должны быть под одним знаменем.",
            "Возьми мою саблю. Она вела нас к победам. Веди народ, брат мой!"
        ],
        next: "Далее →",
        close: "Завершить разговор",
        notification: {
            enemy: "⚔️ Враг повержен! +1 род присоединился к тебе",
            elder: "Аксакал благословил тебя! +1 род",
            suluk: "Сулук-каган дал тебе свою саблю! +1 род",
            conquest: "🏆 {name} присоединён к каганату!",
            defeat: "⚔️ Поражение... Потерян 1 род"
        },
        map: "🗺️ КАРТА",
        history: {
            title: "📜 ТЮРГЕШСКИЙ КАГАНАТ 699-756 гг.",
            years: "лет истории",
            rulers: "правителей",
            battles: "великих битвы",
            rulersTitle: "🏛️ ПРАВИТЕЛИ",
            timeline: "⚔️ ХРОНОЛОГИЯ",
            facts: "💡 ИНТЕРЕСНЫЕ ФАКТЫ"
        },
        controls: {
            move: "движение",
            dialogue: "диалог",
            attack: "атака",
            map: "карта"
        }
    },
    
    // Казахский
    kz: {
        clanTitle: "𐰆𐰣:𐰸:𐰉𐰆𐰑𐰣 — ОН ОҚ БОДЫН",
        historyBtn: "📖 ҚАҒАНАТ ТАРИХЫ",
        elderBtn: "👴 АҚСАҚАЛ",
        sulukBtn: "👑 СҰЛҰҚ-ҚАҒАН",
        conquestBtn: "⚔️ ЖАУЛАП АЛУ",
        conquestTitle: "⚔️ АУМАҚТАРДЫ ЖАУЛАП АЛУ",
        controlled: "✓ Бақылауда",
        power: "⚔️ Күш",
        yourPower: "👥 Сенің күшің",
        questTitle: "📜 АҒЫМДАҒЫ ТАПСЫРМА",
        questText1: "Киіз үйдің жанындағы ақсақалмен сөйлес",
        questText2: "Көрші аумақтарды жаулап ал",
        questText3: "Соңғы руларды біріктіру қалды",
        victory: "🏆 СЕН ҚАҒАН БОЛДЫҢ!",
        victoryDesc: "10 ру сенің туыңның астына бірікті",
        restart: "Қайта бастау",
        elderDialogue: [
            "Ұлым, дала өртеніп жатыр. Үш ру сенімен бірге. Сұлұқ-қаған құлады, бірақ ту сөнбеді.",
            "Солтүстікте қарлұқтар сені күтіп отыр. Олар әкелер антын есінде сақтайды.",
            "Қалалардағы соғдылар керуендерді қорғасаң, күміс береді.",
            "Тәңірінің күші сенімен бірге болсын! 10 руды жинап, қаған бол."
        ],
        sulukDialogue: [
            "Сен келдің, батыр. Мен сенің бойыңда ұлы баһадүрлердің күшін сеземін.",
            "Есіңде болсын: арабтар санымен күшті, бірақ біз рухымызбен күштіміз. Далада шайқас, тұзаққа түсір.",
            "10 руды жина. Қарлұқтар, соғдылар, шігілдер — бәрі бір ту астында болуы керек.",
            "Менің қылышымды ал. Ол бізді жеңістерге жетеледі. Халқымды баста, бауырым!"
        ],
        next: "Келесі →",
        close: "Әңгімені аяқтау",
        notification: {
            enemy: "⚔️ Жау жеңілді! +1 ру саған қосылды",
            elder: "Ақсақал сені батасын берді! +1 ру",
            suluk: "Сұлұқ-қаған саған өз қылышын берді! +1 ру",
            conquest: "🏆 {name} қағанатқа қосылды!",
            defeat: "⚔️ Жеңіліс... 1 ру жоғалды"
        },
        map: "🗺️ КАРТА",
        history: {
            title: "📜 ТҮРГЕШ ҚАҒАНАТЫ 699-756 жж.",
            years: "жыл тарих",
            rulers: "билеуші",
            battles: "ұлы шайқас",
            rulersTitle: "🏛️ БИЛЕУШІЛЕР",
            timeline: "⚔️ ХРОНОЛОГИЯ",
            facts: "💡 ҚЫЗЫҚТЫ ФАКТІЛЕР"
        },
        controls: {
            move: "қозғалу",
            dialogue: "сөйлесу",
            attack: "шабуыл",
            map: "карта"
        }
    },
    
    // English
    en: {
        clanTitle: "𐰆𐰣:𐰸:𐰉𐰆𐰑𐰣 — TEN TRIBES",
        historyBtn: "📖 KAGANATE HISTORY",
        elderBtn: "👴 ELDER",
        sulukBtn: "👑 SULUK-KHAGAN",
        conquestBtn: "⚔️ CONQUESTS",
        conquestTitle: "⚔️ TERRITORY CONQUESTS",
        controlled: "✓ Under control",
        power: "⚔️ Power",
        yourPower: "👥 Your power",
        questTitle: "📜 CURRENT QUEST",
        questText1: "Talk to the elder near the yurt",
        questText2: "Conquer neighboring territories",
        questText3: "Last tribes remain to unite",
        victory: "🏆 YOU BECAME KHAGAN!",
        victoryDesc: "10 tribes united under your banner",
        restart: "Restart",
        elderDialogue: [
            "My son, the steppe is on fire. Three tribes are already with you. Suluk-khagan fell, but the banner did not fade.",
            "The Karluks in the north are waiting for you. They remember the oath of their fathers.",
            "The Sogdians in the cities will give silver if you protect the caravans.",
            "May the power of Tengri be with you! Gather 10 tribes and become khagan."
        ],
        sulukDialogue: [
            "You have come, warrior. I feel in you the strength of great bagaturs.",
            "Remember: the Arabs are strong in numbers, but we are strong in spirit. Fight in the steppe, lure them into traps.",
            "Gather 10 tribes. Karluks, Sogdians, Chigils - all must be under one banner.",
            "Take my sword. It led us to victories. Lead the people, my brother!"
        ],
        next: "Next →",
        close: "End conversation",
        notification: {
            enemy: "⚔️ Enemy defeated! +1 tribe joined you",
            elder: "The elder blessed you! +1 tribe",
            suluk: "Suluk-khagan gave you his sword! +1 tribe",
            conquest: "🏆 {name} annexed to the kaganate!",
            defeat: "⚔️ Defeat... Lost 1 tribe"
        },
        map: "🗺️ MAP",
        history: {
            title: "📜 TURGESH KAGANATE 699-756",
            years: "years of history",
            rulers: "rulers",
            battles: "great battles",
            rulersTitle: "🏛️ RULERS",
            timeline: "⚔️ TIMELINE",
            facts: "💡 INTERESTING FACTS"
        },
        controls: {
            move: "move",
            dialogue: "dialogue",
            attack: "attack",
            map: "map"
        }
    }
};

let currentLanguage = 'ru';

// Функция смены языка
window.setLanguage = function(lang) {
    currentLanguage = lang;
    
    // Обновляем активную кнопку
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Обновляем все тексты в интерфейсе
    updateUIText();
    
    // Обновляем диалоги
    updateDialogueTexts();
    
    console.log(`🌐 Язык изменен на: ${lang}`);
};

// Обновление текста интерфейса
function updateUIText() {
    const t = translations[currentLanguage];
    
    // Основной интерфейс
    document.querySelector('.panel-title').textContent = t.clanTitle;
    document.querySelectorAll('.action-btn')[0].innerHTML = t.historyBtn;
    document.querySelectorAll('.action-btn')[1].innerHTML = t.elderBtn;
    document.querySelectorAll('.action-btn')[2].innerHTML = t.sulukBtn;
    document.querySelectorAll('.action-btn')[3].innerHTML = t.conquestBtn;
    document.querySelector('.quest-title').textContent = t.questTitle;
    
    // Квест
    const questText = document.getElementById('questText');
    if (clans < 5) questText.textContent = t.questText1;
    else if (clans < 8) questText.textContent = t.questText2;
    else questText.textContent = t.questText3;
    
    // Кнопка карты
    const mapBtn = document.querySelector('button[style*="bottom: 100px"]');
    if (mapBtn) mapBtn.innerHTML = t.map;
    
    // Управление
    const controls = document.querySelectorAll('.control-desc');
    if (controls.length >= 4) {
        controls[0].textContent = t.controls.move;
        controls[1].textContent = t.controls.dialogue;
        controls[2].textContent = t.controls.attack;
        controls[3].textContent = t.controls.map;
    }
}

// Обновление текстов диалогов
function updateDialogueTexts() {
    const t = translations[currentLanguage];
    
    // Обновляем диалоги в объекте
    dialogues.elder.texts = t.elderDialogue;
    dialogues.suluk.texts = t.sulukDialogue;
    
    // Если диалог открыт, обновляем его
    if (!document.getElementById('dialoguePanel').classList.contains('hidden')) {
        const title = document.getElementById('dialogueTitle').textContent;
        if (title === 'Аксакал' || title === 'Ақсақал' || title === 'Elder') {
            showDialogue('elder');
        } else {
            showDialogue('suluk');
        }
    }
}

// Функция показа уведомлений
function showNotification(msg, type) {
    const notif = document.getElementById('notification');
    notif.textContent = msg;
    notif.className = `notification ${type}`;
    notif.classList.remove('hidden');
    
    setTimeout(() => {
        notif.classList.add('hidden');
    }, 3000);
}

// Переопределяем showNotification для поддержки языков
window.showNotification = function(msg, type) {
    // Если msg это ключ, переводим
    if (msg === 'enemy' || msg === 'elder' || msg === 'suluk' || msg === 'conquest' || msg === 'defeat') {
        const t = translations[currentLanguage].notification;
        msg = t[msg] || msg;
    }
    // Вызываем оригинальную функцию
    const notif = document.getElementById('notification');
    notif.textContent = msg;
    notif.className = `notification ${type}`;
    notif.classList.remove('hidden');
    
    setTimeout(() => {
        notif.classList.add('hidden');
    }, 3000);
};

// ---------- БОЕВАЯ СИСТЕМА ----------
function attack() {
    const distance = Math.sqrt(
        Math.pow(playerGroup.position.x - enemyGroup.position.x, 2) +
        Math.pow(playerGroup.position.z - enemyGroup.position.z, 2)
    );
    
    if (distance < 5 && enemyGroup.visible) {
        enemyGroup.visible = false;
        clans = Math.min(clans + 1, maxClans);
        showNotification('enemy', 'victory');
        updateUI();
    }
}

// ---------- ФУНКЦИИ ИНТЕРФЕЙСА ----------
function updateUI() {
    document.getElementById('clanCurrent').textContent = clans;
    
    let icons = '';
    for (let i = 0; i < maxClans; i++) {
        icons += i < clans ? '🟡 ' : '⚫ ';
    }
    document.getElementById('clanIcons').innerHTML = icons;
    
    // Обновление квеста с переводом
    const t = translations[currentLanguage];
    const questText = document.getElementById('questText');
    if (clans < 5) {
        questText.textContent = t.questText1;
    } else if (clans < 8) {
        questText.textContent = t.questText2;
    } else if (clans < 10) {
        questText.textContent = t.questText3;
    }
    
    if (clans >= maxClans) {
        document.getElementById('victoryScreen').classList.remove('hidden');
    }
}

function toggleMap() {
    const map = document.querySelector('.map-container');
    if (map) {
        map.style.display = map.style.display === 'none' ? 'block' : 'none';
    }
}

// ---------- ИСТОРИЯ С ПЕРЕВОДОМ ----------
window.showHistory = function() {
    const t = translations[currentLanguage];
    const panel = document.getElementById('historyPanel');
    const content = document.getElementById('historyContent');
    
    let html = '<div style="display: flex; flex-direction: column; gap: 15px;">';
    
    // Заголовок
    html += `<h2 style="color: #ffd700; text-align: center; margin-bottom: 20px;">${t.history.title}</h2>`;
    
    // Статистика
    html += '<div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 20px;">';
    html += `<div style="background: #2a1e14; padding: 10px; border-radius: 8px; text-align: center;"><span style="color: #ffd700; font-size: 24px;">57</span><br>${t.history.years}</div>`;
    html += `<div style="background: #2a1e14; padding: 10px; border-radius: 8px; text-align: center;"><span style="color: #ffd700; font-size: 24px;">7</span><br>${t.history.rulers}</div>`;
    html += `<div style="background: #2a1e14; padding: 10px; border-radius: 8px; text-align: center;"><span style="color: #ffd700; font-size: 24px;">3</span><br>${t.history.battles}</div>`;
    html += '</div>';
    
    // Правители
    html += `<h3 style="color: #ffd700; margin: 20px 0 10px;">${t.history.rulersTitle}</h3>`;
    rulers.forEach(r => {
        html += `
            <div style="background: #2a1e14; border-left: 6px solid #d4af37; padding: 15px; margin-bottom: 10px; border-radius: 8px;">
                <div style="display: flex; justify-content: space-between;">
                    <span style="color: #ffd700; font-size: 18px; font-weight: bold;">${r.name}</span>
                    <span style="color: #b88a4b;">${r.reign}</span>
                </div>
                <div style="color: white; margin-top: 5px;">${r.desc}</div>
            </div>
        `;
    });
    
    // Хронология
    html += `<h3 style="color: #ffd700; margin: 20px 0 10px;">${t.history.timeline}</h3>`;
    
    historyData.forEach(item => {
        let color = '#d4af37';
        if (item.event.includes('БИТВА')) color = '#ff0000';
        if (item.event.includes('ГИБЕЛЬ') || item.event.includes('ПАДЕНИЕ')) color = '#880000';
        
        html += `
            <div style="background: #1e2a1e; border-left: 6px solid ${color}; padding: 15px; margin-bottom: 8px; border-radius: 8px;">
                <div style="color: ${color}; font-size: 18px; font-weight: bold;">${item.year}</div>
                <div style="color: white; font-size: 16px; margin: 5px 0;">${item.event}</div>
                <div style="color: #c0b090;">${item.desc}</div>
            </div>
        `;
    });
    
    // Интересные факты (переведенные)
    html += `<h3 style="color: #ffd700; margin: 20px 0 10px;">${t.history.facts}</h3>`;
    html += '<div style="background: #2a1e14; padding: 20px; border-radius: 8px;">';
    
    // Получаем переведенные факты
    let translatedFacts = [];
    if (currentLanguage === 'kz') {
        translatedFacts = [
            "Сұлұқ-қаған қытай императорының қызы мен араб ханшайымына үйленген",
            "Талас шайқасында қытай тұтқындары арабтарға қағаз жасауды үйретті",
            "Түргештер алғаш рет түрік руналары бар монеталар шығара бастады",
            "Суяб 50 000 халқы бар ең ірі қала болған",
            "Арабтар түргештерді туларының түсіне байланысты «қызыл түріктер» деп атаған"
        ];
    } else if (currentLanguage === 'en') {
        translatedFacts = [
            "Suluk-khagan was married to the daughter of the Chinese emperor and an Arab princess",
            "In the Battle of Talas, Chinese prisoners taught the Arabs how to make paper",
            "Turgesh were the first to mint coins with Turkic runes",
            "Suyab was the largest city with a population of 50,000 people",
            "Arabs called the Turgesh 'red Turks' because of their banners"
        ];
    } else {
        translatedFacts = facts;
    }
    
    translatedFacts.forEach(f => {
        html += `<div style="color: #e0d5b0; margin-bottom: 10px;">✨ ${f}</div>`;
    });
    html += '</div>';
    
    html += '</div>';
    content.innerHTML = html;
    panel.classList.remove('hidden');
};

window.closeHistory = function() {
    document.getElementById('historyPanel').classList.add('hidden');
};

// ---------- ДИАЛОГ С ПЕРЕВОДОМ ----------
window.showDialogue = function(person) {
    const t = translations[currentLanguage];
    const dialog = dialogues[person];
    if (!dialog) return;
    
    const panel = document.getElementById('dialoguePanel');
    document.getElementById('dialogueTitle').textContent = dialog.name;
    document.getElementById('dialogueText').textContent = dialog.texts[dialog.step];
    
    let options = '';
    if (dialog.step < dialog.texts.length - 1) {
        options = `<button class="dialogue-option" onclick="nextDialogue('${person}')">${t.next}</button>`;
    } else {
        options = `<button class="dialogue-option" onclick="closeDialogue()">${t.close}</button>`;
        dialog.step = 0;
        
        // Награда за разговор
        if (person === 'elder' && clans < maxClans) {
            clans = Math.min(clans + 1, maxClans);
            showNotification('elder', 'victory');
            updateUI();
        }
        if (person === 'suluk' && clans < maxClans) {
            clans = Math.min(clans + 1, maxClans);
            showNotification('suluk', 'victory');
            updateUI();
        }
    }
    
    document.getElementById('dialogueOptions').innerHTML = options;
    panel.classList.remove('hidden');
};

window.nextDialogue = function(person) {
    dialogues[person].step++;
    showDialogue(person);
};

window.closeDialogue = function() {
    document.getElementById('dialoguePanel').classList.add('hidden');
};

// ---------- ЗАВОЕВАНИЯ С ПЕРЕВОДОМ ----------
window.showConquest = function() {
    const t = translations[currentLanguage];
    const panel = document.getElementById('conquestPanel');
    const content = document.getElementById('conquestContent');
    
    // Обновляем заголовок панели
    const headerSpan = document.querySelector('.conquest-header span');
    if (headerSpan) {
        headerSpan.textContent = t.conquestTitle;
    }
    
    let html = '';
    
    territories.forEach(territory => {
        if (territory.conquered) {
            html += `
                <div style="background: #2a5a2a; border-left: 6px solid #00ff00; padding: 15px; border-radius: 8px;">
                    <div style="font-size: 18px; font-weight: bold; color: white;">${territory.name}</div>
                    <div style="color: #aaffaa;">${t.controlled}</div>
                </div>
            `;
        } else {
            let color = territory.owner === 'arab' ? '#ff4444' : (territory.owner === 'tang' ? '#4444ff' : '#aaaaaa');
            html += `
                <div style="background: #3a2e24; border-left: 6px solid ${color}; padding: 15px; border-radius: 8px; cursor: pointer;" 
                     onclick="attackTerritory('${territory.name}')">
                    <div style="font-size: 18px; font-weight: bold; color: white;">${territory.name}</div>
                    <div style="display: flex; justify-content: space-between; color: #ffaa88;">
                        <span>${t.power}: ${territory.power}</span>
                        <span>${t.yourPower}: ${clans * 30}</span>
                    </div>
                </div>
            `;
        }
    });
    
    content.innerHTML = html;
    panel.classList.remove('hidden');
};

window.attackTerritory = function(name) {
    const territory = territories.find(t => t.name === name);
    if (!territory || territory.conquered) return;
    
    const playerPower = clans * 30;
    const roll = Math.floor(Math.random() * 20) + 1;
    const totalPower = playerPower + roll;
    
    if (totalPower > territory.power) {
        territory.conquered = true;
        clans = Math.min(clans + 1, maxClans);
        showNotification('conquest', 'victory');
    } else {
        clans = Math.max(clans - 1, 1);
        showNotification('defeat', 'defeat');
    }
    
    updateUI();
    showConquest();
};

window.closeConquest = function() {
    document.getElementById('conquestPanel').classList.add('hidden');
};

// ДИАЛОГИ
const dialogues = {
    elder: {
        name: "Аксакал Тюргеш",
        texts: translations.ru.elderDialogue,
        step: 0
    },
    suluk: {
        name: "Сулук-каган",
        texts: translations.ru.sulukDialogue,
        step: 0
    }
};

// ТЕРРИТОРИИ ДЛЯ ЗАВОЕВАНИЯ
const territories = [
    { name: "Суяб (столица)", power: 0, conquered: true, owner: "turgesh" },
    { name: "Тараз", power: 0, conquered: true, owner: "turgesh" },
    { name: "Баласагун", power: 60, conquered: false, owner: "neutral" },
    { name: "Атлах", power: 120, conquered: false, owner: "arab" },
    { name: "Фергана", power: 150, conquered: false, owner: "arab" },
    { name: "Иссык-Куль", power: 80, conquered: false, owner: "tang" },
    { name: "Чач (Ташкент)", power: 110, conquered: false, owner: "arab" },
    { name: "Кашгар", power: 130, conquered: false, owner: "tang" },
    { name: "Самарканд", power: 180, conquered: false, owner: "arab" },
    { name: "Отрар", power: 90, conquered: false, owner: "neutral" }
];

// ========== БЛОК 1: СОЗДАНИЕ ИСТОРИЧЕСКИХ ПЕРСОНАЖЕЙ ==========

// 👑 Функция создания кагана
function createKhagan(x, z, name, colorType = 'gold') {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    let mainColor, goldColor;
    if (colorType === 'gold') {
        mainColor = 0x8B4513;
        goldColor = 0xFFD700;
    } else {
        mainColor = 0x4A2C1A;
        goldColor = 0xC0A060;
    }
    
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 1.2, 8),
        new THREE.MeshStandardMaterial({ color: mainColor, roughness: 0.6 })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.8;
    group.add(body);
    
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.3),
        new THREE.MeshStandardMaterial({ color: 0xD2B48C })
    );
    head.castShadow = true;
    head.receiveShadow = true;
    head.position.y = 1.6;
    group.add(head);
    
    const crown = new THREE.Mesh(
        new THREE.ConeGeometry(0.35, 0.3, 8),
        new THREE.MeshStandardMaterial({ color: goldColor, metalness: 0.8 })
    );
    crown.castShadow = true;
    crown.position.y = 1.8;
    group.add(crown);
    
    const chestplate = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.5, 0.2),
        new THREE.MeshStandardMaterial({ color: 0xC0C0C0, metalness: 0.7 })
    );
    chestplate.castShadow = true;
    chestplate.position.set(0, 1.0, 0.3);
    group.add(chestplate);
    
    const cape = new THREE.Mesh(
        new THREE.ConeGeometry(0.8, 1.0, 6),
        new THREE.MeshStandardMaterial({ color: 0x8B0000, side: THREE.DoubleSide })
    );
    cape.castShadow = true;
    cape.position.set(-0.3, 0.9, -0.3);
    cape.rotation.x = 0.2;
    cape.rotation.z = 0.1;
    group.add(cape);
    
    const sword = new THREE.Mesh(
        new THREE.BoxGeometry(0.1, 0.1, 0.8),
        new THREE.MeshStandardMaterial({ color: 0xCCCCCC, metalness: 0.9 })
    );
    sword.castShadow = true;
    sword.position.set(0.6, 1.1, 0);
    sword.rotation.z = -0.3;
    sword.rotation.y = 0.2;
    group.add(sword);
    
    const hilt = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.15, 0.15),
        new THREE.MeshStandardMaterial({ color: goldColor, metalness: 0.8 })
    );
    hilt.castShadow = true;
    hilt.position.set(0.6, 1.3, 0);
    group.add(hilt);
    
    group.userData = { name: name, type: 'khagan' };
    return group;
}

// ⚔️ Функция создания полководца
function createWarlord(x, z, name) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.45, 1.1, 8),
        new THREE.MeshStandardMaterial({ color: 0x5D3A1A, roughness: 0.7 })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.75;
    group.add(body);
    
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.25),
        new THREE.MeshStandardMaterial({ color: 0xD2B48C })
    );
    head.castShadow = true;
    head.receiveShadow = true;
    head.position.y = 1.5;
    group.add(head);
    
    const helmet = new THREE.Mesh(
        new THREE.ConeGeometry(0.3, 0.25, 8),
        new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.6 })
    );
    helmet.castShadow = true;
    helmet.position.y = 1.65;
    group.add(helmet);
    
    const chainmail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.5, 0.5, 0.4, 8),
        new THREE.MeshStandardMaterial({ color: 0xAAAAAA, metalness: 0.5 })
    );
    chainmail.castShadow = true;
    chainmail.position.y = 1.0;
    group.add(chainmail);
    
    const axeHandle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x8B4513 })
    );
    axeHandle.castShadow = true;
    axeHandle.position.set(0.5, 1.2, 0.2);
    axeHandle.rotation.z = -0.2;
    group.add(axeHandle);
    
    const axeHead = new THREE.Mesh(
        new THREE.BoxGeometry(0.3, 0.2, 0.1),
        new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8 })
    );
    axeHead.castShadow = true;
    axeHead.position.set(0.8, 1.5, 0.2);
    group.add(axeHead);
    
    group.userData = { name: name, type: 'warlord' };
    return group;
}

// 🛡️ Функция создания тяжелого воина
function createHeavyWarrior(x, z, tribe) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    let armorColor, clothColor;
    if (tribe === 'turgesh') {
        armorColor = 0x8B4513;
        clothColor = 0xFFD700;
    } else {
        armorColor = 0x4A2C1A;
        clothColor = 0x8B0000;
    }
    
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.4, 0.4, 1.0, 8),
        new THREE.MeshStandardMaterial({ color: armorColor })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.7;
    group.add(body);
    
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.22),
        new THREE.MeshStandardMaterial({ color: 0xD2B48C })
    );
    head.castShadow = true;
    head.receiveShadow = true;
    head.position.y = 1.4;
    group.add(head);
    
    const helmet = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 0.2, 8),
        new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    helmet.castShadow = true;
    helmet.position.y = 1.55;
    group.add(helmet);
    
    const shoulderR = new THREE.Mesh(
        new THREE.SphereGeometry(0.2),
        new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    shoulderR.castShadow = true;
    shoulderR.position.set(0.3, 1.1, 0);
    group.add(shoulderR);
    
    const shoulderL = new THREE.Mesh(
        new THREE.SphereGeometry(0.2),
        new THREE.MeshStandardMaterial({ color: 0x888888 })
    );
    shoulderL.castShadow = true;
    shoulderL.position.set(-0.3, 1.1, 0);
    group.add(shoulderL);
    
    const spear = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 1.2),
        new THREE.MeshStandardMaterial({ color: 0x8B4513 })
    );
    spear.castShadow = true;
    spear.position.set(0.4, 1.3, 0.2);
    group.add(spear);
    
    const shield = new THREE.Mesh(
        new THREE.CylinderGeometry(0.25, 0.25, 0.05, 8),
        new THREE.MeshStandardMaterial({ color: clothColor })
    );
    shield.castShadow = true;
    shield.position.set(-0.3, 0.9, 0.2);
    shield.rotation.x = Math.PI / 2;
    group.add(shield);
    
    return group;
}

// 🏹 Функция создания легкого воина
function createLightWarrior(x, z, tribe) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.35, 0.35, 1.0, 8),
        new THREE.MeshStandardMaterial({ color: 0x6B4E3A })
    );
    body.castShadow = true;
    body.receiveShadow = true;
    body.position.y = 0.7;
    group.add(body);
    
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(0.2),
        new THREE.MeshStandardMaterial({ color: 0xD2B48C })
    );
    head.castShadow = true;
    head.receiveShadow = true;
    head.position.y = 1.4;
    group.add(head);
    
    const hat = new THREE.Mesh(
        new THREE.ConeGeometry(0.25, 0.2, 6),
        new THREE.MeshStandardMaterial({ color: 0x8B4513 })
    );
    hat.castShadow = true;
    hat.position.y = 1.55;
    group.add(hat);
    
    const bow = new THREE.Mesh(
        new THREE.TorusGeometry(0.3, 0.03, 6, 20, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0x8B4513 })
    );
    bow.castShadow = true;
    bow.position.set(0.3, 1.1, 0.2);
    bow.rotation.x = 0.3;
    bow.rotation.z = 0.5;
    group.add(bow);
    
    return group;
}

// ---------- ИНИЦИАЛИЗАЦИЯ THREE.JS ----------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87CEEB);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(10, 8, 15);

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('gameCanvas') });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;

// Освещение
const ambientLight = new THREE.AmbientLight(0x404040);
scene.add(ambientLight);

const sunLight = new THREE.DirectionalLight(0xffeedd, 1);
sunLight.position.set(10, 20, 5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 1024;
sunLight.shadow.mapSize.height = 1024;
scene.add(sunLight);

// Земля (степь)
const groundGeometry = new THREE.PlaneGeometry(60, 60);
const groundMaterial = new THREE.MeshStandardMaterial({ color: 0x5d8c6b });
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.position.y = -0.01;
ground.receiveShadow = true;
scene.add(ground);

// Горы Тянь-Шаня
function createMountain(x, z, size) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    const base = new THREE.Mesh(
        new THREE.ConeGeometry(size * 2, size * 2.5, 8),
        new THREE.MeshStandardMaterial({ color: 0x6a5e4e })
    );
    base.castShadow = true;
    base.receiveShadow = true;
    base.position.y = size * 1.25;
    group.add(base);
    
    const snow = new THREE.Mesh(
        new THREE.ConeGeometry(size * 1.2, size * 0.8, 6),
        new THREE.MeshStandardMaterial({ color: 0xffffff })
    );
    snow.castShadow = true;
    snow.receiveShadow = true;
    snow.position.y = size * 2.8;
    group.add(snow);
    
    return group;
}

scene.add(createMountain(-15, -12, 1.8));
scene.add(createMountain(12, -15, 1.6));
scene.add(createMountain(-8, -18, 1.5));
scene.add(createMountain(18, -8, 1.4));

// Река Чу
const riverGeometry = new THREE.PlaneGeometry(40, 2);
const riverMaterial = new THREE.MeshStandardMaterial({ color: 0x3a6ea5, transparent: true, opacity: 0.7 });
const river = new THREE.Mesh(riverGeometry, riverMaterial);
river.rotation.x = -Math.PI / 2;
river.position.y = 0.02;
river.position.z = 5;
river.position.x = -5;
scene.add(river);

// Юрта
function createYurt(x, z) {
    const group = new THREE.Group();
    group.position.set(x, 0, z);
    
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.8, 1.8, 1, 16),
        new THREE.MeshStandardMaterial({ color: 0xc49a6c })
    );
    base.castShadow = true;
    base.receiveShadow = true;
    base.position.y = 0.5;
    group.add(base);
    
    const dome = new THREE.Mesh(
        new THREE.ConeGeometry(1.6, 1, 16),
        new THREE.MeshStandardMaterial({ color: 0xb08968 })
    );
    dome.castShadow = true;
    dome.receiveShadow = true;
    dome.position.y = 1.5;
    group.add(dome);
    
    const door = new THREE.Mesh(
        new THREE.BoxGeometry(0.6, 0.8, 0.2),
        new THREE.MeshStandardMaterial({ color: 0x5e3a2b })
    );
    door.castShadow = true;
    door.receiveShadow = true;
    door.position.set(0.8, 0.4, 0);
    door.rotation.y = Math.PI / 2;
    group.add(door);
    
    // Орнамент
    const ornament = new THREE.Mesh(
        new THREE.TorusGeometry(0.8, 0.05, 8, 30),
        new THREE.MeshStandardMaterial({ color: 0xd4af37 })
    );
    ornament.rotation.x = Math.PI / 2;
    ornament.position.y = 1.3;
    ornament.scale.set(0.8, 0.8, 0.8);
    group.add(ornament);
    
    return group;
}

const yurt = createYurt(0, 0);
scene.add(yurt);

// Аксакал
const elder = new THREE.Group();
elder.position.set(2, 0, 1.5);

const elderBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 1, 8),
    new THREE.MeshStandardMaterial({ color: 0xa0522d })
);
elderBody.castShadow = true;
elderBody.receiveShadow = true;
elderBody.position.y = 0.7;
elder.add(elderBody);

const elderHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.25),
    new THREE.MeshStandardMaterial({ color: 0xe0ac69 })
);
elderHead.castShadow = true;
elderHead.receiveShadow = true;
elderHead.position.y = 1.4;
elder.add(elderHead);

const elderHat = new THREE.Mesh(
    new THREE.ConeGeometry(0.3, 0.3, 8),
    new THREE.MeshStandardMaterial({ color: 0x5e3a2b })
);
elderHat.castShadow = true;
elderHat.position.y = 1.7;
elder.add(elderHat);

scene.add(elder);

// Воин
const warrior = new THREE.Group();
warrior.position.set(-2, 0, 2);

const warriorBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 1, 8),
    new THREE.MeshStandardMaterial({ color: 0x8b4513 })
);
warriorBody.castShadow = true;
warriorBody.receiveShadow = true;
warriorBody.position.y = 0.7;
warrior.add(warriorBody);

const warriorHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.25),
    new THREE.MeshStandardMaterial({ color: 0xdba875 })
);
warriorHead.castShadow = true;
warriorHead.receiveShadow = true;
warriorHead.position.y = 1.4;
warrior.add(warriorHead);

const sword = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.1, 0.7),
    new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.8 })
);
sword.castShadow = true;
sword.position.set(0.6, 1.0, 0);
sword.rotation.z = -0.4;
warrior.add(sword);

scene.add(warrior);

// ИГРОК (НА ЛОШАДИ)
const playerGroup = new THREE.Group();
playerGroup.position.set(3, 0, -2);

// Тело лошади
const horseBody = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.6, 0.8),
    new THREE.MeshStandardMaterial({ color: 0x6b4e3a })
);
horseBody.castShadow = true;
horseBody.receiveShadow = true;
horseBody.position.y = 0.6;
playerGroup.add(horseBody);

// Голова лошади
const horseHead = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.4, 0.4),
    new THREE.MeshStandardMaterial({ color: 0x6b4e3a })
);
horseHead.castShadow = true;
horseHead.receiveShadow = true;
horseHead.position.set(0.8, 1.0, 0);
playerGroup.add(horseHead);

// Шея
const horseNeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.5, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x6b4e3a })
);
horseNeck.castShadow = true;
horseNeck.receiveShadow = true;
horseNeck.position.set(0.5, 0.9, 0);
playerGroup.add(horseNeck);

// Ноги
const legPositions = [[-0.4, 0.3, 0.3], [0.4, 0.3, 0.3], [-0.4, 0.3, -0.3], [0.4, 0.3, -0.3]];
legPositions.forEach(pos => {
    const leg = new THREE.Mesh(
        new THREE.BoxGeometry(0.15, 0.6, 0.15),
        new THREE.MeshStandardMaterial({ color: 0x5a3e2b })
    );
    leg.castShadow = true;
    leg.receiveShadow = true;
    leg.position.set(pos[0], pos[1], pos[2]);
    playerGroup.add(leg);
});

// Всадник
const riderBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.3, 0.8, 6),
    new THREE.MeshStandardMaterial({ color: 0x3a6c8f })
);
riderBody.castShadow = true;
riderBody.receiveShadow = true;
riderBody.position.set(0.1, 1.1, 0);
playerGroup.add(riderBody);

const riderHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.2),
    new THREE.MeshStandardMaterial({ color: 0xdba875 })
);
riderHead.castShadow = true;
riderHead.receiveShadow = true;
riderHead.position.set(0.1, 1.6, 0);
playerGroup.add(riderHead);

scene.add(playerGroup);

// ВРАГ (АРАБ)
const enemyGroup = new THREE.Group();
enemyGroup.position.set(8, 0, 6);

const enemyBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 1, 8),
    new THREE.MeshStandardMaterial({ color: 0x4a3c31 })
);
enemyBody.castShadow = true;
enemyBody.receiveShadow = true;
enemyBody.position.y = 0.7;
enemyGroup.add(enemyBody);

const enemyHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.25),
    new THREE.MeshStandardMaterial({ color: 0xc49a6c })
);
enemyHead.castShadow = true;
enemyHead.receiveShadow = true;
enemyHead.position.y = 1.4;
enemyGroup.add(enemyHead);

// Тюрбан
const turban = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.08, 4, 20),
    new THREE.MeshStandardMaterial({ color: 0x2c3e50 })
);
turban.rotation.x = Math.PI / 2;
turban.position.y = 1.6;
enemyGroup.add(turban);

// Сабля
const enemySword = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.1, 0.7),
    new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9 })
);
enemySword.castShadow = true;
enemySword.position.set(0.6, 1.0, 0);
enemySword.rotation.z = -0.4;
enemyGroup.add(enemySword);

scene.add(enemyGroup);

// ========== БЛОК 2: РАССТАНОВКА ПЕРСОНАЖЕЙ ==========

// 👑 Сулук-каган
const sulukKhagan = createKhagan(2.5, 2, 'Сулук-каган', 'gold');
scene.add(sulukKhagan);

// ⚔️ Бага-тархан
const bagaTarkhan = createWarlord(-1, 3, 'Бага-тархан');
scene.add(bagaTarkhan);

// 🛡️ Тяжёлые воины
const heavyGuard1 = createHeavyWarrior(3.5, 2.8, 'turgesh');
scene.add(heavyGuard1);

const heavyGuard2 = createHeavyWarrior(1.5, 3.5, 'turgesh');
scene.add(heavyGuard2);

// 🏹 Лучники
const archer1 = createLightWarrior(-2, 1, 'turgesh');
scene.add(archer1);

const archer2 = createLightWarrior(-3, 2.5, 'turgesh');
scene.add(archer2);

// 👥 Дополнительные воины
for (let i = 0; i < 4; i++) {
    const angle = (i / 4) * Math.PI * 2;
    const radius = 7;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius + 2;
    
    if (i % 2 === 0) {
        const warrior = createHeavyWarrior(x, z, 'turgesh');
        scene.add(warrior);
    } else {
        const warrior = createLightWarrior(x, z, 'turgesh');
        scene.add(warrior);
    }
}

console.log('✅ Персонажи добавлены в сцену');

// Боевое знамя
const bannerGroup = new THREE.Group();
bannerGroup.position.set(-1, 0, -1);

const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 3),
    new THREE.MeshStandardMaterial({ color: 0x8b5a2b })
);
pole.castShadow = true;
pole.receiveShadow = true;
pole.position.y = 1.5;
bannerGroup.add(pole);

const cloth = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.8, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xd4af37 })
);
cloth.castShadow = true;
cloth.position.set(0.6, 2.0, 0);
bannerGroup.add(cloth);

scene.add(bannerGroup);

// ---------- УПРАВЛЕНИЕ ----------
const keys = {};

document.addEventListener('keydown', (e) => {
    keys[e.code] = true;
    
    if (e.code === 'KeyE') {
        const distance = Math.sqrt(
            Math.pow(playerGroup.position.x - elder.position.x, 2) +
            Math.pow(playerGroup.position.z - elder.position.z, 2)
        );
        if (distance < 5) {
            showDialogue('elder');
        }
    }
    
    if (e.code === 'Space') {
        attack();
    }
    
    if (e.code === 'KeyM') {
        toggleMap();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.code] = false;
});

function movePlayer() {
    const speed = 0.1;
    
    if (keys['KeyW']) playerGroup.position.z -= speed;
    if (keys['KeyS']) playerGroup.position.z += speed;
    if (keys['KeyA']) playerGroup.position.x -= speed;
    if (keys['KeyD']) playerGroup.position.x += speed;
    
    // Камера следует за игроком
    camera.position.x = playerGroup.position.x + 5;
    camera.position.z = playerGroup.position.z + 8;
    camera.lookAt(playerGroup.position.x, 1, playerGroup.position.z);
}

// ========== БЛОК 3: АНИМАЦИЯ ПЕРСОНАЖЕЙ ==========
let characterTime = 0;

function animateCharacters() {
    characterTime += 0.02;
    
    scene.traverse((object) => {
        if (object.userData && object.userData.type === 'khagan') {
            // Каганы слегка покачиваются
            object.position.y += Math.sin(characterTime * 2) * 0.002;
        }
        if (object.userData && object.userData.type === 'warlord') {
            object.position.y += Math.sin(characterTime * 2.5) * 0.002;
        }
    });
}

// ---------- АНИМАЦИЯ ----------
function animate() {
    requestAnimationFrame(animate);
    
    movePlayer();
    animateCharacters();  // Анимация персонажей
    
    // Анимация знамени
    if (bannerGroup && bannerGroup.children[1]) {
        bannerGroup.children[1].rotation.y += 0.01;
    }
    
    renderer.render(scene, camera);
}

animate();

// ---------- RESIZE ----------
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// ---------- ИНИЦИАЛИЗАЦИЯ ----------
updateUI();
console.log('✅ Тюргешский каганат - игра запущена!');
console.log('Управление: WASD - движение, E - диалог, ПРОБЕЛ - атака, M - карта');

// ========== КАРТА КАГАНАТА ==========
console.log('🔄 Создаю карту...');

// Создаём группу для карты
const mapGroup = new THREE.Group();
mapGroup.position.set(-15, 2, -10); // Позиция: слева от юрты

// ЗАГРУЗКА КАРТЫ
const textureLoader = new THREE.TextureLoader();

// Пробуем загрузить map.png
textureLoader.load(
    'assets/map.png',
    function(texture) {
        console.log('✅ Карта УСПЕШНО загружена!');
        
        // Создаём плоскость с картой
        const mapPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(14, 10),
            new THREE.MeshBasicMaterial({ 
                map: texture,
                side: THREE.DoubleSide
            })
        );
        mapPlane.rotation.x = -0.4;
        mapPlane.rotation.y = 0.2;
        mapPlane.position.y = 2.5;
        mapGroup.add(mapPlane);
        
        // Добавляем рамку
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(14.4, 10.4, 0.2),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        );
        frame.position.y = 2.5;
        frame.rotation.x = -0.4;
        frame.rotation.y = 0.2;
        mapGroup.add(frame);
        
        // Добавляем подставку
        const stand = new THREE.Mesh(
            new THREE.CylinderGeometry(1.0, 1.5, 2.0, 8),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        );
        stand.position.y = 1.0;
        mapGroup.add(stand);
        
        console.log('✅ Карта добавлена в сцену!');
    },
    undefined,
    function(err) {
        console.error('❌ Ошибка загрузки карты:', err);
        
        // Если карта не загрузилась, создаём заглушку
        console.log('🔄 Создаю заглушку карты...');
        
        // Рисуем простую карту на canvas
        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#c9a87c';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.strokeStyle = '#8B4513';
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, canvas.width-40, canvas.height-40);
        
        ctx.font = 'bold 30px Arial';
        ctx.fillStyle = '#8B4513';
        ctx.fillText('ТЮРГЕШСКИЙ', 150, 150);
        ctx.fillText('КАГАНАТ', 180, 200);
        
        ctx.fillStyle = '#d4af37';
        ctx.fillText('● Суяб', 200, 300);
        ctx.fillText('● Тараз', 300, 350);
        
        const fallbackTexture = new THREE.CanvasTexture(canvas);
        
        const fallbackPlane = new THREE.Mesh(
            new THREE.PlaneGeometry(14, 10),
            new THREE.MeshBasicMaterial({ map: fallbackTexture, side: THREE.DoubleSide })
        );
        fallbackPlane.rotation.x = -0.4;
        fallbackPlane.rotation.y = 0.2;
        fallbackPlane.position.y = 2.5;
        mapGroup.add(fallbackPlane);
        
        const frame = new THREE.Mesh(
            new THREE.BoxGeometry(14.4, 10.4, 0.2),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        );
        frame.position.y = 2.5;
        frame.rotation.x = -0.4;
        frame.rotation.y = 0.2;
        mapGroup.add(frame);
        
        const stand = new THREE.Mesh(
            new THREE.CylinderGeometry(1.0, 1.5, 2.0, 8),
            new THREE.MeshStandardMaterial({ color: 0x8B4513 })
        );
        stand.position.y = 1.0;
        mapGroup.add(stand);
        
        console.log('✅ Заглушка карты создана');
    }
);

// Добавляем карту в сцену
scene.add(mapGroup);
console.log('📍 Карта размещена по координатам: x=-15, y=2, z=-10');

// Функция для открытия полноэкранной карты
window.showMapFullscreen = function() {
    const img = document.createElement('div');
    img.style.position = 'fixed';
    img.style.top = '0';
    img.style.left = '0';
    img.style.width = '100vw';
    img.style.height = '100vh';
    img.style.backgroundColor = 'rgba(0,0,0,0.9)';
    img.style.display = 'flex';
    img.style.alignItems = 'center';
    img.style.justifyContent = 'center';
    img.style.zIndex = '10000';
    img.innerHTML = `
        <div style="background: #2a1e14; border: 6px solid #b88a4b; border-radius: 24px; padding: 20px;">
            <div style="color: #ffd700; font-size: 28px; margin-bottom: 20px;">ТЮРГЕШСКИЙ КАГАНАТ</div>
            <img src="assets/map.png" style="max-width: 90vw; max-height: 70vh; border: 4px solid #8B4513;" 
                 onerror="this.src='https://via.placeholder.com/800x600?text=Тюргешский+каганат'">
            <button onclick="this.parentElement.parentElement.remove()" 
                    style="background: #b88a4b; border: none; color: white; font-size: 24px; padding: 10px 30px; margin-top: 20px; border-radius: 12px; cursor: pointer;">
                Закрыть
            </button>
        </div>
    `;
    document.body.appendChild(img);
};

// Добавляем кнопку для показа карты
const mapButton = document.createElement('button');
mapButton.innerHTML = '🗺️ КАРТА';
mapButton.style.position = 'fixed';
mapButton.style.bottom = '100px';
mapButton.style.right = '30px';
mapButton.style.padding = '15px 30px';
mapButton.style.background = '#2a1e14';
mapButton.style.color = '#ffd700';
mapButton.style.border = '3px solid #b88a4b';
mapButton.style.borderRadius = '12px';
mapButton.style.fontSize = '20px';
mapButton.style.fontWeight = 'bold';
mapButton.style.cursor = 'pointer';
mapButton.style.zIndex = '1000';
mapButton.onclick = showMapFullscreen;
document.body.appendChild(mapButton);