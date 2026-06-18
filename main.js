const programs = [
  {
    id: 1, category: 'home',
    tag: 'Флагман', name: 'Метод Усмановой',
    desc: 'Освоите технику и втянетесь в регулярные тренировки — без травм и через силу.',
    duration: '8 недель', emoji: '🔥', bestseller: true
  },
  {
    id: 2, category: 'home',
    tag: 'Марафон', name: 'Марафон Стройности',
    desc: 'Первый видимый результат за 21 день — уходит первый жир.',
    duration: '21 день', emoji: '⚡'
  },
  {
    id: 3, category: 'home',
    tag: 'Марафон', name: 'Упругая попа 1.0',
    desc: 'Первый объём и подтянутость ягодиц — с собственным весом.',
    duration: '4 недели', emoji: '🍑'
  },
  {
    id: 4, category: 'home',
    tag: 'Марафон', name: 'Упругая попа 2.0',
    desc: 'Плотные, упругие ягодицы — следующий уровень после 1.0.',
    duration: '6 недель', emoji: '🍑'
  },
  {
    id: 5, category: 'home',
    tag: 'Курс', name: 'Плоский живот',
    desc: 'Убрать вываливающийся живот тренировками на глубокие мышцы.',
    duration: '6 недель', emoji: '✨'
  },
  {
    id: 6, category: 'home',
    tag: 'Курс', name: 'Жиросжигающий',
    desc: 'Сжечь жир и проявить рельеф — за 6 недель интенсивных тренировок.',
    duration: '6 недель', emoji: '💥'
  },
  {
    id: 7, category: 'gym',
    tag: 'Зал', name: 'Программа для зала',
    desc: 'Мышцы снова растут — готовая программа на объём и форму.',
    duration: '8 недель', emoji: '🏋️'
  },
  {
    id: 8, category: 'postpartum',
    tag: 'Беременность', name: 'Курс для беременных',
    desc: 'Лёгкие роды и тело без перегрузки — безопасные тренировки на всех триместрах.',
    duration: '9 месяцев', emoji: '🤰'
  },
  {
    id: 9, category: 'postpartum',
    tag: 'После родов', name: 'Восстановление после родов',
    desc: 'Диастаз, тазовое дно, осанка, стройность — вернётесь в форму.',
    duration: '8 недель', emoji: '💕'
  },
  {
    id: 10, category: 'nutrition',
    tag: 'Бестселлер', name: 'ИИ-нутрициолог',
    desc: 'Питание, тренировки, анализы в кармане — едите без срывов.',
    duration: 'Постоянный', emoji: '🤖', bestseller: true
  },
  {
    id: 11, category: 'nutrition',
    tag: 'Питание', name: 'Курс по питанию',
    desc: 'Сбросить вес без диет и ограничений — меняете пищевые привычки навсегда.',
    duration: '4 недели', emoji: '🥗'
  },
];

const faqs = [
  {
    q: 'Подойдут ли программы начинающим?',
    a: 'Да! Все программы рассчитаны на разный уровень подготовки. Для новичков подойдёт «Метод Усмановой» — он строится от базовой техники и плавно увеличивает нагрузку без риска травм.'
  },
  {
    q: 'Сколько времени занимает тренировка?',
    a: 'В зависимости от программы: от 20 до 45 минут в день. Большинство программ требуют 3–4 тренировки в неделю. Расписание гибкое — занимайтесь когда удобно.'
  },
  {
    q: 'Можно ли заниматься дома без оборудования?',
    a: 'Большинство программ рассчитаны на домашние тренировки с собственным весом. Для ряда программ понадобятся резинки или небольшие гантели — список указан в описании курса.'
  },
  {
    q: 'На какой срок предоставляется доступ?',
    a: 'Доступ к программе предоставляется на 12 месяцев с момента покупки. За это время вы сможете пройти курс несколько раз и закрепить результат.'
  },
  {
    q: 'Доступна ли рассрочка?',
    a: 'Да, доступна беспроцентная рассрочка через банк-партнёр на срок от 3 до 12 месяцев. Оформляется прямо при оплате без визита в банк.'
  },
  {
    q: 'Работают ли программы за границей?',
    a: 'Да, платформа работает в любой стране. Для корректной работы рекомендуем отключить VPN. Оплата возможна картами иностранных банков через альтернативные способы.'
  },
  {
    q: 'Как получить доступ после оплаты?',
    a: 'Сразу после оплаты на вашу почту придёт письмо с логином и паролем. Войдите в личный кабинет на сайте или в мобильном приложении — программа уже будет доступна.'
  },
  {
    q: 'Что если я не вижу доступ к курсу?',
    a: 'Проверьте папку «Спам» — письмо могло попасть туда. Если письма нет, напишите в <a href="#">службу заботы</a> в Telegram или на почту — решим в течение нескольких часов.'
  },
];

// ── PROGRAMS ──
function getGradient(category) {
  const gradients = {
    home: 'linear-gradient(135deg,#FFE8DC,#FFD0B5)',
    gym: 'linear-gradient(135deg,#D1E8FF,#B5D5FF)',
    postpartum: 'linear-gradient(135deg,#FFD1E8,#FFB5D5)',
    nutrition: 'linear-gradient(135deg,#D1FFD8,#B5FFBF)',
  };
  return gradients[category] || gradients.home;
}

function renderPrograms(filter) {
  const grid = document.getElementById('programsGrid');
  const list = filter === 'all' ? programs : programs.filter(p => p.category === filter);

  grid.innerHTML = list.map(p => `
    <div class="program-card${p.bestseller ? ' featured' : ''}">
      <div class="program-img-placeholder" style="background:${getGradient(p.category)}">
        <span style="font-size:52px">${p.emoji}</span>
      </div>
      <div class="program-body">
        <span class="program-tag">${p.tag}${p.bestseller ? ' 🔥' : ''}</span>
        <div class="program-name">${p.name}</div>
        <p class="program-desc">${p.desc}</p>
        <div class="program-footer">
          <span class="program-duration">🕐 ${p.duration}</span>
          ${p.bestseller
            ? `<span class="bestseller-badge">БЕСТСЕЛЛЕР</span>`
            : ''
          }
          <button class="btn-secondary" onclick="openModal()">Подробнее</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterPrograms(filter, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPrograms(filter);
}

// ── FAQ ──
function renderFaq() {
  const faqList = document.getElementById('faqList');
  faqList.innerHTML = faqs.map((item, i) => `
    <div class="faq-item" id="faq-${i}">
      <button class="faq-question" onclick="toggleFaq(${i})" aria-expanded="false">
        <span class="faq-question-text">${item.q}</span>
        <span class="faq-icon">+</span>
      </button>
      <div class="faq-answer">
        <p>${item.a}</p>
      </div>
    </div>
  `).join('');
}

function toggleFaq(i) {
  const item = document.getElementById('faq-' + i);
  const btn = item.querySelector('.faq-question');
  const isOpen = item.classList.contains('open');

  document.querySelectorAll('.faq-item.open').forEach(el => {
    el.classList.remove('open');
    el.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
  });

  if (!isOpen) {
    item.classList.add('open');
    btn.setAttribute('aria-expanded', 'true');
  }
}

// ── MODAL ──
let autoCloseTimer = null;

function resetForm() {
  document.getElementById('formContent').style.display = '';
  document.getElementById('formSuccess').style.display = 'none';
  document.getElementById('leadForm').reset();
  ['name', 'phone'].forEach(id => document.getElementById(id).classList.remove('error'));
}

function openModal() {
  resetForm();
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (autoCloseTimer !== null) {
    clearTimeout(autoCloseTimer);
    autoCloseTimer = null;
  }
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === e.currentTarget) closeModal();
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── FORM ──
const REQUIRED_FIELDS = ['name', 'phone'];

function validateField(el) {
  const hasValue = el.value.trim().length > 0;
  el.classList.toggle('error', !hasValue);
  return hasValue;
}

function submitForm(e) {
  e.preventDefault();
  const valid = REQUIRED_FIELDS
    .map(id => validateField(document.getElementById(id)))
    .every(Boolean);

  if (!valid) return;

  document.getElementById('formContent').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';

  autoCloseTimer = setTimeout(closeModal, 3000);
}

REQUIRED_FIELDS.forEach(id => {
  document.getElementById(id).addEventListener('input', function() {
    validateField(this);
  });
});

// ── MISC ──
function scrollToFaq() {
  document.getElementById('faq').scrollIntoView({ behavior: 'smooth' });
}

// ── INIT ──
renderPrograms('all');
renderFaq();
