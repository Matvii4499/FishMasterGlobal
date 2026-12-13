var currentLang = "uk";
var currentSeason = "spring";

var seasonTips = {
  spring: {
    uk: "Весна: вода прогрівається поступово, риба частіше стоїть ближче до мілководдя в сонячну погоду.",
    en: "Spring: water warms up gradually, fish often stay closer to shallows on sunny days."
  },
  summer: {
    uk: "Літо: у спеку краще ловити зранку або ввечері, а вдень шукати глибші місця чи тінь.",
    en: "Summer: better to fish early morning or evening, and look for deeper water or shade at noon."
  },
  autumn: {
    uk: "Осінь: при помірному вітрі та стабільному тиску добре реагує на наживки, риба збирається кучніше.",
    en: "Autumn: with moderate wind and steady pressure fish respond well to baits and gather closer."
  }
};

function openTab(tabName, e) {
  if (e) e.preventDefault();

  var panels = document.querySelectorAll(".tab-panel");
  for (var i = 0; i < panels.length; i++) {
    panels[i].classList.remove("active");
  }

  var activePanel = document.getElementById("tab-" + tabName);
  if (activePanel) activePanel.classList.add("active");

  var btns = document.querySelectorAll(".menu-btn");
  for (var j = 0; j < btns.length; j++) {
    btns[j].classList.remove("active");
    if (btns[j].getAttribute("data-tab") === tabName) {
      btns[j].classList.add("active");
    }
  }
}

function showSeason(season, btn) {
  currentSeason = season;

  var seasonBtns = document.querySelectorAll(".season-btn");
  for (var i = 0; i < seasonBtns.length; i++) {
    seasonBtns[i].classList.remove("active");
  }
  if (btn) btn.classList.add("active");

  var box = document.getElementById("tips-text");
  if (box && seasonTips[season]) {
    box.innerHTML = "<p>" + seasonTips[season][currentLang] + "</p>";
  }
}

function setLang(lang) {
  currentLang = lang;

  document.getElementById("lang-uk").classList.toggle("active", lang === "uk");
  document.getElementById("lang-en").classList.toggle("active", lang === "en");

  var texts = document.querySelectorAll(".lang");
  for (var i = 0; i < texts.length; i++) {
    var val = texts[i].getAttribute("data-" + lang);
    if (val) texts[i].textContent = val;
  }

  var inputs = document.querySelectorAll("[data-ph-uk]");
  for (var j = 0; j < inputs.length; j++) {
    var ph = inputs[j].getAttribute("data-ph-" + lang);
    if (ph) inputs[j].placeholder = ph;
  }

  var activeSeasonBtn = document.querySelector(".season-btn.active");
  showSeason(currentSeason, activeSeasonBtn);
}

function makeFishGrid() {
  var list = document.getElementById("fish-list");
  if (!list) return;

  list.innerHTML = "";
  for (var i = 0; i < 8; i++) {
    var card = document.createElement("div");
    card.className = "fish-card";
    card.innerHTML =
      '<div class="fish-card-title"><span class="lang" data-uk="про рибу" data-en="about fish">про рибу</span></div>' +
      '<div class="fish-card-photo">(фото)</div>';
    list.appendChild(card);
  }
}

function escapeText(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sendReview(e) {
  e.preventDefault();

  var nameEl = document.getElementById("name-input");
  var emailEl = document.getElementById("email-input");
  var commentEl = document.getElementById("comment-input");

  var name = nameEl.value.trim();
  var email = emailEl.value.trim();
  var comment = commentEl.value.trim();

  if (!name || !comment) return;

  var list = document.getElementById("comments-list");
  var item = document.createElement("div");
  item.className = "comment-card";
  item.innerHTML =
    '<div class="comment-author">' +
    escapeText(name) +
    (email ? " (" + escapeText(email) + ")" : "") +
    "</div>" +
    "<div>" +
    escapeText(comment) +
    "</div>";

  list.insertBefore(item, list.firstChild);

  nameEl.value = "";
  emailEl.value = "";
  commentEl.value = "";
}

makeFishGrid();
showSeason("spring", document.querySelector(".season-btn"));
setLang("uk");
