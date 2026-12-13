"use strict";

/* =========================================================
   1. ДАНІ: тут можна змінювати тексти та додавати риб
   ========================================================= */

// Щоб показати справжнє фото, покладіть файл у папку images
// поруч з index.html і впишіть шлях, наприклад: photo: "images/korop.jpg"
const FISH = [
  {
    type: "peaceful", photo: "", color: "#ffd166", shape: [1, 1.15],
    name: { uk: "Короп", en: "Carp" },
    bait: { uk: "кукурудза, бойли, черв'як", en: "sweetcorn, boilies, worm" },
    feed: { uk: "макуха, горохова каша", en: "oilseed cake, pea porridge" },
    about: { uk: "Сильна й обережна риба. Потрібна міцна снасть і терпіння.", en: "A strong, cautious fish. Bring sturdy tackle and patience." }
  },
  {
    type: "peaceful", photo: "", color: "#ffb86b", shape: [0.85, 1.2],
    name: { uk: "Карась", en: "Crucian carp" },
    bait: { uk: "черв'як, опариш, манка", en: "worm, maggot, semolina paste" },
    feed: { uk: "панірувальні сухарі з макухою", en: "breadcrumbs with oilseed cake" },
    about: { uk: "Любить тихі замулені водойми. Шукайте його біля очерету.", en: "Likes quiet, muddy water. Look for it near the reeds." }
  },
  {
    type: "peaceful", photo: "", color: "#9bd3ff", shape: [0.95, 1.4],
    name: { uk: "Лящ", en: "Bream" },
    bait: { uk: "опариш, мотиль, перловка", en: "maggot, bloodworm, pearl barley" },
    feed: { uk: "солодка суміш із сухарями", en: "sweet breadcrumb mix" },
    about: { uk: "Ходить зграями на глибині, часто клює на світанку.", en: "Shoals in deep water and often bites at dawn." }
  },
  {
    type: "peaceful", photo: "", color: "#6df9ff", shape: [0.95, 0.9],
    name: { uk: "Плітка", en: "Roach" },
    bait: { uk: "мотиль, опариш, тісто", en: "bloodworm, maggot, dough" },
    feed: { uk: "дрібна суміш невеликими порціями", en: "fine groundbait, little and often" },
    about: { uk: "Клює майже цілий рік. Добра риба для новачка.", en: "Bites almost all year. A great fish for beginners." }
  },
  {
    type: "peaceful", photo: "", color: "#a3ff12", shape: [1, 1.05],
    name: { uk: "Лин", en: "Tench" },
    bait: { uk: "черв'як, опариш, кукурудза", en: "worm, maggot, sweetcorn" },
    feed: { uk: "темна суміш із рубаним черв'яком", en: "dark mix with chopped worm" },
    about: { uk: "Тримається в заростях. Добре клює теплими тихими ранками.", en: "Stays among weeds. Bites well on warm, still mornings." }
  },
  {
    type: "predator", photo: "", color: "#7dffb2", shape: [1.25, 0.65],
    name: { uk: "Щука", en: "Pike" },
    bait: { uk: "живець, блешня, воблер", en: "live bait, spoon, crankbait" },
    feed: { uk: "не потрібна", en: "not needed" },
    about: { uk: "Полює із засідки біля трави та корчів. Ставте металевий повідець.", en: "Ambushes prey near weeds and snags. Use a wire leader." }
  },
  {
    type: "predator", photo: "", color: "#ff77ba", shape: [0.95, 1.05], stripes: true,
    name: { uk: "Окунь", en: "Perch" },
    bait: { uk: "черв'як, мала блешня, силікон", en: "worm, small spinner, soft lure" },
    feed: { uk: "не обов'язкова, взимку допомагає мотиль", en: "optional, bloodworm helps in winter" },
    about: { uk: "Ходить зграйками. Спіймали одного? Закиньте туди ж.", en: "Moves in schools. Caught one? Cast to the same spot." }
  },
  {
    type: "predator", photo: "", color: "#c4b5fd", shape: [1.15, 0.78], stripes: true,
    name: { uk: "Судак", en: "Zander" },
    bait: { uk: "живець, силікон на джиг-голівці, воблер", en: "live bait, soft lure on a jig, crankbait" },
    feed: { uk: "не потрібна", en: "not needed" },
    about: { uk: "Любить чисту воду й тверде дно. Активний у сутінках.", en: "Prefers clear water and a firm bottom. Active at dusk." }
  }
];

const SEASONS = {
  spring: {
    uk: {
      tips: [
        "Вода прогрівається поступово: у сонячні дні риба частіше виходить на мілководдя.",
        "Добре працюють тваринні наживки: черв'як, опариш, мотиль."
      ],
      note: "Навесні діє нерестова заборона. Перед виїздом перевірте, де й чим можна ловити."
    },
    en: {
      tips: [
        "Water warms up gradually: on sunny days fish move into the shallows more often.",
        "Animal baits work well: worm, maggot, bloodworm."
      ],
      note: "There is a spawning ban in spring. Check where and how you may fish before you go."
    }
  },
  summer: {
    uk: {
      tips: [
        "У спеку ловіть зранку або ввечері, а вдень шукайте глибину й тінь.",
        "Добре йдуть рослинні наживки: кукурудза, перловка, тісто."
      ],
      note: "Візьміть воду та головний убір: біля води легко перегрітися й не помітити цього."
    },
    en: {
      tips: [
        "In the heat, fish early or late. At midday look for depth and shade.",
        "Plant baits do well: sweetcorn, pearl barley, dough."
      ],
      note: "Bring water and a hat: by the water it is easy to overheat without noticing."
    }
  },
  autumn: {
    uk: {
      tips: [
        "Перед зимою риба активно годується, особливо щука й судак.",
        "Поверніться до черв'яка, опариша та мотиля, а прикормки давайте менше, ніж улітку."
      ],
      note: "Дні коротшають і холоднішають: візьміть ліхтарик і теплий одяг."
    },
    en: {
      tips: [
        "Fish feed hard before winter, especially pike and zander.",
        "Go back to worm, maggot and bloodworm, and use less groundbait than in summer."
      ],
      note: "Days get shorter and colder: bring a torch and warm clothes."
    }
  },
  winter: {
    uk: {
      tips: [
        "Риба малорухлива й тримається глибше: не поспішайте, беріть тонку волосінь і малі гачки.",
        "Найкраще працюють мотиль і опариш. Прикормки потрібно зовсім трохи."
      ],
      note: "Виходьте лише на міцний прозорий лід, не тонший за 10 см, і не самі. Білий або пухкий лід небезпечний. Не ловіть на зимувальних ямах у період заборони."
    },
    en: {
      tips: [
        "Fish are sluggish and stay deeper: take it slow, use a fine line and small hooks.",
        "Bloodworm and maggot work best. Use very little groundbait."
      ],
      note: "Only go on clear, solid ice at least 10 cm thick, and never alone. White or porous ice is dangerous. Do not fish wintering pits during the closed period."
    }
  }
};

const WEATHER = {
  clear: {
    uk: "Яскраве сонце робить рибу обережнішою: не кидайте тінь на воду й беріть тоншу волосінь.",
    en: "Bright sun makes fish warier: keep your shadow off the water and use a finer line."
  },
  cloudy: {
    uk: "Похмурий день зі стабільним тиском зазвичай вдалий: риба сміливіше виходить годуватися.",
    en: "An overcast day with steady pressure is usually good: fish feed more boldly."
  },
  wet: {
    uk: "Тихий дощ або легкий сніг часто не заважають кльову. У грозу не ловіть: вудка притягує блискавку.",
    en: "Light rain or snow often does not spoil the bite. Never fish in a thunderstorm: a rod can attract lightning."
  },
  wind: {
    uk: "На відкритій воді помірний вітер зганяє корм до берега, у який дме. У сильний вітер беріть важче оснащення.",
    en: "On open water a moderate wind pushes food to the bank it blows onto. In strong wind use a heavier rig."
  }
};

const TEXT = {
  uk: {
    pageTitle: "FishMaster: поради для рибалок",
    menuLabel: "Головне меню",
    navHome: "Головна",
    navFeed: "Корм",
    navTips: "Поради",
    navPhotos: "Фотки риб",
    navReviews: "Відгуки",
    homeTitle: "Про наш сайт",
    homeText: "Сайт FishMaster для тих, хто любить риболовлю: тут є підбір корму під рибу, поради за сезоном і погодою, фотки риб та відгуки.",
    ctaFeed: "Підібрати корм",
    ctaTips: "Подивитися поради",
    nowPrefix: "Зараз",
    feedTitle: "Який корм для якої риби",
    feedLead: "Наживка йде на гачок, а прикормка приваблює рибу до місця ловлі.",
    filterLabel: "Тип риби",
    filterAll: "Усі",
    filterPeaceful: "Мирна риба",
    filterPredator: "Хижа риба",
    bait: "Наживка",
    groundbait: "Прикормка",
    tipsTitle: "Поради за сезоном і погодою",
    tipsLead: "Сезон уже обрано за сьогоднішньою датою. Позначте, яка погода за вікном.",
    seasonLabel: "Сезон",
    weatherLabel: "Погода",
    spring: "Весна",
    summer: "Літо",
    autumn: "Осінь",
    winter: "Зима",
    clear: "Ясно",
    cloudy: "Хмарно",
    wet: "Опади",
    wind: "Вітер",
    photosTitle: "Фотки риб",
    reviewsTitle: "Відгуки",
    nameLabel: "Ім'я",
    emailLabel: "Пошта (не обов'язково)",
    emailHint: "Пошту не показуємо й поки що не зберігаємо.",
    commentLabel: "Коментар",
    send: "Додати коментар",
    commentsHeading: "Коментарі людей",
    noComments: "Поки що коментарів немає. Напишіть перший.",
    emptyError: "Заповніть ім'я та коментар: самих пробілів недостатньо.",
    notSaved: "Коментар додано, але браузер не дав його зберегти: після перезавантаження він зникне.",
    delete: "Видалити",
    confirmDelete: "Видалити цей коментар?",
    footer: "Перед виїздом перевіряйте чинні заборони на вилов у своєму регіоні."
  },
  en: {
    pageTitle: "FishMaster: tips for anglers",
    menuLabel: "Main menu",
    navHome: "Home",
    navFeed: "Bait",
    navTips: "Tips",
    navPhotos: "Fish photos",
    navReviews: "Reviews",
    homeTitle: "About our site",
    homeText: "FishMaster is a site for fishing fans: bait by fish species, weather and season tips, fish photos and reviews.",
    ctaFeed: "Choose bait",
    ctaTips: "See the tips",
    nowPrefix: "It's",
    feedTitle: "Which bait for which fish",
    feedLead: "Bait goes on the hook, groundbait draws fish to your spot.",
    filterLabel: "Fish type",
    filterAll: "All",
    filterPeaceful: "Non-predators",
    filterPredator: "Predators",
    bait: "Bait",
    groundbait: "Groundbait",
    tipsTitle: "Tips for the season and weather",
    tipsLead: "The season is picked from today's date. Mark what the weather is like outside.",
    seasonLabel: "Season",
    weatherLabel: "Weather",
    spring: "Spring",
    summer: "Summer",
    autumn: "Autumn",
    winter: "Winter",
    clear: "Sunny",
    cloudy: "Cloudy",
    wet: "Rain or snow",
    wind: "Windy",
    photosTitle: "Fish photos",
    reviewsTitle: "Reviews",
    nameLabel: "Name",
    emailLabel: "Email (optional)",
    emailHint: "Your email is not shown and is not stored yet.",
    commentLabel: "Comment",
    send: "Add comment",
    commentsHeading: "People's comments",
    noComments: "No comments yet. Write the first one.",
    emptyError: "Fill in your name and comment: spaces alone are not enough.",
    notSaved: "Comment added, but the browser could not save it: it will disappear after a reload.",
    delete: "Delete",
    confirmDelete: "Delete this comment?",
    footer: "Check the current fishing bans in your area before you go."
  }
};

/* =========================================================
   2. ЗБЕРЕЖЕННЯ В БРАУЗЕРІ
   ========================================================= */

const LANG_KEY = "fishmaster-lang";
const REVIEWS_KEY = "fishmaster-reviews";

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch (error) {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    return false;
  }
}

function loadReviews() {
  const data = load(REVIEWS_KEY, []);
  if (!Array.isArray(data)) return [];
  return data.filter((item) => item && typeof item.name === "string" && typeof item.text === "string");
}

/* =========================================================
   3. СТАН САЙТУ
   ========================================================= */

// Місяці в JavaScript рахуються з нуля: 0 це січень, 11 це грудень
function seasonByMonth(month) {
  if (month === 11 || month <= 1) return "winter";
  if (month <= 4) return "spring";
  if (month <= 7) return "summer";
  return "autumn";
}

const currentSeason = seasonByMonth(new Date().getMonth());

const state = {
  lang: load(LANG_KEY, "uk") === "en" ? "en" : "uk",
  filter: "all",
  season: currentSeason,
  weather: "cloudy",
  reviews: loadReviews(),
  formError: ""
};

/* =========================================================
   4. МАЛЮВАННЯ СТОРІНКИ
   ========================================================= */

const byId = (id) => document.getElementById(id);
const t = (key) => TEXT[state.lang][key];

// Створює елемент. textContent безпечний: чужий HTML не виконається
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Малюнок риби, поки немає справжнього фото
function fishDrawing({ shape: [width, height], stripes }) {
  return `
    <svg viewBox="0 0 200 110" aria-hidden="true" fill="none" stroke="currentColor"
         stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <g transform="translate(96 55) scale(${width} ${height})">
        <path vector-effect="non-scaling-stroke" fill="currentColor" fill-opacity="0.16"
              d="M-62 0C-40-36 22-36 48-7L74-24Q64 0 74 24L48 7C22 36-40 36-62 0Z"/>
        <path vector-effect="non-scaling-stroke" d="M-28-22Q-17 0-28 22"/>
        ${stripes ? '<path vector-effect="non-scaling-stroke" d="M-6-23V19M12-22V18M29-15V12"/>' : ""}
        <circle cx="-43" cy="-6" r="3.5" fill="currentColor" stroke="none"/>
      </g>
    </svg>`;
}

function fishPicture(fish) {
  const box = el("div", "fish-picture");
  box.style.color = fish.color;

  const showDrawing = () => { box.innerHTML = fishDrawing(fish); };

  if (!fish.photo) {
    showDrawing();
    return box;
  }

  const image = document.createElement("img");
  image.alt = fish.name[state.lang];
  image.loading = "lazy";
  image.addEventListener("error", showDrawing); // якщо файл не знайдено
  image.src = fish.photo;
  box.append(image);
  return box;
}

function renderFeed() {
  const visible = FISH.filter((fish) => state.filter === "all" || fish.type === state.filter);

  byId("feed-list").replaceChildren(...visible.map((fish) => {
    const card = el("article", "card");
    const facts = el("dl", "facts");
    facts.append(
      el("dt", "", t("bait")), el("dd", "", fish.bait[state.lang]),
      el("dt", "", t("groundbait")), el("dd", "", fish.feed[state.lang])
    );
    card.append(fishPicture(fish), el("h3", "", fish.name[state.lang]), facts);
    return card;
  }));
}

function renderPhotos() {
  byId("fish-list").replaceChildren(...FISH.map((fish) => {
    const card = el("article", "card");
    card.append(
      fishPicture(fish),
      el("h3", "", fish.name[state.lang]),
      el("p", "", fish.about[state.lang])
    );
    return card;
  }));
}

function renderNow() {
  const info = SEASONS[currentSeason][state.lang];
  byId("now-title").textContent = `${t("nowPrefix")} ${t(currentSeason).toLowerCase()}`;
  byId("now-tip").textContent = info.tips[0];
  byId("now-note").textContent = info.note;
}

function renderTips() {
  const info = SEASONS[state.season][state.lang];
  const lines = [...info.tips, WEATHER[state.weather][state.lang]];
  byId("tips-list").replaceChildren(...lines.map((line) => el("li", "", line)));
  byId("tips-note").textContent = info.note;
}

function renderReviews() {
  byId("comments-empty").hidden = state.reviews.length > 0;
  const locale = state.lang === "uk" ? "uk-UA" : "en-GB";

  byId("comments-list").replaceChildren(...state.reviews.map((review) => {
    const card = el("article", "comment-card");
    const head = el("div", "comment-head");
    const date = el("time", "", new Date(review.date).toLocaleDateString(locale));
    const remove = el("button", "", t("delete"));

    remove.type = "button";
    remove.addEventListener("click", () => deleteReview(review.id));

    head.append(el("strong", "", review.name), date, remove);
    card.append(head, el("p", "", review.text));
    return card;
  }));
}

function renderFormError() {
  const box = byId("form-error");
  box.hidden = !state.formError;
  box.textContent = state.formError ? t(state.formError) : "";
}

// Позначає натиснуту кнопку в групі
function markPressed(groupSelector, key, value) {
  document.querySelectorAll(`${groupSelector} button`).forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset[key] === value));
  });
}

function setLang(lang) {
  state.lang = lang;
  save(LANG_KEY, lang);

  document.documentElement.lang = lang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-label]").forEach((node) => {
    node.setAttribute("aria-label", t(node.dataset.i18nLabel));
  });

  markPressed(".lang-box", "lang", lang);
  renderNow();
  renderFeed();
  renderTips();
  renderPhotos();
  renderReviews();
  renderFormError();
}

// Відкриває вкладку за адресою: index.html#feed, index.html#tips тощо.
// Завдяки цьому працює кнопка «Назад» і оновлення сторінки
function showTab() {
  const hash = location.hash.slice(1);
  const tab = byId(`tab-${hash}`) ? hash : "home";

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tab}`);
  });
  document.querySelectorAll(".menu a").forEach((link) => {
    if (link.dataset.tab === tab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  window.scrollTo(0, 0);
}

/* =========================================================
   5. ДІЇ КОРИСТУВАЧА
   ========================================================= */

function onChoose(groupId, key, apply) {
  byId(groupId).addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    apply(button.dataset[key]);
    markPressed(`#${groupId}`, key, button.dataset[key]);
  });
}

function addReview(event) {
  event.preventDefault();

  const nameInput = byId("name-input");
  const commentInput = byId("comment-input");
  const name = nameInput.value.trim();
  const text = commentInput.value.trim();

  if (!name || !text) {
    state.formError = "emptyError";
    renderFormError();
    (name ? commentInput : nameInput).focus();
    return;
  }

  // Пошту навмисно не зберігаємо: без сервера її нікуди надсилати
  state.reviews.unshift({ id: Date.now(), name, text, date: new Date().toISOString() });
  state.formError = save(REVIEWS_KEY, state.reviews) ? "" : "notSaved";

  event.target.reset();
  renderReviews();
  renderFormError();
}

function deleteReview(id) {
  if (!confirm(t("confirmDelete"))) return;
  state.reviews = state.reviews.filter((review) => review.id !== id);
  save(REVIEWS_KEY, state.reviews);
  renderReviews();
}

/* =========================================================
   6. ЗАПУСК
   ========================================================= */

onChoose("feed-filter", "filter", (value) => { state.filter = value; renderFeed(); });
onChoose("season-filter", "season", (value) => { state.season = value; renderTips(); });
onChoose("weather-filter", "weather", (value) => { state.weather = value; renderTips(); });

document.querySelectorAll(".lang-box button").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.lang));
});

byId("review-form").addEventListener("submit", addReview);
window.addEventListener("hashchange", showTab);

markPressed("#season-filter", "season", state.season);
markPressed("#weather-filter", "weather", state.weather);
setLang(state.lang);
showTab();
