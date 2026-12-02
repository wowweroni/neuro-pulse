"use strict";

const categories = new Map([
  ["all", "Все"], ["models", "Модели ИИ"], ["ru", "Россия"],
  ["practice", "Инструменты / практика"], ["humor", "Мемы / юмор"],
  ["people", "Знаменитости"], ["us", "ИИ США"], ["china", "ИИ Китая"],
  ["marketing", "Реклама и маркетинг"]
]);
const tz = "Europe/Moscow";
const formatDate = new Intl.DateTimeFormat("ru", {dateStyle:"long", timeZone:tz});
const formatStamp = new Intl.DateTimeFormat("ru", {dateStyle:"short", timeStyle:"short", timeZone:tz});
const formatDayKey = new Intl.DateTimeFormat("sv-SE", {dateStyle:"short", timeZone:tz});
const get = (id) => document.getElementById(id);
let edition = JSON.parse(get("edition").textContent);
let active = categories.has(location.hash.slice(1)) ? location.hash.slice(1) : "all";
let archiveDay = null;
let archiveMode = false;
const pageSize = 12;
let visible = pageSize;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}
function publicUrl(url) {
  try {
    const target = new URL(url);
    if (["https:", "http:"].includes(target.protocol) && !target.username && !target.password) {
      return target.href;
    }
  } catch { /* Leave malformed URLs as plain text. */ }
  return "";
}
function sourceLink(text, url) {
  const link = element("a", text);
  const href = publicUrl(url);
  if (href) {
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}
const shareDialog = get("share-dialog");
let sharedStory;
function openShare(item) {
  const url = publicUrl(item.url);
  if (!url) return;
  sharedStory = {title: item.title, url};
  const targets = [
    ["Telegram", "https://t.me/share/url", {url, text: item.title}],
    ["WhatsApp", "https://wa.me/", {text: item.title + "\n" + url}],
    ["ВКонтакте", "https://vk.com/share.php", {url, title: item.title}],
    ["X", "https://twitter.com/intent/tweet", {url, text: item.title}],
    ["Facebook", "https://www.facebook.com/sharer/sharer.php", {u: url}]
  ];
  get("share-story").textContent = item.title;
  get("share-links").replaceChildren(...targets.map(([label, base, params]) => {
    const target = new URL(base);
    target.search = new URLSearchParams(params);
    return sourceLink(label, target.href);
  }));
  get("share-url").value = url;
  get("share-url").hidden = true;
  get("share-status").textContent = "";
  get("native-share").hidden = typeof navigator.share !== "function";
  shareDialog.showModal();
}
get("copy-share").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(sharedStory.url);
    get("share-status").textContent = "Ссылка скопирована.";
  } catch {
    const field = get("share-url");
    field.hidden = false;
    field.focus();
    field.select();
    get("share-status").textContent = "Скопируйте выделенную ссылку.";
  }
});
get("native-share").addEventListener("click", async () => {
  try {
    await navigator.share(sharedStory);
  } catch (error) {
    if (error.name !== "AbortError") {
      get("share-status").textContent = "Выберите приложение из списка или скопируйте ссылку.";
    }
  }
});
function shareButton(item) {
  const button = element("button", "Поделиться", "article-share");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-label", "Поделиться: " + item.title);
  button.addEventListener("click", () => openShare(item));
  return button;
}
function itemCard(item) {
  const card = element("article", "", "card");
  const meta = element("p", "", "meta");
  meta.append(element("strong", categories.get(item.category)), element("span", item.source));
  const title = element("h3");
  title.append(sourceLink(item.title, item.url));
  const credit = element("div", "", "credit");
  const dateFormatter = item.published.length === 10 ? formatDate : formatStamp;
  const time = element("time", dateFormatter.format(new Date(item.published)));
  time.dateTime = item.published;
  const actions = element("div", "", "card-actions");
  actions.append(sourceLink("К публикации", item.url));
  if (publicUrl(item.url)) actions.append(shareButton(item));
  credit.append(time, actions);
  card.append(meta, title);
  if (item.summary) card.append(element("p", item.summary));
  card.append(credit);
  return card;
}
const search = get("news-search");
const normalizeSearch = (value) => value.normalize("NFKC").toLocaleLowerCase("ru").replaceAll("ё", "е");
const calendarQuery = /^(\d{1,2}) (января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря)(?: (\d{4})(?: г\.?)?)?$/u;
const publishedDay = (item) => item.published.length === 10 ? item.published : formatDayKey.format(new Date(item.published));
const archiveLabel = (day) => formatDate.format(new Date(day + "T12:00:00+03:00"));

function renderArchive() {
  const hash = location.hash;
  const dated = hash.match(/^#day-(\d{4}-\d{2}-\d{2})$/);
  const days = [...new Set(edition.items.map(publishedDay))].filter((day) => day < edition.day).sort();
  archiveMode = hash === "#archive" || Boolean(dated);
  archiveDay = dated ? dated[1] : archiveMode ? days.at(-1) ?? null : null;

  get("news-title").textContent = archiveMode
    ? archiveDay && days.includes(archiveDay) ? "Новости за " + archiveLabel(archiveDay) : "Архив новостей"
    : "Лента новостей";
  get("archive-home").hidden = archiveMode || !days.length;
  get("archive-live").hidden = !archiveMode;
  const older = days.findLast((day) => day < (archiveDay ?? edition.day));
  const newer = archiveDay ? days.find((day) => day > archiveDay) : null;
  for (const [id, day, label] of [
    ["archive-older", older, "Предыдущий день"],
    ["archive-newer", newer, "Следующий день"]
  ]) {
    const link = get(id);
    link.hidden = !day;
    if (day) {
      link.href = "#day-" + day;
      link.setAttribute("aria-label", label + ", " + archiveLabel(day));
    }
  }
}

function renderNews() {
  const query = normalizeSearch(search.value).trim().replace(/\s+/g, " ");
  const dateMatch = query.match(calendarQuery);
  const terms = query ? query.split(/\s+/) : [];
  const items = edition.items.filter((item) => {
    if (active !== "all" && active !== item.category) return false;
    if (archiveMode && publishedDay(item) !== archiveDay) return false;
    if (dateMatch) {
      const date = normalizeSearch(formatDate.format(new Date(item.published)));
      const [, day, month, year] = dateMatch;
      const prefix = [Number(day), month, year].filter(Boolean).join(" ");
      return date.startsWith(prefix + " ") || date === prefix;
    }
    const text = normalizeSearch([item.title, item.summary, item.source, categories.get(item.category)].join(" "));
    return terms.every((term) => text.includes(term));
  });
  get("clear-search").hidden = !search.value;
  for (const button of get("filters").children) button.setAttribute("aria-pressed", button.dataset.category === active);
  get("news-count").textContent = "Материалов: " + items.length;
  get("news-grid").replaceChildren(...items.slice(0, visible).map(itemCard));
  get("more").hidden = visible >= items.length;
  get("empty").hidden = items.length > 0;
  get("empty").textContent = query ? "По этому запросу ничего не найдено."
    : archiveMode && active === "all" ? "За этот день в архиве пока нет новостей."
    : "В этой рубрике пока нет материалов.";
}
search.addEventListener("input", () => {
  visible = pageSize;
  renderNews();
});
get("clear-search").addEventListener("click", () => {
  search.value = "";
  visible = pageSize;
  renderNews();
  search.focus();
});
function renderEdition() {
  const stories = edition.brief.map((id) => edition.items.find((item) => item.id === id)).filter(Boolean);
  get("brief-date").textContent = edition.day
    ? formatDate.format(new Date(edition.day + "T12:00:00+03:00")) : "";
  const status = edition.mode === "editorial" ? "Редакционный выпуск · " : "";
  get("updated").textContent = edition.generated ? status + formatStamp.format(new Date(edition.generated)) + " МСК" : "";
  get("top-stories").replaceChildren(...stories.map((item) => {
    const li = element("li");
    li.append(sourceLink(item.title, item.url));
    if (item.summary) li.append(element("p", item.summary));
    if (publicUrl(item.url)) li.append(shareButton(item));
    return li;
  }));
  get("top-stories").hidden = !stories.length;
  get("brief-empty").hidden = !!stories.length;
  get("brief-empty").textContent = "В выпуске пока нет материалов за этот день.";
  renderArchive();
  renderNews();
}
for (const [id, title] of categories) {
  const button = element("button", title);
  button.type = "button";
  button.dataset.category = id;
  button.addEventListener("click", () => {
    active = id;
    visible = pageSize;
    if (!archiveMode) history.replaceState(null, "", id === "all" ? "#news" : "#" + id);
    renderNews();
  });
  get("filters").append(button);
}
get("more").addEventListener("click", () => {
  const index = visible;
  visible += pageSize;
  renderNews();
  get("news-grid").children[index]?.querySelector("h3 a[href]")?.focus({preventScroll:true});
});
function renderSectionFromHash() {
  const previousArchive = archiveMode;
  renderArchive();
  if (!archiveMode && !previousArchive && location.hash !== "#news") return;
  active = "all";
  visible = pageSize;
  if (archiveMode || previousArchive) search.value = "";
  renderNews();
  if (archiveMode) get("news").scrollIntoView();
}
addEventListener("hashchange", renderSectionFromHash);
const feedback = get("feedback");
const feedbackForm = get("feedback-form");
const feedbackSend = get("feedback-send");
const feedbackStatus = get("feedback-status");
const feedbackEndpoint = publicUrl(window.NEURO_FEEDBACK_ENDPOINT);
const feedbackUsesGoogle = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(feedbackEndpoint);
function openFeedback() {
  feedback.open = true;
}
document.querySelector('a[href="#feedback"]').addEventListener("click", openFeedback);
function openFeedbackFromHash() {
  if (location.hash === "#feedback") openFeedback();
}
addEventListener("hashchange", openFeedbackFromHash);
openFeedbackFromHash();
if (feedbackEndpoint.startsWith("https:") && location.protocol === "https:") {
  if (feedbackUsesGoogle) feedbackForm.action = feedbackEndpoint;
  feedbackSend.disabled = false;
  feedbackStatus.textContent = "Сообщение и контактные данные будут отправлены редакции в Telegram.";
} else if (feedbackEndpoint && location.protocol === "file:") {
  feedbackStatus.replaceChildren(sourceLink("Открыть форму на сайте", "https://wowweroni.github.io/neuro-pulse/#feedback"));
}
feedbackForm.addEventListener("submit", async (event) => {
  if (feedbackUsesGoogle && !feedbackSend.disabled) {
    feedbackSend.disabled = true;
    feedbackStatus.textContent = "Отправляем…";
    return;
  }
  event.preventDefault();
  if (feedbackSend.disabled) return;
  feedbackSend.disabled = true;
  feedbackStatus.textContent = "Отправляем…";
  try {
    const response = await fetch(feedbackEndpoint, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(Object.fromEntries(new FormData(feedbackForm))),
      signal: AbortSignal.timeout(12000)
    });
    if (!response.ok) {
      feedbackStatus.textContent = response.status === 429
        ? "Слишком много сообщений. Попробуйте через минуту."
        : response.status === 400 ? "Проверьте имя, почту и сообщение."
          : "Сообщение не доставлено. Попробуйте ещё раз.";
      return;
    }
    const result = await response.json();
    if (result.ok !== true) throw new Error("Unconfirmed delivery");
    feedbackForm.reset();
    feedbackStatus.textContent = "Сообщение отправлено. Спасибо!";
  } catch {
    feedbackStatus.textContent = "Сообщение не доставлено. Попробуйте ещё раз.";
  } finally {
    feedbackSend.disabled = false;
  }
});
addEventListener("pageshow", (event) => {
  if (!event.persisted || !feedbackUsesGoogle || location.protocol !== "https:") return;
  feedbackSend.disabled = false;
  feedbackStatus.textContent = "Сообщение и контактные данные будут отправлены редакции в Telegram.";
});
function labelTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  get("theme").setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
  get("theme-icon").textContent = dark ? "☀" : "◐";
  get("theme-label").textContent = dark ? "Светлая" : "Тёмная";
}
get("theme").addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem("neuro-pulse-theme", theme); } catch { /* Private storage may be disabled. */ }
  labelTheme();
});
async function refresh() {
  if (!["http:", "https:"].includes(location.protocol)) return;
  try {
    const response = await fetch("news.json", {cache:"no-cache"});
    if (!response.ok) return;
    const next = await response.json();
    if (Array.isArray(next.items) && Array.isArray(next.brief) && (
      next.generated > edition.generated ||
      (next.generated === edition.generated && JSON.stringify(next.items) !== JSON.stringify(edition.items))
    )) {
      edition = next;
      renderEdition();
    }
  } catch { /* Keep the last complete edition during transient failures. */ }
}
labelTheme();
renderEdition();
if (archiveMode) get("news").scrollIntoView();
setInterval(refresh, 15 * 60 * 1000);
