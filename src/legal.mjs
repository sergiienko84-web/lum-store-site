// Privacy e cookie policy. I dati mancanti vengono presi da content/settings.json.
// Se un dato manca, sul sito appare un segnaposto evidenziato.
import { SITE } from './content.mjs';

const todo = (label) => `<mark class="todo">${label}</mark>`;

function ctx(s, lang) {
  const miss = {
    it: { address: 'indirizzo della sede da completare', email: 'email da completare' },
    en: { address: 'registered address to be added', email: 'email to be added' },
    uk: { address: 'адресу ще потрібно додати', email: 'email ще потрібно додати' },
  }[lang];
  return {
    address: s.address ? `${s.address}` : todo(miss.address),
    email: s.email ? `<a href="mailto:${s.email}">${s.email}</a>` : todo(miss.email),
    pec: s.pec ? `, PEC <a href="mailto:${s.pec}">${s.pec}</a>` : '',
    rea: s.rea ? `, REA ${s.rea}` : '',
  };
}

export const LEGAL_UPDATED = '2026-12-17';

export function privacy(lang, s) {
  const c = ctx(s, lang);
  if (lang === 'it') return {
    title: 'Informativa sulla privacy · Level Up Marketplaces',
    description: 'Informativa sul trattamento dei dati personali del sito lum-store.com (art. 13 Regolamento UE 2016/679).',
    h1: 'Informativa sulla privacy',
    body: `
<p>Questa informativa descrive come vengono trattati i dati personali di chi visita il sito <strong>lum-store.com</strong>, ai sensi dell’art. 13 del Regolamento (UE) 2016/679 (GDPR).</p>
<h2>Titolare del trattamento</h2>
<p>${SITE.legalName} (Level Up Marketplaces), impresa individuale, P.IVA ${SITE.vat}${c.rea}, ${c.address}. Contatto: ${c.email}${c.pec}.</p>
<h2>Quali dati trattiamo</h2>
<p><strong>Dati di navigazione.</strong> Il sito è ospitato da GitHub Pages. Per funzionare e per motivi di sicurezza, il fornitore del servizio registra automaticamente alcuni dati tecnici delle richieste, come l’indirizzo IP, la data e l’ora, la pagina richiesta e il tipo di browser. Il sito non utilizza strumenti di statistica, pubblicità o profilazione.</p>
<p><strong>Dati inviati volontariamente.</strong> Se ci scrivi via email, trattiamo l’indirizzo e le informazioni contenute nel messaggio solo per rispondere.</p>
<h2>Finalità e base giuridica</h2>
<ul>
<li>Fornire il sito e garantirne la sicurezza: legittimo interesse del titolare (art. 6.1.f GDPR).</li>
<li>Rispondere alle comunicazioni ricevute: esecuzione di misure richieste dall’interessato o legittimo interesse (art. 6.1.b e 6.1.f GDPR).</li>
</ul>
<h2>Destinatari e trasferimenti</h2>
<p>I dati di navigazione sono trattati da GitHub, Inc. (Stati Uniti) in qualità di fornitore del servizio di hosting. Il trasferimento verso gli Stati Uniti avviene sulla base dell’EU-U.S. Data Privacy Framework e/o delle clausole contrattuali standard approvate dalla Commissione europea. Le email sono gestite tramite Google Workspace (Google Ireland Ltd). I dati non vengono venduti né diffusi.</p>
<h2>Conservazione</h2>
<p>I dati di navigazione sono conservati dal fornitore di hosting per il tempo strettamente necessario alla sicurezza del servizio. Le email sono conservate per il tempo necessario a gestire la comunicazione e per gli eventuali obblighi di legge.</p>
<h2>Link esterni</h2>
<p>Il sito contiene semplici link ad Amazon, LinkedIn e YouTube. Nessun contenuto di questi servizi è incorporato nelle pagine: cliccando su un link si passa al sito esterno, che applica la propria informativa.</p>
<h2>I tuoi diritti</h2>
<p>Puoi chiedere in qualsiasi momento l’accesso ai tuoi dati, la rettifica, la cancellazione, la limitazione del trattamento, la portabilità e opporti al trattamento (artt. 15–22 GDPR), scrivendo a ${c.email}. Hai inoltre il diritto di proporre reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" rel="noopener">www.garanteprivacy.it</a>).</p>
<h2>Cookie</h2>
<p>Il sito non utilizza cookie. Maggiori dettagli nella <a href="{{cookies}}">cookie policy</a>.</p>
<p class="small">Ultimo aggiornamento: 17 dicembre 2026.</p>`,
  };
  if (lang === 'en') return {
    title: 'Privacy policy · Level Up Marketplaces',
    description: 'How personal data is processed on lum-store.com (Article 13 of Regulation (EU) 2016/679).',
    h1: 'Privacy policy',
    body: `
<p class="small">This is a translation. In case of differences, the Italian version prevails.</p>
<p>This notice explains how personal data of visitors to <strong>lum-store.com</strong> is processed, under Article 13 of Regulation (EU) 2016/679 (GDPR).</p>
<h2>Data controller</h2>
<p>${SITE.legalName} (Level Up Marketplaces), sole proprietorship, VAT no. ${SITE.vat}${c.rea}, ${c.address}. Contact: ${c.email}${c.pec}.</p>
<h2>What data we process</h2>
<p><strong>Browsing data.</strong> The site is hosted on GitHub Pages. To operate the service and keep it secure, the provider automatically logs some technical data about requests, such as IP address, date and time, the page requested and the browser type. The site uses no analytics, advertising or profiling tools.</p>
<p><strong>Data you send us.</strong> If you email us, we use your address and the content of your message only to reply.</p>
<h2>Purposes and legal basis</h2>
<ul>
<li>Providing the site and keeping it secure: legitimate interest (Art. 6(1)(f) GDPR).</li>
<li>Replying to messages: steps requested by you, or legitimate interest (Art. 6(1)(b) and (f) GDPR).</li>
</ul>
<h2>Recipients and transfers</h2>
<p>Browsing data is processed by GitHub, Inc. (USA) as hosting provider. Transfers to the USA rely on the EU-U.S. Data Privacy Framework and/or the European Commission’s standard contractual clauses. Email is handled through Google Workspace (Google Ireland Ltd). Data is never sold or disclosed.</p>
<h2>Retention</h2>
<p>Browsing data is kept by the hosting provider only as long as needed for security. Emails are kept as long as needed to handle the correspondence and to meet any legal obligations.</p>
<h2>External links</h2>
<p>The site contains plain links to Amazon, LinkedIn and YouTube. No content from these services is embedded; following a link takes you to the external site, which applies its own policy.</p>
<h2>Your rights</h2>
<p>You may at any time request access, rectification, erasure, restriction, portability, or object to processing (Arts. 15–22 GDPR) by writing to ${c.email}. You also have the right to lodge a complaint with the Italian Data Protection Authority (<a href="https://www.garanteprivacy.it" rel="noopener">www.garanteprivacy.it</a>).</p>
<h2>Cookies</h2>
<p>This site does not use cookies. See the <a href="{{cookies}}">cookie policy</a>.</p>
<p class="small">Last updated: 17 December 2026.</p>`,
  };
  return {
    title: 'Політика конфіденційності · Level Up Marketplaces',
    description: 'Як обробляються персональні дані на сайті lum-store.com (ст. 13 Регламенту ЄС 2016/679).',
    h1: 'Політика конфіденційності',
    body: `
<p class="small">Це переклад. У разі розбіжностей переважає італійська версія.</p>
<p>Цей документ пояснює, як обробляються персональні дані відвідувачів сайту <strong>lum-store.com</strong> відповідно до ст. 13 Регламенту (ЄС) 2016/679 (GDPR).</p>
<h2>Контролер даних</h2>
<p>${SITE.legalName} (Level Up Marketplaces), індивідуальне підприємство, P.IVA ${SITE.vat}${c.rea}, ${c.address}. Контакт: ${c.email}${c.pec}.</p>
<h2>Які дані ми обробляємо</h2>
<p><strong>Технічні дані відвідування.</strong> Сайт розміщено на GitHub Pages. Для роботи сервісу та безпеки провайдер автоматично записує деякі технічні дані запитів: IP-адресу, дату й час, запитану сторінку та тип браузера. Сайт не використовує аналітику, рекламу чи профілювання.</p>
<p><strong>Дані, які ви надсилаєте самі.</strong> Якщо ви пишете нам електронною поштою, ми використовуємо вашу адресу та зміст листа лише для відповіді.</p>
<h2>Мета та правова підстава</h2>
<ul>
<li>Робота та безпека сайту: законний інтерес (ст. 6.1.f GDPR).</li>
<li>Відповідь на повідомлення: дії на ваш запит або законний інтерес (ст. 6.1.b та 6.1.f GDPR).</li>
</ul>
<h2>Отримувачі та передача даних</h2>
<p>Технічні дані обробляє GitHub, Inc. (США) як хостинг-провайдер. Передача до США здійснюється на підставі EU-U.S. Data Privacy Framework та/або стандартних договірних положень Європейської комісії. Пошта працює через Google Workspace (Google Ireland Ltd). Дані не продаються й не поширюються.</p>
<h2>Строк зберігання</h2>
<p>Технічні дані зберігаються провайдером лише стільки, скільки потрібно для безпеки. Листи зберігаються, доки це потрібно для листування та виконання вимог закону.</p>
<h2>Зовнішні посилання</h2>
<p>Сайт містить звичайні посилання на Amazon, LinkedIn і YouTube. Вміст цих сервісів не вбудовано; перейшовши за посиланням, ви потрапляєте на зовнішній сайт із власною політикою.</p>
<h2>Ваші права</h2>
<p>Ви можете будь-коли попросити доступ до своїх даних, їх виправлення, видалення, обмеження обробки, перенесення або заперечити проти обробки (ст. 15–22 GDPR), написавши на ${c.email}. Ви також маєте право подати скаргу до італійського органу із захисту даних (<a href="https://www.garanteprivacy.it" rel="noopener">www.garanteprivacy.it</a>).</p>
<h2>Cookie</h2>
<p>Сайт не використовує cookie. Детальніше — у <a href="{{cookies}}">політиці щодо cookie</a>.</p>
<p class="small">Останнє оновлення: 17 грудня 2026 р.</p>`,
  };
}

export function cookies(lang) {
  if (lang === 'it') return {
    title: 'Cookie policy · Level Up Marketplaces',
    description: 'Il sito lum-store.com non utilizza cookie né altri strumenti di tracciamento.',
    h1: 'Cookie policy',
    body: `
<p>Il sito <strong>lum-store.com</strong> non utilizza cookie, né tecnici né di profilazione, e non impiega altri strumenti di tracciamento (pixel, fingerprinting, statistiche di terze parti).</p>
<p>I caratteri tipografici e le immagini sono ospitati direttamente sul sito: la navigazione non comporta collegamenti a servizi di terze parti. Per questo motivo non viene mostrato alcun banner per il consenso.</p>
<p>I link verso Amazon, LinkedIn e YouTube portano a siti esterni, che utilizzano i propri cookie secondo le rispettive informative.</p>
<p>Se in futuro venissero introdotti strumenti che richiedono il consenso, questa pagina sarà aggiornata e il consenso verrà richiesto prima del loro utilizzo.</p>
<p>Per il trattamento dei dati personali si veda l’<a href="{{privacy}}">informativa sulla privacy</a>.</p>
<p class="small">Ultimo aggiornamento: 17 dicembre 2026.</p>`,
  };
  if (lang === 'en') return {
    title: 'Cookie policy · Level Up Marketplaces',
    description: 'lum-store.com does not use cookies or other tracking tools.',
    h1: 'Cookie policy',
    body: `
<p class="small">This is a translation. In case of differences, the Italian version prevails.</p>
<p><strong>lum-store.com</strong> does not use cookies, technical or profiling, and uses no other tracking tools (pixels, fingerprinting, third-party analytics).</p>
<p>Fonts and images are hosted on the site itself, so browsing it does not connect you to third-party services. That is why no consent banner is shown.</p>
<p>Links to Amazon, LinkedIn and YouTube lead to external sites, which use their own cookies under their own policies.</p>
<p>If tools requiring consent are ever introduced, this page will be updated and consent will be requested before they are used.</p>
<p>For personal data, see the <a href="{{privacy}}">privacy policy</a>.</p>
<p class="small">Last updated: 17 December 2026.</p>`,
  };
  return {
    title: 'Політика щодо cookie · Level Up Marketplaces',
    description: 'Сайт lum-store.com не використовує cookie та інші засоби відстеження.',
    h1: 'Політика щодо cookie',
    body: `
<p class="small">Це переклад. У разі розбіжностей переважає італійська версія.</p>
<p>Сайт <strong>lum-store.com</strong> не використовує cookie (ні технічні, ні рекламні) та інші засоби відстеження (пікселі, фінгерпринтинг, сторонню аналітику).</p>
<p>Шрифти й зображення розміщені на самому сайті, тож перегляд сторінок не підключає вас до сторонніх сервісів. Тому банер згоди не показується.</p>
<p>Посилання на Amazon, LinkedIn і YouTube ведуть на зовнішні сайти, які використовують власні cookie згідно зі своїми політиками.</p>
<p>Якщо в майбутньому зʼявляться інструменти, що потребують згоди, цю сторінку буде оновлено, а згоду буде запитано до їх використання.</p>
<p>Щодо персональних даних див. <a href="{{privacy}}">політику конфіденційності</a>.</p>
<p class="small">Останнє оновлення: 17 грудня 2026 р.</p>`,
  };
}
