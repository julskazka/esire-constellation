// js/app.js
// Главная точка входа приложения «Созвездие Ощущений».

import { initIcons } from './utils.js';

// Состояние приложения
const state = {
  screen: 'welcome', // 'welcome' | 'interactive' | 'results'
  stars: {
    visual: { 
      id: 'visual', 
      name: 'Визуал', 
      sub: 'свет, белье, визуальный контакт, атмосфера будуара',
      color: '#ff007f', 
      value: 0, 
      x: 200, 
      y: 105, 
      labelX: 200, 
      labelY: 72, 
      textAnchor: 'middle' 
    },
    auditory: { 
      id: 'auditory', 
      name: 'Слух', 
      sub: 'шепот, тембр голоса, музыка, Dirty Talk (разговоры)',
      color: '#00f3ff', 
      value: 0, 
      x: 290, 
      y: 171, 
      labelX: 312, 
      labelY: 174, 
      textAnchor: 'start' 
    },
    tactile: { 
      id: 'tactile', 
      name: 'Тактильность', 
      sub: 'касания, массаж, текстуры (шелк/перья), лед/воск',
      color: '#ffd700', 
      value: 0, 
      x: 256, 
      y: 277, 
      labelX: 270, 
      labelY: 304, 
      textAnchor: 'start' 
    },
    roles: { 
      id: 'roles', 
      name: 'Роли', 
      sub: 'игры разума, ролевые сценарии, доминирование/подчинение',
      color: '#b026ff', 
      value: 0, 
      x: 144, 
      y: 277, 
      labelX: 130, 
      labelY: 304, 
      textAnchor: 'end' 
    },
    tech: { 
      id: 'tech', 
      name: 'Технологии', 
      sub: 'смарт-игрушки, современные секс-девайсы, технологии',
      color: '#39ff14', 
      value: 0, 
      x: 110, 
      y: 171, 
      labelX: 88, 
      labelY: 174, 
      textAnchor: 'end' 
    },
  },
  timerInterval: null,
  timerDuration: 15 * 60, // 15 минут в секундах
};

// Профили/Архетипы ощущений
const profiles = {
  visual: {
    title: 'Неоновый Эстет (Визуальный тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Эстетика пространства и визуальный флирт.<br><br>` +
          `<strong>👀 Как проявляется:</strong> Вас заводят приглушенный неоновый свет, красивые свечи, изысканное белье и постоянный зрительный контакт. Секс для вас начинается глазами, а неряшливая обстановка или выключенный свет могут полностью свести настрой на нет.<br><br>` +
          `<strong>💡 Главный совет:</strong> Сделайте акцент на атмосфере: повесьте неоновую ленту, зажгите свечи и выберите красивый комплект белья.`,
    tripwire: {
      title: 'Гайд «Эстетика Желаний: Визуальные якоря и атмосфера будуара»',
      desc: 'Практическое руководство по созданию чувственной атмосферы дома. Схемы расстановки света, чек-листы по выбору эротичного белья, основы визуального соблазнения и секреты интимной съемки для двоих.',
    }
  },
  auditory: {
    title: 'Астральный Резонатор (Слуховой тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Чувствительность к голосу, звукам и словам.<br><br>` +
          `<strong>🗣️ Как проявляется:</strong> Шепот на ухо, интонации, глубокий тембр партнера, ритм дыхания или расслабляющий саундтрек возбуждают вас сильнее любых прикосновений. Слова для вас — это прямое действие.<br><br>` +
          `<strong>💡 Главный совет:</strong> Попробуйте практики с повязкой на глазах (это обострит слух) и не бойтесь использовать грязные разговоры (Dirty Talk).`,
    tripwire: {
      title: 'Комплект «Голос Наслаждения: Аудиопрактики и разговорник Dirty Talk»',
      desc: 'Готовые речевые сценарии разной степени смелости, техники управления тоном голоса для возбуждения партнера и 3 авторских саундтрека с лечебными частотами (432Hz и 528Hz).',
    }
  },
  tactile: {
    title: 'Тактильный Алхимик (Осязательный тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Абсолютная чувствительность кожи к касаниям.<br><br>` +
          `<strong>🪶 Как проявляется:</strong> Каждый сантиметр вашего тела — эрогенная зона. Вы обожаете долгую прелюдию, качественный массаж, прикосновения перьями, шелком, льдом или теплым воском. Вы чувствуете мир кожей.<br><br>` +
          `<strong>💡 Главный совет:</strong> Удлиняйте прелюдию до максимума. Используйте повязку на глаза, чтобы полностью сосредоточиться на тактильных мурашках.`,
    tripwire: {
      title: 'Мануал «Шелк и Огонь: Искусство сенсорных игр и массажа»',
      desc: '10 пошаговых парных практик с закрытыми глазами, гид по температурным играм (безопасный воск, лед), а также техники расслабления триггерных точек для максимального раскрытия тела.',
    }
  },
  roles: {
    title: 'Мастер Ролевых Миров (Психологический тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Игры разума и смена контекстов.<br><br>` +
          `<strong>🎭 Как проявляется:</strong> Ваше возбуждение рождается в уме. Смена ролей, сценарии власти и подчинения, новые образы и психологические переключения помогают вам полностью отключить контроль, забыть о быте и раскрепоститься.<br><br>` +
          `<strong>💡 Главный совет:</strong> Начните с простых ролей (свидание незнакомцев) и обязательно договоритесь о надежном стоп-слове.`,
    tripwire: {
      title: 'Сборник «Театр Ощущений: 10 психологических сценариев для пар»',
      desc: 'Детальные карточки персонажей, правила психологической безопасности (согласие, стоп-слова), гайд по созданию образов без бюджета и пошаговый план перехода от фантазий к действию.',
    }
  },
  tech: {
    title: 'Кибер-Сенсорик (Технологический тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Открытость экспериментам и хай-тех девайсам.<br><br>` +
          `<strong>🔌 Как проявляется:</strong> Вы обожаете современные гаджеты, игрушки с управлением через приложение, вакуумно-волновые стимуляторы и синхронизацию девайсов на расстоянии. Технологии делают ваши ощущения ярче.<br><br>` +
          `<strong>💡 Главный совет:</strong> Попробуйте использовать парные смарт-девайсы, которыми ваш партнер может управлять с телефона, находясь даже в другом городе.`,
    tripwire: {
      title: 'Навигатор «Технологии Оргазма: Честный гид по современным девайсам»',
      desc: 'Подробный разбор 15 топовых гаджетов на рынке (для мужчин, женщин и пар), инструкции по синхронизации игрушек на расстоянии и сценарии их использования в прелюдии.',
    }
  },
  balanced: {
    title: 'Космический Странник (Гармоничный тип)',
    desc: `<strong>✨ Ваша суперсила:</strong> Идеальный баланс всех пяти органов чувств.<br><br>` +
          `<strong>🌌 Как проявляется:</strong> Вы не любите однообразие. Чтобы раскрыться полностью, вам нужен комплексный подход: красивое белье и полумрак (визуал), шепот и музыка (слух), нежные прикосновения (тактильность), интрига (роли).<br><br>` +
          `<strong>💡 Главный совет:</strong> Экспериментируйте с объединением разных практик в один вечер, создавая свой собственный уникальный ритуал удовольствия.`,
    tripwire: {
      title: 'Издание «Космический Микс: Интегральный гайд по 5 измерениям удовольствия»',
      desc: 'Универсальное практическое руководство, объединяющее лучшие приемы и упражнения для тренировки каждого из 5 органов чувств и создания вашего авторского ритуала близости.',
    }
  }
};

/**
 * Переключение экранов приложения
 */
function showScreen(screenName) {
  state.screen = screenName;
  
  // Экраны в DOM
  const screens = {
    welcome: document.getElementById('screen-welcome'),
    interactive: document.getElementById('screen-interactive'),
    results: document.getElementById('screen-results')
  };

  // Прячем все
  Object.values(screens).forEach(el => el.classList.add('hidden'));

  // Показываем нужный
  screens[screenName].classList.remove('hidden');

  // Дополнительная логика при входе на экран
  if (screenName === 'interactive') {
    renderDimmers();
    drawMap('star-map');
    window.notibot?.hapticImpact('soft');
  } else if (screenName === 'results') {
    const profile = calculateProfile();
    renderResults(profile);
    drawMap('result-map-preview', true);
    startTimer();
    window.notibot?.hapticNotification('success');
  } else if (screenName === 'welcome') {
    resetState();
  }

  // Обновляем высоту фрейма в Telegram WebApp
  setTimeout(() => {
    const height = Math.ceil(document.body.scrollHeight);
    window.notibot?._sendAction('set_height', { height: height + 60 });
  }, 100);
}

/**
 * Сброс состояния
 */
function resetState() {
  Object.keys(state.stars).forEach(key => {
    state.stars[key].value = 0;
  });
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  state.timerDuration = 15 * 60;
  
  const btnCreate = document.getElementById('btn-create-map');
  btnCreate.disabled = true;
  btnCreate.className = 'btn-primary w-full py-5 bg-slate-800 border border-space-border text-slate-400 rounded-2xl text-lg sm:text-xl font-bold tracking-widest font-orbitron transition-all duration-300 cursor-not-allowed';
}

/**
 * Отрисовка диммеров (слайдеров) в интерактивной панели
 */
function renderDimmers() {
  const container = document.getElementById('sliders-container');
  container.innerHTML = '';

  Object.values(state.stars).forEach(star => {
    const sliderDiv = document.createElement('div');
    sliderDiv.className = 'space-y-2';
    sliderDiv.innerHTML = `
      <div class="flex justify-between items-start mb-1 font-orbitron">
        <div class="flex flex-col flex-1 pr-4">
          <span class="flex items-center space-x-2.5 font-black uppercase tracking-wider text-sm sm:text-base" style="color: ${star.color}">
            <span class="w-3.5 h-3.5 rounded-full shadow-[0_0_8px_${star.color}]" style="background-color: ${star.color}"></span>
            <span>${star.name}</span>
          </span>
          <span class="text-sm sm:text-base text-slate-200 font-sans mt-1.5 leading-relaxed">${star.sub}</span>
        </div>
      </div>
      
      <div class="flex items-center space-x-3 bg-space-deep/60 rounded-xl p-2 border border-space-border/40 shadow-inner">
        <!-- Кнопка Минус -->
        <button 
          type="button" 
          id="btn-minus-${star.id}" 
          class="w-10 h-10 rounded-full border flex items-center justify-center text-slate-300 font-black hover:text-white hover:bg-white/5 active:scale-95 transition-all text-xl select-none"
          style="border-color: ${star.color}40;"
        >
          −
        </button>

        <!-- Ползунок -->
        <div class="flex-1 relative flex items-center">
          <input 
            type="range" 
            id="slider-${star.id}" 
            min="0" 
            max="100" 
            value="${star.value}" 
            class="neon-slider w-full cursor-pointer"
            style="--slider-color: ${star.color}"
          />
        </div>

        <!-- Кнопка Плюс -->
        <button 
          type="button" 
          id="btn-plus-${star.id}" 
          class="w-10 h-10 rounded-full border flex items-center justify-center text-slate-300 font-black hover:text-white hover:bg-white/5 active:scale-95 transition-all text-xl select-none"
          style="border-color: ${star.color}40;"
        >
          +
        </button>

        <!-- Проценты -->
        <span class="text-slate-100 font-black font-orbitron text-base sm:text-lg w-14 text-right shrink-0" id="value-display-${star.id}">
          ${star.value}%
        </span>
      </div>
    `;
    container.appendChild(sliderDiv);

    // Слушатели событий
    const btnMinus = sliderDiv.querySelector(`#btn-minus-${star.id}`);
    const btnPlus = sliderDiv.querySelector(`#btn-plus-${star.id}`);
    const sliderInput = sliderDiv.querySelector('input[type="range"]');

    const updateValue = (newValue) => {
      const clampedValue = Math.min(100, Math.max(0, newValue));
      const prevVal = star.value;
      star.value = clampedValue;

      sliderInput.value = clampedValue;
      document.getElementById(`value-display-${star.id}`).innerText = `${clampedValue}%`;

      // Haptic-отдача
      if (prevVal === 0 && clampedValue > 0) {
        window.notibot?.hapticSelection();
      } else if (Math.abs(clampedValue - prevVal) >= 10) {
        window.notibot?.hapticImpact('light');
      }

      drawMap('star-map');
      updateCreateButtonState();
    };

    btnMinus.addEventListener('click', () => {
      updateValue(star.value - 10);
      window.notibot?.hapticImpact('soft');
    });

    btnPlus.addEventListener('click', () => {
      updateValue(star.value + 10);
      window.notibot?.hapticImpact('soft');
    });

    sliderInput.addEventListener('input', (e) => {
      const val = parseInt(e.target.value);
      updateValue(val);
    });
  });
}

/**
 * Активация кнопки создания карты при зажигании 2+ звезд
 */
function updateCreateButtonState() {
  const activeCount = Object.values(state.stars).filter(s => s.value > 0).length;
  const btnCreate = document.getElementById('btn-create-map');
  const progressEl = document.getElementById('constellation-progress');
  
  if (progressEl) {
    if (activeCount === 0) {
      progressEl.innerText = "Зажгите звезды на небе или слайдерами (0/5)";
      progressEl.className = "text-[10px] font-bold text-slate-400 font-orbitron uppercase tracking-wider py-1 px-3 bg-slate-800/50 border border-slate-700/30 rounded-full inline-block transition-all duration-300";
    } else if (activeCount === 1) {
      progressEl.innerText = "Зажгите еще хотя бы одну звезду (активно: 1/5)";
      progressEl.className = "text-[10px] font-bold text-neon-pink font-orbitron uppercase tracking-wider py-1 px-3 bg-neon-pink/10 border border-neon-pink/20 rounded-full inline-block transition-all duration-300 animate-pulse";
    } else {
      progressEl.innerText = `Созвездие соткано! Настройте яркость звезд диммерами (${activeCount}/5)`;
      progressEl.className = "text-[10px] font-bold text-neon-green font-orbitron uppercase tracking-wider py-1 px-3 bg-neon-green/10 border border-neon-green/20 rounded-full inline-block transition-all duration-300";
    }
  }
  
  if (activeCount >= 2) {
    btnCreate.disabled = false;
    btnCreate.className = 'btn-primary w-full py-5 bg-gradient-to-r from-neon-cyan via-neon-purple to-neon-pink rounded-2xl text-white text-lg sm:text-xl font-black tracking-widest font-orbitron shadow-[0_0_20px_rgba(176,38,255,0.45)] hover:shadow-[0_0_30px_rgba(0,243,255,0.7)] transition-all duration-300 cursor-pointer btn-press';
  } else {
    btnCreate.disabled = true;
    btnCreate.className = 'btn-primary w-full py-5 bg-slate-800 border border-space-border text-slate-400 rounded-2xl text-lg sm:text-xl font-bold tracking-widest font-orbitron transition-all duration-300 cursor-not-allowed';
  }
}

/**
 * Отрисовка созвездия (звезд и соединительных линий) в SVG
 * @param {string} svgId ID элемента SVG
 * @param {boolean} isStaticPreview Статичный режим (без кликов)
 */
function drawMap(svgId, isStaticPreview = false) {
  const svg = document.getElementById(svgId);
  if (!svg) return;

  const linesGroup = svg.querySelector('#map-lines') || svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'g'));
  const starsGroup = svg.querySelector('#map-stars') || svg.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'g'));
  
  linesGroup.id = 'map-lines';
  starsGroup.id = 'map-stars';

  linesGroup.innerHTML = '';
  starsGroup.innerHTML = '';

  const starsList = Object.values(state.stars);

  // 1. Рисуем соединительные линии созвездия
  // Соединяем только те звезды, которые активированы (значение > 0)
  for (let i = 0; i < starsList.length; i++) {
    for (let j = i + 1; j < starsList.length; j++) {
      const s1 = starsList[i];
      const s2 = starsList[j];

      if (s1.value > 0 && s2.value > 0) {
        const avgVal = (s1.value + s2.value) / 2;
        const opacity = 0.2 + (avgVal / 100) * 0.8;
        const strokeWidth = 1.5 + (avgVal / 100) * 4.0; // Thicker lines

        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', s1.x);
        line.setAttribute('y1', s1.y);
        line.setAttribute('x2', s2.x);
        line.setAttribute('y2', s2.y);
        line.setAttribute('stroke', '#a5b4fc'); // Indigo-300 glow base
        line.setAttribute('stroke-width', strokeWidth);
        line.setAttribute('opacity', opacity);
        line.setAttribute('class', 'constellation-line');
        
        // Применяем встроенный в SVG неоновый фильтр
        const filterId = isStaticPreview ? 'neon-glow-preview' : 'neon-glow';
        line.setAttribute('filter', `url(#${filterId})`);
        
        linesGroup.appendChild(line);
      }
    }
  }

  // 2. Рисуем звезды
  starsList.forEach(star => {
    const isAct = star.value > 0;
    const sizeMultiplier = 1 + (star.value / 100) * 0.7;
    const baseRadius = isStaticPreview ? 10 : 16; // Larger base radius
    const radius = baseRadius * sizeMultiplier;

    // Группа для звезды
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    group.setAttribute('class', `star-group ${isAct ? 'star-pulse' : ''}`);
    group.style.setProperty('--glow-color', star.color);

    // Большой размытый неоновый круг (эффект свечения)
    if (isAct) {
      const glowCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      glowCircle.setAttribute('cx', star.x);
      glowCircle.setAttribute('cy', star.y);
      glowCircle.setAttribute('r', radius * 3.8);
      glowCircle.setAttribute('fill', star.color);
      glowCircle.setAttribute('opacity', (star.value / 100) * 0.28);
      glowCircle.style.filter = 'blur(12px)';
      group.appendChild(glowCircle);
    }

    // Тонкое внешнее кольцо
    const outerRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    outerRing.setAttribute('cx', star.x);
    outerRing.setAttribute('cy', star.y);
    outerRing.setAttribute('r', radius * (isAct ? 1.45 : 1.3));
    outerRing.setAttribute('fill', 'none');
    outerRing.setAttribute('stroke', star.color);
    outerRing.setAttribute('opacity', isAct ? '1' : '0.35');
    outerRing.setAttribute('stroke-width', isAct ? '2.5' : '1.5'); // Thicker rings
    outerRing.style.transition = 'all 0.3s ease';
    group.appendChild(outerRing);

    // Центральное ядро звезды
    const coreCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    coreCircle.setAttribute('cx', star.x);
    coreCircle.setAttribute('cy', star.y);
    coreCircle.setAttribute('r', radius * 0.7);
    coreCircle.setAttribute('fill', isAct ? '#ffffff' : '#0b0c20'); // Dark space fill when inactive
    coreCircle.setAttribute('stroke', star.color);
    coreCircle.setAttribute('stroke-width', isAct ? '0' : '2');
    coreCircle.setAttribute('opacity', isAct ? '1' : '0.6');
    coreCircle.setAttribute('class', 'star-node');
    if (isAct) {
      // Использовать SVG фильтр для свечения ядра звезды
      const filterId = isStaticPreview ? 'neon-glow-preview' : 'neon-glow-thick';
      coreCircle.setAttribute('filter', `url(#${filterId})`);
    }
    coreCircle.style.transition = 'all 0.3s ease';
    group.appendChild(coreCircle);

    // Текстовая подпись к звезде
    const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    label.setAttribute('x', star.labelX);
    label.setAttribute('y', star.labelY);
    label.setAttribute('text-anchor', star.textAnchor);
    label.setAttribute('class', `star-label ${isAct ? 'active' : ''}`);
    label.textContent = star.name;
    // Устанавливаем переменную цвета свечения для подписи
    label.style.setProperty('--glow-color', star.color);
    group.appendChild(label);

    // Интерактивная невидимая область для клика (Hit Target)
    if (!isStaticPreview) {
      const hitTarget = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      hitTarget.setAttribute('cx', star.x);
      hitTarget.setAttribute('cy', star.y);
      hitTarget.setAttribute('r', 32); // Huge click target
      hitTarget.setAttribute('fill', 'transparent');
      hitTarget.setAttribute('style', 'cursor: pointer; -webkit-tap-highlight-color: transparent;');
      
      hitTarget.addEventListener('click', () => {
        const targetValue = star.value > 0 ? 0 : 50;
        star.value = targetValue;

        const slider = document.getElementById(`slider-${star.id}`);
        if (slider) {
          slider.value = targetValue;
          document.getElementById(`value-display-${star.id}`).innerText = `${targetValue}%`;
        }

        window.notibot?.hapticSelection();
        drawMap(svgId);
        updateCreateButtonState();
      });
      group.appendChild(hitTarget);
    }

    starsGroup.appendChild(group);
  });
}

/**
 * Логика вычисления доминирующего профиля
 */
function calculateProfile() {
  const starsList = Object.values(state.stars);
  
  // Находим максимальное и второе максимальное значение
  const sorted = [...starsList].sort((a, b) => b.value - a.value);
  const maxVal = sorted[0].value;
  const secondVal = sorted[1].value;

  // Если все по нулям (профилактика)
  if (maxVal === 0) {
    return 'balanced';
  }

  // Если разница между первым и вторым меньше 15 процентов — считаем профиль сбалансированным
  if ((maxVal - secondVal) < 15) {
    return 'balanced';
  }

  return sorted[0].id;
}

/**
 * Вывод результатов и заполнение трипваера
 */
function renderResults(dominantId) {
  const profile = profiles[dominantId] || profiles.balanced;
  
  // 1. Тексты
  document.getElementById('profile-title').innerHTML = profile.title;
  document.getElementById('profile-description').innerHTML = profile.desc;
  
  document.getElementById('tripwire-title').innerHTML = profile.tripwire.title;
  document.getElementById('tripwire-desc').innerHTML = profile.tripwire.desc;

  // 2. Отрисовка полос прогресса в карточке
  const statsContainer = document.getElementById('result-stats');
  statsContainer.innerHTML = '';
  
  Object.values(state.stars).forEach(star => {
    const percent = star.value;
    const statRow = document.createElement('div');
    statRow.className = 'space-y-1.5';
    statRow.innerHTML = `
      <div class="flex justify-between items-end font-orbitron">
        <div class="flex flex-col flex-1 pr-4">
          <span class="font-bold uppercase tracking-wider text-xs sm:text-sm" style="color: ${star.color}">${star.name}</span>
          <span class="text-sm sm:text-base text-slate-200 font-sans mt-0.5 leading-normal">${star.sub}</span>
        </div>
        <span class="font-black text-slate-100 text-sm sm:text-base shrink-0">${percent}%</span>
      </div>
      <div class="h-2.5 w-full bg-space-deep rounded-full overflow-hidden border border-space-border/40 mt-1">
        <div class="h-full rounded-full transition-all duration-1000" 
             style="width: ${percent}%; background-color: ${star.color}; box-shadow: 0 0 12px ${star.color}">
        </div>
      </div>
    `;
    statsContainer.appendChild(statRow);
  });

  // 3. Формирование ссылки для записи в Telegram
  // Составляем текст сообщения с процентами
  const breakdown = Object.values(state.stars)
    .map(s => `${s.name}: ${s.value}%`)
    .join(', ');
  
  const textMessage = `Привет! Моя космическая карта желаний: ${breakdown} (Профиль: ${profile.title}). Хочу получить разбор моей карты желаний и записаться на консультацию!`;
  
  const consultantBot = 'your_consultant_username'; // Сюда подставьте нужный никнейм/бота
  const tgLink = `https://t.me/${consultantBot}?text=${encodeURIComponent(textMessage)}`;
  
  const btnConsultation = document.getElementById('btn-consultation');
  btnConsultation.href = tgLink;

  // Вешаем клик, открывающий ссылку через Notibot Bridge (если активен)
  btnConsultation.onclick = (e) => {
    if (window.notibot && typeof window.notibot.openLink === 'function') {
      e.preventDefault();
      window.notibot.openLink(tgLink);
    }
  };

  // Поведение для трипваер-кнопки
  const btnBuy = document.getElementById('btn-buy-tripwire');
  const payLink = 'https://notibot.ru/pay/tripwire_placeholder'; // Ссылка на оплату/трипваер
  btnBuy.onclick = (e) => {
    window.notibot?.hapticImpact('medium');
    if (window.notibot && typeof window.notibot.openLink === 'function') {
      e.preventDefault();
      window.notibot.openLink(payLink);
    } else {
      window.open(payLink, '_blank');
    }
  };
}

/**
 * Таймер обратного отсчета для трипваера (15 минут)
 */
function startTimer() {
  if (state.timerInterval) clearInterval(state.timerInterval);

  const timerDisplay = document.getElementById('countdown-timer');

  const updateDisplay = () => {
    const minutes = Math.floor(state.timerDuration / 60);
    const seconds = state.timerDuration % 60;
    
    const minStr = String(minutes).padStart(2, '0');
    const secStr = String(seconds).padStart(2, '0');
    
    timerDisplay.innerText = `${minStr}:${secStr}`;

    if (state.timerDuration <= 0) {
      clearInterval(state.timerInterval);
      // При окончании таймера прячем карту скидки или меняем кнопку
      document.getElementById('tripwire-card').style.opacity = '0.5';
      timerDisplay.innerText = 'СКИДКА ИСТЕКЛА';
      timerDisplay.className = 'text-[9px] font-bold text-slate-500 font-orbitron';
    }
    
    state.timerDuration--;
  };

  updateDisplay();
  state.timerInterval = setInterval(updateDisplay, 1000);
}

/**
 * Инициализация всех обработчиков кликов при старте
 */
function initEvents() {
  // Начать
  document.getElementById('btn-start').addEventListener('click', () => {
    showScreen('interactive');
  });

  // Создать карту
  document.getElementById('btn-create-map').addEventListener('click', () => {
    showScreen('results');
  });

  // Начать сначала
  document.getElementById('btn-reset').addEventListener('click', () => {
    showScreen('welcome');
  });
}

/**
 * Динамическое создание фоновых звезд случайного размера, цвета и скорости мерцания
 * (убирает эффект "сетки" и делает космос естественным и глубоким)
 */
function createBackgroundStars() {
  const container = document.querySelector('.stars-bg');
  if (!container) return;
  container.innerHTML = '';
  
  const count = 90;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 2.2 + 0.6; // размер от 0.6px до 2.8px
    const opacity = Math.random() * 0.75 + 0.25; // непрозрачность от 0.25 до 1.0
    
    // Разные цвета звезд: 70% белые, 15% нежно-голубые, 15% бледно-золотые
    let color = '#ffffff';
    const rand = Math.random();
    if (rand < 0.15) {
      color = '#a5f3fc'; // нежно-голубой
    } else if (rand < 0.3) {
      color = '#fef08a'; // бледно-золотой
    }
    
    star.style.position = 'absolute';
    star.style.left = `${x}%`;
    star.style.top = `${y}%`;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.backgroundColor = color;
    star.style.borderRadius = '50%';
    star.style.opacity = opacity;
    star.style.pointerEvents = 'none';
    
    // Легкое свечение для более крупных звезд
    if (size > 1.8) {
      star.style.boxShadow = `0 0 5px ${color}`;
    }
    
    // Анимация мерцания (случайная скорость и задержка старта)
    const duration = Math.random() * 4 + 2.5; // от 2.5s до 6.5s
    const delay = Math.random() * 5; // от 0s до 5s
    star.style.animation = `twinkle ${duration}s ease-in-out infinite`;
    star.style.animationDelay = `${delay}s`;
    
    container.appendChild(star);
  }
}

/**
 * Точка запуска
 */
function initApp() {
  initEvents();
  initIcons();
  createBackgroundStars();
  showScreen('welcome');
}

// Запуск
initApp();
