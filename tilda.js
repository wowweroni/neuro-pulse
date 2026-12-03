(() => {
"use strict";
const host = document.getElementById("neuro-pulse-tilda");
if (!host || host.shadowRoot) return;
const root = host.attachShadow({mode: "open"});
root.innerHTML = "<style>:host{color-scheme:light;--bg:#eeece3;--paper:#f9f7ef;--ink:#171814;--muted:#56584d;--line:#b7b7a8;--accent:#d5f52c;--accent-ink:#151809;--inverse:#171914;--inverse-ink:#f6f4e9;--wash:#e8e6db}\n:host([data-theme=dark]){color-scheme:dark;--bg:#171815;--paper:#20211d;--ink:#f1efe5;--muted:#c0c0b0;--line:#4d5044;--wash:#282a23}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\nhtml{scroll-behavior:smooth}\n:host{display:block;position:relative;background:var(--bg);color:var(--ink);font:1rem/1.55 system-ui,-apple-system,\"Segoe UI\",sans-serif}\na{color:inherit;text-underline-offset:.2em}\na:focus-visible,button:focus-visible{outline:3px solid #779400;outline-offset:4px}\nbutton{color:inherit;font:inherit;cursor:pointer}\n.shell{width:min(91%,78rem);margin-inline:auto}\n.skip{position:absolute;left:.6rem;top:-6rem;z-index:2;background:var(--accent);color:var(--accent-ink);padding:.7rem}\n.skip:focus{top:.6rem}\n.top{display:flex;align-items:center;justify-content:space-between;gap:1rem;min-height:4.6rem;border-bottom:1px solid var(--line)}\n.top nav{display:flex;gap:clamp(.8rem,3vw,2.1rem);font-weight:650}\n.top nav a,.brand,.cta,.footer a{text-decoration:none}\n.top nav a:hover,.footer a:hover{text-decoration:underline}\n.brand{font-size:clamp(1.05rem,2.8vw,1.46rem);font-weight:950;letter-spacing:-.09em;white-space:nowrap}\n.brand span{color:#637800;margin-inline:.06em}\n:host([data-theme=dark]) .brand span{color:var(--accent)}\n.theme{background:transparent;border:1px solid var(--line);border-radius:2rem;padding:.44rem .82rem;white-space:nowrap;font-size:.9rem;font-weight:650}\n.theme:hover{background:var(--wash)}\n.hero{display:grid;grid-template-columns:1.13fr .87fr;min-height:26rem;margin:1.45rem 0 1.2rem;border:1px solid var(--line);background:var(--paper);overflow:hidden}\n.hero-copy{padding:clamp(1.5rem,4.5vw,4.1rem);align-self:center}\n.kicker{font:700 .86rem/1.35 ui-monospace,\"Cascadia Mono\",monospace;letter-spacing:.08em;text-transform:uppercase;margin:0 0 .8rem}\nh1,h2,h3,p{overflow-wrap:break-word}\nh1,h2,h3{margin:0;line-height:1.04}\nh1{font-size:clamp(2.5rem,5.8vw,5.4rem);letter-spacing:-.075em;font-weight:950;text-transform:uppercase}\nh1 span{display:block;width:fit-content;background:var(--accent);color:var(--accent-ink);transform:rotate(-1.2deg);padding:0 .07em .1em;margin-top:.13em}\n.intro{max-width:31rem;margin:1.1rem 0 1.35rem;color:var(--muted)}\n.cta{display:inline-block;background:var(--ink);color:var(--paper);font-weight:750;padding:.66rem 1rem}\n.cta:hover{background:var(--accent);color:var(--accent-ink)}\n.hero-art{min-height:15rem;background-color:#1b1c16;background-image:url(\"https://wowweroni.github.io/neuro-pulse/hero.webp\"),repeating-linear-gradient(129deg,#1b1c16 0 18px,#333528 18px 20px,#cad92f 20px 23px,#1b1c16 23px 38px);background-size:cover;background-position:center}\n.brief{display:grid;grid-template-columns:minmax(12rem,.95fr) 2fr;gap:1.6rem;background:var(--inverse);color:var(--inverse-ink);border-top:.34rem solid var(--accent);padding:clamp(1.2rem,3.5vw,2.4rem);margin-bottom:clamp(2.4rem,5vw,4.8rem)}\n.brief h2,.section-title h2{letter-spacing:-.06em;font-size:clamp(2rem,4.5vw,3.4rem)}\n.brief .kicker{color:var(--accent)}\n.updated{font-size:.89rem;color:#c5c8b8;margin:.8rem 0 0}\n.top-stories{margin:0;padding:0;list-style:none}\n.top-stories li+li{border-top:1px solid #46483e}\n.top-stories li{padding:.66rem 0}\n.top-stories li:first-child{padding-top:0}\n.top-stories a{font-weight:760;text-decoration:none}\n.top-stories a:hover{text-decoration:underline}\n.top-stories p{margin:.3rem 0 0;color:#d4d6c9;font-size:.98rem}\n.section-title{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:.4rem 1rem;border-bottom:1px solid var(--line);padding:0 0 .8rem}\n#news-count{margin:0;color:var(--muted);font-size:.88rem}\n.archive-nav{display:flex;align-items:center;flex-wrap:wrap;gap:.55rem 1rem;margin-top:.85rem;font-size:.91rem;font-weight:700}\n.archive-nav a{padding:.34rem 0}\n.archive-nav a:hover{color:var(--muted)}\n#filters{display:flex;flex-wrap:wrap;gap:.5rem;margin:1rem 0 1.4rem}\n#filters button{border:1px solid var(--line);border-radius:2rem;padding:.38rem .78rem;background:transparent;font-size:.9rem}\n#filters button:hover{background:var(--wash)}\n#filters button[aria-pressed=true]{background:var(--accent);color:var(--accent-ink);border-color:var(--accent-ink);font-weight:750}\n.news-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.8rem}\n.card{display:flex;flex-direction:column;min-height:14rem;background:var(--paper);border:1px solid var(--line);padding:1rem}\n.card:hover{border-color:var(--ink)}\n.card .meta,.card time{color:var(--muted);font-size:.84rem}\n.meta{display:flex;flex-wrap:wrap;gap:.4rem .7rem;align-items:baseline;margin:0 0 .75rem}\n.meta strong{background:var(--accent);color:var(--accent-ink);padding:.06rem .35rem}\n.card h3{font-size:clamp(1.18rem,2.1vw,1.5rem);letter-spacing:-.035em}\n.card h3 a{text-decoration:none}\n.card h3 a:hover{text-decoration:underline}\n.card p:not(.meta){margin:.7rem 0}\n.credit{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.4rem 1rem;border-top:1px solid var(--line);margin-top:auto;padding-top:.55rem;font-size:.84rem}\n.more{display:block;margin:1.4rem auto 0}\n.footer{margin-top:3rem;padding:1.1rem 0;border-top:1px solid var(--line);display:flex;justify-content:space-between;gap:1rem}\n@media(max-width:57rem){.news-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.hero{min-height:22rem}}\n@media(max-width:41rem){.shell{width:92%}.hero,.brief{grid-template-columns:1fr}.hero{margin-top:.85rem}.hero-copy{padding:1.5rem 1rem}.hero-art{min-height:clamp(11rem,48vw,18rem)}.brief{gap:1rem}.top{min-height:3.9rem}.top nav{font-size:.9rem}.theme{padding:.36rem .55rem}#theme-label{display:none}}\n@media(max-width:32rem){.top{gap:.55rem}.top nav{gap:.65rem}.news-grid{grid-template-columns:1fr}.card{min-height:0}.credit{margin-top:.8rem}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}\n\n.news-search{display:grid;gap:.4rem;margin-top:1.1rem;max-width:38rem;font-weight:700}\n.search-field{display:flex;align-items:center;gap:.5rem;background:var(--paper);border:1px solid var(--line);padding:0 .5rem 0 .8rem;min-height:3rem}\n.search-field:focus-within{outline:2px solid #779400;outline-offset:2px}\n.search-field svg,.social-links svg{width:1.25rem;height:1.25rem;flex:none;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}\n.search-field input{flex:1;min-width:0;width:100%;padding:.65rem 0;background:transparent;border:0;color:var(--ink);font:inherit;font-weight:500}\n.search-field input:focus{outline:0}\n.search-field input::-webkit-search-cancel-button{display:none}\n.search-field input::placeholder{color:var(--muted)}\n.icon-button{display:inline-grid;place-items:center;width:2.6rem;height:2.6rem;border:1px solid var(--line);border-radius:50%;background:var(--paper);color:var(--ink);font:500 1.35rem/1 system-ui,sans-serif;text-decoration:none;flex:none}\n.icon-button:hover{background:var(--accent);color:var(--accent-ink);border-color:var(--accent-ink)}\n.search-field .icon-button{width:2.1rem;height:2.1rem;border:0}\n.card-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.35rem .7rem}\n.credit{align-items:center}\n.article-share{border:1px solid var(--line);border-radius:1rem;background:transparent;padding:.18rem .6rem;font-size:.84rem;min-height:2rem}\n.article-share:hover{background:var(--accent);color:var(--accent-ink);border-color:var(--accent-ink)}\n.top-stories .article-share{border-color:#73766a;margin-top:.55rem}\n.share-dialog{width:min(92%,32rem);max-height:90vh;overflow:auto;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-top:.28rem solid var(--accent);padding:clamp(1rem,4vw,1.6rem)}\n.share-dialog::backdrop{background:#141611b8}\n.dialog-heading{display:flex;align-items:center;justify-content:space-between;gap:.6rem}\n.dialog-heading h2{font-size:clamp(1.35rem,4vw,1.9rem);letter-spacing:-.045em}\n#share-story{margin:.75rem 0 1rem;color:var(--muted);font-weight:650}\n.share-links{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem}\n.share-links a{display:block;border:1px solid var(--line);padding:.55rem .65rem;text-decoration:none;font-weight:650;text-align:center}\n.share-links a:hover{background:var(--accent);color:var(--accent-ink)}\n.share-actions{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1rem}\n.control-status{margin:0;color:var(--muted);font-size:.9rem}\n#share-status:not(:empty),#share-url{margin-top:.65rem}\n.footer{display:block}\n.footer-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.85rem}\n.social-links{display:flex;gap:.45rem}\n.feedback{margin-top:1rem;border:1px solid var(--line);background:var(--paper)}\n.feedback summary{cursor:pointer;padding:.8rem 1rem;font-weight:750}\n.feedback summary::marker{color:var(--muted)}\n.feedback[open] summary{border-bottom:1px solid var(--line)}\n.feedback-form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.85rem;padding:1rem}\n.feedback-form label{display:grid;align-content:start;gap:.3rem;font-size:.94rem;font-weight:650}\n.feedback-form label:has(.optional){display:block}\n.feedback-form label:has(.optional) input{margin-top:.3rem}\n.optional{color:var(--muted);font-weight:400}\n.feedback-form input,.feedback-form textarea,#share-url{color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:0;width:100%;min-width:0;padding:.6rem .7rem;font:400 1rem/1.4 system-ui,sans-serif}\n.feedback-form textarea{resize:vertical;min-height:6.4rem}\n.feedback-form :is(input,textarea):focus-visible,.feedback summary:focus-visible,#share-url:focus-visible{outline:2px solid #779400;outline-offset:2px}\n.feedback-message,.feedback-actions{grid-column:1/-1}\n.feedback-actions{display:flex;align-items:center;gap:.65rem 1rem;flex-wrap:wrap}\n.feedback-actions .cta{border:0;min-height:2.65rem}\n.feedback-actions .cta:disabled{background:var(--wash);color:var(--muted);cursor:default}\n@media(max-width:41rem){.feedback-form{grid-template-columns:1fr}}\n</style>\n<a class=\"skip\" href=\"#news\">К новостям</a>\n<header class=\"top shell\">\n<a class=\"brand\" href=\"./\">NEURO<span>.</span>PULSE</a>\n<nav aria-label=\"Разделы сайта\"><a href=\"#brief\">Сводка</a><a href=\"#news\">Лента</a><a href=\"#archive\">Архив</a></nav>\n<button type=\"button\" id=\"theme\" class=\"theme\" aria-label=\"Переключить цветовую тему\"><span id=\"theme-icon\" aria-hidden=\"true\">◐</span> <span id=\"theme-label\">Тема</span></button>\n</header>\n<main class=\"shell\">\n<section class=\"hero\" aria-labelledby=\"hero-title\">\n<div class=\"hero-copy\">\n<p class=\"kicker\">ИИ, реклама и маркетинг</p>\n<h1 id=\"hero-title\">На пульсе<span>нейросетей</span></h1>\n<p class=\"intro\">Главные события, новые модели и инструменты. Коротко, по-русски и со ссылками на источники.</p>\n<a class=\"cta\" href=\"#news\">Читать новости</a>\n</div>\n<div class=\"hero-art\" aria-hidden=\"true\"></div>\n</section>\n<section id=\"brief\" class=\"brief\" aria-labelledby=\"brief-title\">\n<div><p id=\"brief-date\" class=\"kicker\"></p><h2 id=\"brief-title\">Главное за день</h2><p id=\"updated\" class=\"updated\"></p></div>\n<ol id=\"top-stories\" class=\"top-stories\"></ol>\n<p id=\"brief-empty\" hidden></p>\n</section>\n<section id=\"news\" aria-labelledby=\"news-title\">\n<div class=\"section-title\"><h2 id=\"news-title\">Лента новостей</h2><p id=\"news-count\" role=\"status\"></p></div>\n<nav id=\"archive\" class=\"archive-nav\" aria-label=\"Архив новостей\">\n<a id=\"archive-home\" href=\"#archive\">Архив новостей</a>\n<a id=\"archive-older\" href=\"#archive\" hidden>← Предыдущий день</a>\n<a id=\"archive-newer\" href=\"#archive\" hidden>Следующий день →</a>\n<a id=\"archive-live\" href=\"#news\" hidden>К свежим новостям</a>\n</nav>\n<div class=\"news-search\" role=\"search\" aria-label=\"Поиск по ленте\">\n<label for=\"news-search\">Поиск по новостям</label>\n<div class=\"search-field\">\n<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"5.5\"/><path d=\"m15 15 5 5\"/></svg>\n<input id=\"news-search\" type=\"search\" placeholder=\"Введите слово или фразу\" autocomplete=\"off\" maxlength=\"120\">\n<button id=\"clear-search\" type=\"button\" class=\"icon-button\" aria-label=\"Очистить поиск\" hidden>×</button>\n</div>\n</div>\n<div id=\"filters\" role=\"group\" aria-label=\"Рубрики\"></div>\n<div class=\"news-grid\" id=\"news-grid\"></div>\n<button id=\"more\" type=\"button\" class=\"theme more\" hidden>Показать ещё</button>\n<p id=\"empty\" hidden></p>\n<noscript><p>Включите JavaScript, чтобы открыть ленту и фильтры.</p></noscript>\n</section>\n</main>\n<footer class=\"shell footer\">\n<div class=\"footer-bar\">\n<a class=\"brand\" href=\"./\">NEURO<span>.</span>PULSE</a>\n<a href=\"#brief\">К сводке</a>\n<nav class=\"social-links\" aria-label=\"Соцсети и обратная связь\">\n<a class=\"icon-button\" href=\"https://t.me/ai_weroni\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Telegram\" title=\"Telegram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m3 11 18-7-4 16-6-5-4 3 1-5 9-6-11 5z\"/></svg></a>\n<a class=\"icon-button\" href=\"https://www.instagram.com/Veronika.ai.lab/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><circle cx=\"17.5\" cy=\"6.5\" r=\".75\" fill=\"currentColor\" stroke=\"none\"/></svg></a>\n<a class=\"icon-button\" href=\"#feedback\" aria-label=\"Открыть форму обратной связи\" title=\"Обратная связь\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"m4 7 8 6 8-6\"/></svg></a>\n</nav>\n</div>\n<details id=\"feedback\" class=\"feedback\">\n<summary>Обратная связь</summary>\n<form id=\"feedback-form\" class=\"feedback-form\" method=\"post\">\n<label>Имя <input name=\"name\" autocomplete=\"name\" maxlength=\"100\" required></label>\n<label>Телефон <span class=\"optional\">(необязательно)</span> <input name=\"phone\" type=\"tel\" autocomplete=\"tel\" maxlength=\"40\"></label>\n<label>Электронная почта <input name=\"email\" type=\"email\" autocomplete=\"email\" maxlength=\"254\" required></label>\n<label class=\"feedback-message\">Сообщение <textarea name=\"message\" rows=\"4\" maxlength=\"2500\" required></textarea></label>\n<label hidden aria-hidden=\"true\">Сайт <input name=\"website\" tabindex=\"-1\" autocomplete=\"off\"></label>\n<div class=\"feedback-actions\">\n<button id=\"feedback-send\" type=\"submit\" class=\"cta\" disabled>Отправить</button>\n<p id=\"feedback-status\" class=\"control-status\" role=\"status\">Отправка в Telegram пока не подключена.</p>\n</div>\n</form>\n</details>\n</footer>\n<dialog id=\"share-dialog\" class=\"share-dialog\" aria-labelledby=\"share-title\">\n<div class=\"dialog-heading\">\n<h2 id=\"share-title\">Поделиться новостью</h2>\n<form method=\"dialog\"><button class=\"icon-button\" aria-label=\"Закрыть\" autofocus>×</button></form>\n</div>\n<p id=\"share-story\"></p>\n<div id=\"share-links\" class=\"share-links\"></div>\n<div class=\"share-actions\">\n<button id=\"copy-share\" type=\"button\" class=\"theme\">Скопировать ссылку</button>\n<button id=\"native-share\" type=\"button\" class=\"theme\" hidden>Другие приложения</button>\n</div>\n<input id=\"share-url\" type=\"url\" aria-label=\"Ссылка на публикацию\" readonly hidden>\n<p id=\"share-status\" class=\"control-status\" role=\"status\"></p>\n</dialog>\n<script id=\"edition\" type=\"application/json\">{\n  \"day\": \"2026-12-03\",\n  \"generated\": \"2026-12-03T17:29:32.153877+00:00\",\n  \"brief\": [\n    \"20056e8452fcd1c38c10\",\n    \"c86dc9c84cf7f4909bc1\",\n    \"4f25c40a108b53be2500\"\n  ],\n  \"mode\": \"horizon\",\n  \"items\": [\n    {\n      \"id\": \"7f006054e4be77694029\",\n      \"title\": \"Google запускает Gemini 4 Live и Live Translate с голосовым и видеовзаимодействием\",\n      \"summary\": \"По сообщению, Gemini 4 Live поддерживает голосовое взаимодействие и анализ видео с камеры, а Live Translate переводит речь более чем на 70 языков с задержкой менее двух секунд и сохраняет голос собеседника. Функции раскатывают в Gemini, Google Translate, Meet и AI Studio; источник также сообщает о поддержке более 2000 голосов и клонировании голоса.\",\n      \"url\": \"https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/\",\n      \"source\": \"Google · Gemini Models\",\n      \"published\": \"2026-12-02T17:36:44+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"20056e8452fcd1c38c10\",\n      \"title\": \"Snapchat открыл всем рекламодателям AI-помощника в Ads Manager\",\n      \"summary\": \"Помощник в Snapchat Ads Manager теперь доступен всем рекламодателям. Он помогает настраивать кампании и упрощает создание рекламы.\",\n      \"url\": \"https://www.marketingdive.com/news/sociable-snapchat-expands-ai-powered-bot-assistance-to-all-advertisers/876292/\",\n      \"source\": \"Marketing Dive\",\n      \"published\": \"2026-12-03T16:27:00+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"c86dc9c84cf7f4909bc1\",\n      \"title\": \"Molmo 3 добавляет понимание 3D-сцен и пространственную привязку\",\n      \"summary\": \"Hugging Face сообщает о Molmo 3 — открытой vision-language-модели AllenAI с возможностями понимания 3D-сцен и пространственной привязки объектов.\",\n      \"url\": \"https://huggingface.co/blog/allenai/molmo3\",\n      \"source\": \"Hugging Face\",\n      \"published\": \"2026-12-03T15:55:32+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"4f25c40a108b53be2500\",\n      \"title\": \"Amazon потребует одобрения ИИ-игрушек перед размещением на площадке\",\n      \"summary\": \"Продавцам ИИ-игрушек теперь нужно заранее получать одобрение Amazon, прежде чем выставлять товары на площадке. По данным US PIRG Education Fund, Amazon близка к удалению с сайта большинства неутверждённых чат-ботов для детей после того, как исследователи обнаружили недостаточные меры защиты в некоторых игрушках.\",\n      \"url\": \"https://www.theverge.com/tech/1049434/amazon-ai-chatbot-toys-removed-safety-concerns\",\n      \"source\": \"The Verge · AI\",\n      \"published\": \"2026-12-03T16:24:27+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"7b71eda1b622cd0312f3\",\n      \"title\": \"«Битрикс24» открыл бета-тестирование HR AI\",\n      \"summary\": \"«Битрикс24» запустил открытое бета-тестирование сервиса «Битрикс24 HR AI» на базе искусственного интеллекта. Сервис предназначен для найма, оформления и адаптации сотрудников.\",\n      \"url\": \"https://www.cnews.ru/news/line/2026-12-03_bitriks24_predstavil_novyj\",\n      \"source\": \"CNews\",\n      \"published\": \"2026-12-03T15:37:00+00:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"3f329c24ee9ee9fb24c7\",\n      \"title\": \"«Яндекс Пин» поступил в продажу: купить его можно в чате с Алисой AI\",\n      \"summary\": \"Яндекс объявил о начале продаж носимого устройства «Пин» и предложил покупать его в чате с Алисой AI. В сообщении также показали, как пользоваться устройством в повседневной жизни, и рассказали о соблюдении личных границ при использовании записывающих устройств.\",\n      \"url\": \"http://alice.yandex.ru/\",\n      \"source\": \"yandex\",\n      \"published\": \"2026-12-03T14:30:58+00:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"a874373c84227709238a\",\n      \"title\": \"Хуанг объяснил прекращение поставок чипов Nvidia компании Megaspeed\",\n      \"summary\": \"Глава Nvidia Дженсен Хуанг сообщил законодателям, что компания прекратила поставки ИИ-чипов малайзийскому оператору дата-центров Megaspeed в июне 2025 года. По его словам, это произошло после того, как Megaspeed отказалась допустить проверку оборудования на фоне опасений о контрабанде чипов в Китай.\",\n      \"url\": \"https://techcrunch.com/2026/12/03/huang-explains-why-nvidia-banned-megaspeed-in-june-2025/\",\n      \"source\": \"TechCrunch · AI\",\n      \"published\": \"2026-12-03T16:40:08+00:00\",\n      \"category\": \"china\"\n    },\n    {\n      \"id\": \"b4caaa5207b305ad955e\",\n      \"title\": \"Проект Airwars разбирает возможную роль ИИ в цепочке военных решений\",\n      \"summary\": \"Материал «Anatomy of an AI Kill Chain» посвящён возможному применению ИИ в цепочке военных решений и рискам ошибок, которые могут привести к гибели людей. Подробности и конкретные выводы проекта в предоставленных данных не указаны.\",\n      \"url\": \"https://ai-killchain.airwars.org/\",\n      \"source\": \"ai-killchain.airwars.org\",\n      \"published\": \"2026-12-03T08:18:38+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"056fa1be8b007179adb8\",\n      \"title\": \"OpenAI расширила доступ к Dots для подписчиков ChatGPT Plus\",\n      \"summary\": \"Dots — персональный помощник в ChatGPT, который может следить за задачами между диалогами, например заметить накладку в календаре. Доступ открывают подписчикам Plus от 18 лет в поддерживаемых регионах. Найти Dots можно в приложении ChatGPT или по адресу chatgpt.com/dots.\",\n      \"url\": \"https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/\",\n      \"source\": \"OpenAI\",\n      \"published\": \"2026-12-02\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"archive-20261201-aviasales-chatgpt\",\n      \"title\": \"«Авиасейлс» протестировал рекламу в ChatGPT\",\n      \"summary\": \"Сервис показал карусель с авиабилетами в ответах ChatGPT. По словам команды «Авиасейлса», тест не окупился: переходы оказались дорогими, а доля бронирований после клика — низкой.\",\n      \"url\": \"https://adindex.ru/news/digital/2026/12/1/351827.phtml\",\n      \"source\": \"AdIndex\",\n      \"published\": \"2026-12-01T18:41:00+03:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"archive-20261201-yandex-coding\",\n      \"title\": \"«Яндекс» сообщил, что 96% его инженеров пишут код с помощью ИИ\",\n      \"summary\": \"По данным компании, в ноябре около 90% новых строк кода были написаны с участием ИИ. Речь идёт о внутренних показателях «Яндекса».\",\n      \"url\": \"https://tass.ru/ekonomika/28372555\",\n      \"source\": \"ТАСС\",\n      \"published\": \"2026-12-01T14:11:00+03:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"archive-20261201-amazon-ergo\",\n      \"title\": \"Amazon представила модель Ergo с открытыми весами\",\n      \"summary\": \"Ergo предназначена для разработки ПО и работы ИИ-агентов. Модель доступна в Amazon Bedrock, а веса можно скачать для самостоятельного запуска.\",\n      \"url\": \"https://www.aboutamazon.com/amazon-ergo\",\n      \"source\": \"Amazon\",\n      \"published\": \"2026-12-01\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"archive-20261201-openai-aws\",\n      \"title\": \"OpenAI и AWS расширили сотрудничество на re:Invent\",\n      \"summary\": \"Компании представили новые возможности Amazon Bedrock для корпоративных клиентов. В числе анонсов — публичная предварительная версия управляемых агентов OpenAI для длительных задач.\",\n      \"url\": \"https://openai.com/index/openai-aws-reinvent-2026/\",\n      \"source\": \"OpenAI\",\n      \"published\": \"2026-12-01\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"archive-20261201-amazon-discovery\",\n      \"title\": \"Amazon запустила программу поиска материалов с помощью ИИ\",\n      \"summary\": \"Amazon Discovery Labs предусматривает до $100 млн на исследования. Среди первых задач — более эффективное охлаждение дата-центров и покрытия для упаковки. Проверять варианты будут вместе с роботизированными лабораториями Lila Sciences.\",\n      \"url\": \"https://press.aboutamazon.com/aws/2026/12/amazon-launches-discovery-labs-to-find-new-materials-faster\",\n      \"source\": \"Amazon Press Center\",\n      \"published\": \"2026-12-01\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"archive-20261201-google-dataland\",\n      \"title\": \"Google Arts & Culture анонсировала выставку работ четырёх ИИ-художников\",\n      \"summary\": \"На выставке Plus Ultra в Лос-Анджелесе покажут работы участников первой резиденции Dataland и Google Arts & Culture. Открытие запланировали на 2 декабря.\",\n      \"url\": \"https://blog.google/company-news/outreach-and-initiatives/arts-culture/dataland-ai-artist-residency-plus-ultra/\",\n      \"source\": \"Google Arts & Culture\",\n      \"published\": \"2026-12-01\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"archive-20261130-chatgpt-four-years\",\n      \"title\": \"ChatGPT исполнилось четыре года\",\n      \"summary\": \"30 ноября 2022 года OpenAI открыла публичный доступ к ChatGPT. Первая версия была исследовательской и работала на модели из семейства GPT‑3.5.\",\n      \"url\": \"https://openai.com/index/chatgpt/\",\n      \"source\": \"OpenAI\",\n      \"published\": \"2026-11-30\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"archive-20261130-anthropic-pace\",\n      \"title\": \"Глава Anthropic предложил правила, которые замедлят гонку ИИ\",\n      \"summary\": \"Дарио Амодеи предложил оценивать риски и проверять передовые модели, а также вводить паузу перед использованием таких моделей для разработки следующего поколения ИИ.\",\n      \"url\": \"https://www.exploit.media/iskusstviennyi-intielliekt/glava-anthropic-predlozhil-zakony-kotorye-pritormoziat-ii-gonku/\",\n      \"source\": \"Exploit Media\",\n      \"published\": \"2026-11-30T15:05:41Z\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"ec7310aae10d9a16fd44\",\n      \"title\": \"Cloudflare планирует перейти на постквантовую защиту к 2027 году\",\n      \"summary\": \"Согласно заголовку публикации, Cloudflare намерена полностью перейти на постквантовую защиту в 2027 году. Текст самой публикации в предоставленных материалах отсутствует; участники обсуждения высказали разные мнения о постквантовой криптографии и готовности к её внедрению.\",\n      \"url\": \"https://blog.cloudflare.com/project-quantum-leap/\",\n      \"source\": \"blog.cloudflare.com\",\n      \"published\": \"2026-12-03T12:26:38+00:00\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"c8fc43c3aa9be26cffd5\",\n      \"title\": \"Исследование: в ноябре VPN-серверы в России блокировали за минуты\",\n      \"summary\": \"Автор исследования проанализировал около 1,3 млн сообщений администраторов сервисов обхода блокировок за 15 месяцев; по их данным, в ноябре отдельные новые адреса переставали работать примерно через три минуты. Автор предупреждает, что переписка одного сообщества не отражает ситуацию по всей стране, независимых сетевых измерений не проводили, а причины и масштабы блокировок установить нельзя.\",\n      \"url\": \"https://kod.ru/blokirovki-serverov-za-minuty\",\n      \"source\": \"Код Дурова\",\n      \"published\": \"2026-12-03T12:00:40+00:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"35fdc5ab92c98f32d182\",\n      \"title\": \"NVIDIA и Cerebras договорились о совместной работе над инференсом ИИ\",\n      \"summary\": \"NVIDIA и Cerebras Systems заключили стратегическое многолетнее соглашение о совместной работе в области инференса ИИ. По описанной схеме GPU-серверы NVIDIA обрабатывают запрос, а системы Cerebras на базе Wafer Scale Engine генерируют ответ; о партнерстве компании заявили 1 декабря 2026 года на конференции GTC в Вашингтоне.\",\n      \"url\": \"https://habr.com/ru/companies/selectel/articles/1114906/?utm_campaign=1114906&utm_source=habrahabr&utm_medium=rss\",\n      \"source\": \"Хабр · Искусственный интеллект\",\n      \"published\": \"2026-12-03T12:00:27+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"a4febeee08616f755a5f\",\n      \"title\": \"Perplexity сообщила об атаке автономного ИИ-агента\",\n      \"summary\": \"По сообщению Perplexity, в конце октября — начале ноября злоумышленник использовал автономного агента на базе большой языковой модели для атаки на инфраструктуру компании. Целью было получить учётные данные для доступа к облачным сервисам и службам искусственного интеллекта.\",\n      \"url\": \"https://habr.com/ru/articles/1115504/?utm_campaign=1115504&utm_source=habrahabr&utm_medium=rss\",\n      \"source\": \"Хабр · Искусственный интеллект\",\n      \"published\": \"2026-12-03T11:37:26+00:00\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"83b7c56200ffcd031675\",\n      \"title\": \"«ЭКРАН» запустил мобильный рекламный продукт\",\n      \"summary\": \"Сейлз-хаус «ЭКРАН» запустил «ЭКРАН.мobile» для размещения баннерной рекламы в приложениях партнеров. Первым партнером стала платформа «Магнит ADS»: доступны click-out-форматы в приложении «Магнит. Акции и доставка» с таргетингом по возрасту, сегментам и географии; для категорий фармацевтики, автомобилей, недвижимости и путешествий заявлена эксклюзивная закупка.\",\n      \"url\": \"https://www.sostav.ru/publication/ekran-zapuskaet-novyj-produkt-ekran-mobile-89069.html?erid=2W5zFHW8dPG\",\n      \"source\": \"sostav\",\n      \"published\": \"2026-12-03T09:52:03+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"c95ab4685ad681ebffe4\",\n      \"title\": \"Печатную прессу всё чаще закупают в пакетах с digital и мероприятиями\",\n      \"summary\": \"По подсчётам ГК Starlink за январь—сентябрь 2026 года, печатные издания всё чаще продаются в пакетах с digital, SMM и мероприятиями. Быстрее всего росла категория дерматологических средств: рекламные доходы увеличились на 30,6 млн рублей, или 105,9%; категория «Ресурсы в интернете» потеряла 54,5 млн рублей, или 32,9%.\",\n      \"url\": \"https://s.adindex.ru/pressa-2026-rynok\",\n      \"source\": \"adindex\",\n      \"published\": \"2026-12-03T09:36:02+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"84125f11b83f9f877ae0\",\n      \"title\": \"В Банки.ру описали создание тысяч интеграционных тестов с Claude Code\",\n      \"summary\": \"Бэкенд-инженер Банки.ру Александр рассказал, как команда использует систему скиллов для Claude Code, чтобы создавать тесты по документации в Confluence и получать отчёты в Allure. По его словам, в одном сервисе сейчас 64 тестовых класса и 1800 кейсов в полном прогоне CI, а в другом заново написали 130 классов и почти 3200 кейсов; автор также разбирает проблемы тестовой инфраструктуры при росте числа тестов.\",\n      \"url\": \"https://habr.com/ru/companies/banki/articles/1114504/?utm_campaign=1114504&utm_source=habrahabr&utm_medium=rss\",\n      \"source\": \"Хабр · Искусственный интеллект\",\n      \"published\": \"2026-12-03T09:13:06+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"0b4554bb96cc12145f24\",\n      \"title\": \"Ведомства США призвали ускорить переход на постквантовое шифрование\",\n      \"summary\": \"В совместном заявлении от 2 декабря американские ведомства сообщили, что новые математические возможности ИИ-моделей затрагивают безопасность части современной криптографии, но немедленной массовой угрозы нет. Они призвали ускорить переход на постквантовые алгоритмы; какие именно системы затронуты, официально не раскрывается.\",\n      \"url\": \"https://kod.ru/ssha-ii-postkvantovoe-shifrovanie\",\n      \"source\": \"Код Дурова\",\n      \"published\": \"2026-12-03T08:16:35+00:00\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"cbe7fe7c43bf2c4248c7\",\n      \"title\": \"Hugging Face рассказала о VisionPsy2 для запуска на устройствах\",\n      \"summary\": \"В публикации Hugging Face представлена VisionPsy2 — компактная мультимодальная модель с менее чем 1 млрд параметров, рассчитанная на работу непосредственно на устройстве. Подробности о её возможностях и результатах в предоставленных материалах отсутствуют.\",\n      \"url\": \"https://huggingface.co/blog/qvac/visionpsy2-blog\",\n      \"source\": \"Hugging Face\",\n      \"published\": \"2026-12-03T05:01:31+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"3a93e9178882a3c80713\",\n      \"title\": \"Исследование разделило механизмы извлечения слов и семантического контроля в языковой модели\",\n      \"summary\": \"В препринте arXiv авторы моделировали поражения компонентов Qwen3-30B-A3B-Instruct-2507: удаление семи экспертов и одной головы внимания сильнее затрудняло называние редких слов, а удаление четырёх голов внимания ухудшало выбор слова при семантически близком отвлекающем варианте. Авторы сообщают, что эти эффекты возникали при сохранном понимании, но модель не воспроизвела некоторые другие признаки семантической афазии; выводы относятся к симуляции на языковых моделях.\",\n      \"url\": \"https://arxiv.org/abs/2612.02466\",\n      \"source\": \"arXiv · Computation and Language\",\n      \"published\": \"2026-12-03T05:00:00+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"798e035651ffc05f0aa2\",\n      \"title\": \"DR Tulu 2: симулированный поиск ускоряет обучение исследовательских ИИ-агентов\",\n      \"summary\": \"В препринте DR-Anything описана система, которая по коллекции документов и небольшому набору исходных примеров создаёт исследовательские задачи и симулированные поисковые среды для обучения с подкреплением. Авторы сообщают, что локальный поиск сокращает время ожидания на один rollout в 233 раза; обученная в симуляции модель DR-Tulu2-4B, по их данным, показала лучшие результаты среди открытых Deep Research-агентов на 9 из 10 бенчмарков.\",\n      \"url\": \"https://arxiv.org/abs/2612.02821\",\n      \"source\": \"arXiv · Computation and Language\",\n      \"published\": \"2026-12-03T05:00:00+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"95be51e5180ad1df0014\",\n      \"title\": \"Восемь компаний призвали ускорить переход на постквантовую криптографию\",\n      \"summary\": \"Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI и Oracle поддержали призыв США ускорить внедрение стандартов постквантовой криптографии NIST. Глава Cloudflare Мэттью Принс заявил, что компании получили закрытый брифинг, и назвал переход срочным, но подробностей о сообщённых открытиях не раскрыл.\",\n      \"url\": \"https://openai.com/index/joint-statement-post-quantum-cryptography/\",\n      \"source\": \"OpenAI\",\n      \"published\": \"2026-12-03T03:58:00+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"bc499e212893359d1ee5\",\n      \"title\": \"Публикация обсуждает применение eBPF для контроля агентных систем\",\n      \"summary\": \"Публикация «Agent harnesses need their eBPF» посвящена использованию eBPF для наблюдения за действиями агентных систем и их ограничения. В комментариях Hacker News участники обсуждают песочницы, политики доступа к файлам и сети, аудит и применение SMT-ограничений.\",\n      \"url\": \"https://ut-infraai.github.io/2026/12/01/agent-harnesses-need-their-ebpf/\",\n      \"source\": \"ut-infraai.github.io\",\n      \"published\": \"2026-12-03T03:55:54+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"98225834297b63c08789\",\n      \"title\": \"OpenAI передумала прекращать сотрудничество с Cursor\",\n      \"summary\": \"TechCrunch сообщает, что OpenAI решила не отказываться от Cursor. В заголовке издания это связывается с новой сделкой со SpaceX, но подробностей сделки в предоставленном тексте нет.\",\n      \"url\": \"https://techcrunch.com/2026/12/02/openai-reverses-cursor-cutoff-after-new-deal-with-spacex/\",\n      \"source\": \"TechCrunch · AI\",\n      \"published\": \"2026-12-03T02:10:36+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"e7398d2446d88f07c83b\",\n      \"title\": \"В обсуждении WireGuard затронули постквантовую защиту и возможную версию v2\",\n      \"summary\": \"В комментариях к письму о WireGuard обсуждали постквантовую криптографию и возможную WireGuard v2; сведений о принятых решениях или сроках нет. Один из участников написал, что планирует использовать X25519MLKEM768 для TLS, и спросил, поступают ли так другие.\",\n      \"url\": \"https://lists.zx2c4.com/pipermail/wireguard/2026-December/009817.html\",\n      \"source\": \"lists.zx2c4.com\",\n      \"published\": \"2026-12-02T21:26:00+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"e03f220265126b446139\",\n      \"title\": \"Разбор рекомендаций NSA по постквантовой криптографии\",\n      \"summary\": \"В статье «What to Make of the NSA Advisory» разбираются временные ограничения на RSA и сроки перехода устройств для NSS на постквантовые алгоритмы. В комментариях к материалу приводятся утверждения, что RSA пока разрешён при размере ключа не менее 3072 бит, новые продукты для NSS с 2027 года не должны полагаться на неквантово-устойчивый корень доверия, а все доступные устройства должны поддерживать квантово-устойчивые алгоритмы к концу 2030 года.\",\n      \"url\": \"https://words.filippo.io/nsa-advisory/\",\n      \"source\": \"words.filippo.io\",\n      \"published\": \"2026-12-02T19:24:41+00:00\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"d30bd2c8fe254c42d20b\",\n      \"title\": \"Amazon представила модель Ergo с открытыми весами\",\n      \"summary\": \"По сообщению Habr, 1 декабря 2026 года на AWS re:Invent Amazon представила Ergo — модель с открытыми весами для разработки ПО, создания AI-агентов и автоматизации рабочих процессов. В материале указаны архитектура Mixture-of-Experts, 1,1 трлн параметров, 55 млрд активных параметров на токен и контекстное окно на 1 млн токенов.\",\n      \"url\": \"https://habr.com/ru/articles/1115208/?utm_campaign=1115208&utm_source=habrahabr&utm_medium=rss\",\n      \"source\": \"Хабр · Искусственный интеллект\",\n      \"published\": \"2026-12-02T16:23:33+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"8f76750868ed567a2948\",\n      \"title\": \"Meta исключит немаркированный реалистичный ИИ-контент из рекомендаций\",\n      \"summary\": \"Meta расширяет требования к маркировке: созданные ИИ фотореалистичные изображения нужно будет обозначать как ИИ-контент. Компания также заявила, что немаркированный реалистичный ИИ-контент не будет допускаться к рекомендациям в Instagram и Facebook.\",\n      \"url\": \"https://www.theverge.com/tech/1048699/instagram-unlabeled-ai-content-recommendations-blocked\",\n      \"source\": \"The Verge · AI\",\n      \"published\": \"2026-12-02T16:00:00+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"b63be8ae138dbd99f726\",\n      \"title\": \"Hugging Face представила MolmoWeb 2\",\n      \"summary\": \"Hugging Face представила MolmoWeb 2 — обновление открытых визуальных веб-агентов, обученных с использованием обучения с подкреплением. Подробности об изменениях в предоставленных материалах отсутствуют.\",\n      \"url\": \"https://huggingface.co/blog/allenai/molmoweb2\",\n      \"source\": \"Hugging Face\",\n      \"published\": \"2026-12-02T15:59:23+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"2a63e3d913a6c17cc13f\",\n      \"title\": \"Don Julio и DoorDash запустили праздничную кампанию с Lil Jon и Big Sean\",\n      \"summary\": \"Кампания рассчитана на покупателей, откладывающих подарки на последний момент. По данным источника, она включает 15-секундный ролик и праздничную цепочку публикаций; бренд текилы использует сезонный рост заказов премиальных спиртных напитков.\",\n      \"url\": \"https://www.marketingdive.com/news/don-julio-doordash-tap-lil-jon-and-big-sean-to-assist-last-minute-gift-giv/876115/\",\n      \"source\": \"Marketing Dive\",\n      \"published\": \"2026-12-02T15:49:00+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"07ec674d12549d458c64\",\n      \"title\": \"НПО «Андроидная техника» подало заявку на регистрацию системы анализа публикаций\",\n      \"summary\": \"НПО «Андроидная техника» подало заявление о включении в реестр российского ПО программы «Система анализа экспортного контроля научных публикаций». По данным источника, система использует нейросети Google и Alibaba для поиска в научных работах сведений о товарах и технологиях двойного назначения; включение программы в реестр пока не подтверждено.\",\n      \"url\": \"https://www.cnews.ru/news/top/2026-12-02_rossiyane_sozdali_po_dlya_poiska\",\n      \"source\": \"CNews\",\n      \"published\": \"2026-12-02T15:23:00+00:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"901031bf21ec602d6716\",\n      \"title\": \"На AI Awards 2026 обсудили оценку ИИ-пилотов и риски внедрения\",\n      \"summary\": \"Представители НИУ ВШЭ, «Билайна», «Северсталь-Инфоком» и CICADA8 (МТС) на AI Awards 2026 в Москве рекомендовали оценивать ИИ-пилоты через 90 дней и сопоставлять экономический эффект проекта с затратами: по их словам, эффект должен примерно втрое превышать расходы. Также они отметили необходимость контролировать использование сотрудниками внешних нейросетей и учитывать новые киберриски.\",\n      \"url\": \"https://www.computerra.ru/378421/v-vshe-bilajne-severstali-i-mts-rasskazali-kak-otsenivat-effekt-i-riski-vnedreniya-ii/\",\n      \"source\": \"Компьютерра\",\n      \"published\": \"2026-12-02T15:14:33+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"8d911eb36001a8ea18e1\",\n      \"title\": \"EVA-Bench расширили для оценки моделей на разных языках\",\n      \"summary\": \"В материале Hugging Face рассказывается о мультиязычном расширении EVA-Bench. По описанию, англоязычные оценки не показывают, насколько хорошо модели работают на других языках; подробности изменений в предоставленных данных отсутствуют.\",\n      \"url\": \"https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual\",\n      \"source\": \"Hugging Face\",\n      \"published\": \"2026-12-02T15:06:47+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"9a9ec8024826b4f18f49\",\n      \"title\": \"GameMaker применит политику Godot к ИИ-вкладам\",\n      \"summary\": \"GameMaker объявила, что будет применять политику Godot к материалам, созданным с помощью ИИ и предлагаемым участниками проекта. По данным предоставленного описания, цель — унифицировать правила для контрибьюторов.\",\n      \"url\": \"https://gamemaker.io/en/blog/gamemaker-ai-contributions\",\n      \"source\": \"gamemaker.io\",\n      \"published\": \"2026-12-02T14:48:05+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"c58110170020ae56de0d\",\n      \"title\": \"Руководители телеканалов не готовы передавать ИИ редакционную ответственность\",\n      \"summary\": \"На конференции Telefamily Days руководители российских телеканалов обсудили коммерческое использование контента, созданного нейросетями, и его маркировку. Алексей Земский указал на необходимость определить условия коммерческого использования такого контента, Алексей Ефимов — на риск сомнений зрителей в достоверности новостей из-за маркировки, а Григорий Урьев заявил, что телеканалы не передадут ИИ функцию редактора и не верит в полную автоматизацию телевидения.\",\n      \"url\": \"https://max.ru/sostav\",\n      \"source\": \"sostav\",\n      \"published\": \"2026-12-02T14:37:01+00:00\",\n      \"category\": \"ru\"\n    },\n    {\n      \"id\": \"40f7e66ccf57e35c6a50\",\n      \"title\": \"Исследование связало строгие запреты на телефоны с приростом успеваемости\",\n      \"summary\": \"В отчёте об исследовании примерно 3,3 млн учеников из 4 600 школ США говорится, что строгие запреты с использованием запираемых чехлов связаны с приростом результатов по математике и чтению примерно на 0,01 стандартного отклонения в год — эквивалентом одной-двух дополнительных недель обучения. Один из комментаторов оспорил статистическую значимость вывода: по его словам, значимый результат получен после исключения данных, не предусмотренного предварительной регистрацией анализа.\",\n      \"url\": \"https://cepr.harvard.edu/news/2026/11/strict-cell-phone-bans-seem-plug-about-half-leak-harvard-economist-finds-locking\",\n      \"source\": \"cepr.harvard.edu\",\n      \"published\": \"2026-12-02T13:30:34+00:00\",\n      \"category\": \"us\"\n    },\n    {\n      \"id\": \"1bb2651ee771f6d37593\",\n      \"title\": \"ETH Zurich разработала внутриротовой датчик InvisiSpeech\",\n      \"summary\": \"Устройство InvisiSpeech крепится между коренным зубом и щекой и считывает вибрации языка, чтобы передавать беззвучно произнесённые команды нейросети на смартфоне. В испытаниях на 15 добровольцах оно распознало 91,5% из 50 заранее заданных англоязычных команд в тишине; при постороннем шуме точность составила 86,3%, а во время ходьбы — 47,6%. Разработчики хотят научить систему распознавать длинные фразы и стабильно работать в движении.\",\n      \"url\": \"https://siplab.org/projects/InvisiSpeech\",\n      \"source\": \"hiaimedia\",\n      \"published\": \"2026-12-02T13:19:32+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"e08b6e6136d0a190f880\",\n      \"title\": \"Фовеальная модель ViT почти вдвое сокращает вычисления\",\n      \"summary\": \"Авторы описывают модель, которая сначала анализирует изображение в разрешении 224 px, а затем выбирает участки для обработки в высоком разрешении. По их данным, вычислений требуется почти вдвое меньше, чем у ViT на 448 px, а точность сопоставима с базовой моделью на четырёх из пяти датасетов; код открыт.\",\n      \"url\": \"https://habr.com/ru/articles/1115098/?utm_campaign=1115098&utm_source=habrahabr&utm_medium=rss\",\n      \"source\": \"Хабр · Машинное обучение\",\n      \"published\": \"2026-12-02T12:42:15+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"731707b9a398e77ef103\",\n      \"title\": \"Google расширяет Favorites на AI Mode и Discover\",\n      \"summary\": \"Google разворачивает обновления Search: функция Favorites будет показывать больше материалов с выбранных пользователем сайтов в Top Stories, Discover, AI Mode и Search AI Overviews. В AI Mode и AI Overviews избранные источники будут отмечаться синей галочкой; обновления также призваны помочь издателям отслеживать появление их материалов в функциях ИИ-поиска.\",\n      \"url\": \"https://www.theverge.com/tech/1048580/google-favorites-search-news-discover-ai-summaries\",\n      \"source\": \"The Verge · AI\",\n      \"published\": \"2026-12-02T12:27:57+00:00\",\n      \"category\": \"marketing\"\n    },\n    {\n      \"id\": \"ce390bfe91e37f51a21e\",\n      \"title\": \"ИИ оценивает висцеральный жир по 3D-форме живота\",\n      \"summary\": \"Американские исследователи обучили модель на 23 тыс. КТ-снимков: в тестах она определяла висцеральное ожирение в 95% случаев, а сердечную недостаточность, болезни почек и гипертонию — примерно в 80%. Авторы создали прототип мобильного 3D-сканера; его точность ещё предстоит проверить, сравнив сканы с КТ тех же людей.\",\n      \"url\": \"https://www.rsna.org/media/press/2026/2688\",\n      \"source\": \"hiaimedia\",\n      \"published\": \"2026-12-02T11:19:28+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"96fba965dd9d18069988\",\n      \"title\": \"Google DeepMind представила модель CellGemma для исследований клеточных реакций\",\n      \"summary\": \"По описанию Google DeepMind, CellGemma предназначена для прогнозирования клеточных реакций и помощи в поиске новых методов лечения рака. В предоставленных материалах нет подробностей о результатах модели или независимой проверке заявлений.\",\n      \"url\": \"https://deepmind.google/models/gemma/cellgemma/\",\n      \"source\": \"deepmind.google\",\n      \"published\": \"2026-12-02T08:41:23+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"32a56d4dd018445759f1\",\n      \"title\": \"EBS выделил постоянный эфирный слот для ИИ-мультсериалов\",\n      \"summary\": \"С 1 декабря южнокорейский общественный образовательный телеканал EBS показывает пять мультсериалов, созданных с помощью ИИ: их выбрали из 429 заявок и включили в постоянный слот — по полчаса трижды в неделю. Среди персонажей — кот, владеющий книжным магазином, и мальчик, путешествующий по сказочным мирам с помощью ИИ.\",\n      \"url\": \"https://www.awn.com/news/koreas-ebs-gives-generative-ai-animation-weekday-block-its-own\",\n      \"source\": \"hiaimedia\",\n      \"published\": \"2026-12-02T06:26:24+00:00\",\n      \"category\": \"china\"\n    },\n    {\n      \"id\": \"b714e490ed68e1ff471d\",\n      \"title\": \"Исследование сравнивает нейросети на формальных языках\",\n      \"summary\": \"Авторы статьи arXiv:2612.00199v1 проверили трансформеры, простые RNN и LSTM на наборе SoL: по 30 случайно выбранных языков из каждого из четырёх классов. Трансформеры распознавали некоторые языки классов R-тривиальных и звёздно-свободных, но не распознавали регулярные языки, не являющиеся звёздно-свободными; все модели хорошо приближали контекстно-свободные языки, но испытывали трудности с их точным распознаванием.\",\n      \"url\": \"https://arxiv.org/abs/2612.00199\",\n      \"source\": \"arXiv · AI\",\n      \"published\": \"2026-12-02T05:00:00+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"44bff40c9fe9a872e50f\",\n      \"title\": \"Google DeepMind представила CellGemma для прогнозирования реакций клеток\",\n      \"summary\": \"Google DeepMind представила CellGemma — модель для прогнозирования реакций клеток. Компания заявляет, что разработка призвана ускорить исследования рака; подробности о возможностях и результатах модели в предоставленных материалах не указаны.\",\n      \"url\": \"https://deepmind.google/blog/cellgemma-predicting-cell-responses-to-help-accelerate-cancer-research/\",\n      \"source\": \"Google DeepMind\",\n      \"published\": \"2026-12-01T17:01:46+00:00\",\n      \"category\": \"models\"\n    },\n    {\n      \"id\": \"8865f1872d6a4d13141e\",\n      \"title\": \"Google DeepMind представила настройки Antigravity для работы с научными статьями\",\n      \"summary\": \"Google DeepMind сообщила о новых настройках Scientific Literature для Google Antigravity. Они предназначены для преобразования научных статей в наборы данных и проверки цитирований в рукописях.\",\n      \"url\": \"https://deepmind.google/blog/scientific-data-curation-citation-verification-with-google-antigravity/\",\n      \"source\": \"Google DeepMind\",\n      \"published\": \"2026-12-01T16:58:29+00:00\",\n      \"category\": \"practice\"\n    },\n    {\n      \"id\": \"167cc122864d48b1c744\",\n      \"title\": \"Hugging Face рассказала, как опыт VAKRA применили в CUGA\",\n      \"summary\": \"В материале Hugging Face команда IBM Research рассказывает, какие уроки проекта VAKRA использовала при настройке CUGA. По предоставленным данным, речь идёт о создании более управляемых AI-агентов; подробности изменений не указаны.\",\n      \"url\": \"https://huggingface.co/blog/ibm-research/cuga-lessons-from-vakra\",\n      \"source\": \"Hugging Face\",\n      \"published\": \"2026-12-01T15:50:26+00:00\",\n      \"category\": \"practice\"\n    }\n  ]\n}</script>\n";
try {
  const saved = localStorage.getItem("neuro-pulse-theme");
  host.dataset.theme = saved === "dark" || saved === "light"
    ? saved
    : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
} catch {
  host.dataset.theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

window.NEURO_FEEDBACK_ENDPOINT = "https://script.google.com/macros/s/AKfycbzhaXq5zCKruInkiJA-phD8_R-jc-cP_ljh20nWYjJFNpXXXe5v708GQDViox2xX6Sr/exec";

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
const get = (id) => root.getElementById(id);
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
root.querySelector('a[href="#feedback"]').addEventListener("click", openFeedback);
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
  const dark = host.dataset.theme === "dark";
  get("theme").setAttribute("aria-label", dark ? "Включить светлую тему" : "Включить тёмную тему");
  get("theme-icon").textContent = dark ? "☀" : "◐";
  get("theme-label").textContent = dark ? "Светлая" : "Тёмная";
}
get("theme").addEventListener("click", () => {
  const theme = host.dataset.theme === "dark" ? "light" : "dark";
  host.dataset.theme = theme;
  try { localStorage.setItem("neuro-pulse-theme", theme); } catch { /* Private storage may be disabled. */ }
  labelTheme();
});
async function refresh() {
  if (!["http:", "https:"].includes(location.protocol)) return;
  try {
    const response = await fetch("https://wowweroni.github.io/neuro-pulse/news.json", {cache:"no-cache"});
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


function followSection() {
  const hash = location.hash.slice(1);
  if (["brief", "news", "archive", "feedback"].includes(hash)) {
    root.getElementById(hash).scrollIntoView();
  }
}
window.addEventListener("hashchange", followSection);
root.addEventListener("click", (event) => {
  const anchor = event.target.closest("a[href^='#']");
  if (anchor && anchor.hash === location.hash) followSection();
});
if (location.hash) requestAnimationFrame(followSection);
refresh();

})();
