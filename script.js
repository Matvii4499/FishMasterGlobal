// Список риб. Щоб додати фото, впишіть шлях, наприклад: photo: "images/korop.jpg"
const fish = [
  { photo: "", uk: ["Короп", "кукурудза, бойли, черв'як"], en: ["Carp", "sweetcorn, boilies, worm"] },
  { photo: "", uk: ["Карась", "черв'як, опариш, манка"], en: ["Crucian carp", "worm, maggot, semolina"] },
  { photo: "", uk: ["Лящ", "опариш, мотиль, перловка"], en: ["Bream", "maggot, bloodworm, pearl barley"] },
  { photo: "", uk: ["Щука", "живець, блешня, воблер"], en: ["Pike", "live bait, spoon, crankbait"] },
  { photo: "", uk: ["Окунь", "черв'як, мала блешня, силікон"], en: ["Perch", "worm, small spinner, soft lure"] },
  { photo: "", uk: ["Судак", "живець, силікон, воблер"], en: ["Zander", "live bait, soft lure, crankbait"] }
];

const baitLabel = { uk: "Приманка:", en: "Bait:" };
let lang = "uk";

function showFeed() {
  let html = "";
  for (const item of fish) {
    const [name, bait] = item[lang];
    html += `<div class="card"><h3>🐟 ${name}</h3><p class="bait"><b>${baitLabel[lang]}</b> ${bait}</p></div>`;
  }
  document.getElementById("feed-list").innerHTML = html;
}

function showPhotos() {
  let html = "";
  for (const item of fish) {
    const name = item[lang][0];
    const picture = item.photo
      ? `<img src="${item.photo}" alt="${name}">`
      : `<div class="empty">🐟</div>`;
    html += `<figure>${picture}<figcaption>${name}</figcaption></figure>`;
  }
  document.getElementById("photo-list").innerHTML = html;
}

function showPage() {
  let page = location.hash.slice(1);
  if (page !== "feed" && page !== "photos") {
    page = "home";
  }
  for (const section of document.querySelectorAll("section")) {
    section.classList.toggle("active", section.id === page);
  }
  for (const link of document.querySelectorAll("nav a")) {
    link.classList.toggle("active", link.hash === "#" + page);
  }
}

function setLang(newLang) {
  lang = newLang;
  document.documentElement.lang = lang;
  for (const element of document.querySelectorAll("[data-uk]")) {
    element.textContent = element.dataset[lang];
  }
  for (const link of document.querySelectorAll(".lang a")) {
    link.classList.toggle("active", link.dataset.lang === lang);
  }
  showFeed();
  showPhotos();
}

for (const link of document.querySelectorAll(".lang a")) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    setLang(link.dataset.lang);
  });
}

window.addEventListener("hashchange", showPage);

setLang("uk");
showPage();
