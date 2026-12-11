# Întreținerea cursului Claude

## Ritm și responsabilitate

Revizuiește cursul lunar și după anunțurile Anthropic sau schimbările legislative care îl pot afecta. Verifică sursele oficiale, nu doar data unei pagini secundare. Notează data consultării, planul/organizația testată și schimbările făcute. Ultima revizuire documentată: 11 decembrie 2026.

## Revizuirea lunară

- [ ] Deschide fiecare sursă oficială de mai jos și sursele legate din modulele M1–M7. Confirmă că pagina există și susține afirmația exactă.
- [ ] Pentru funcțiile Claude, verifică numele curent, planurile, regiunea, platforma, disponibilitatea graduală și setările administratorului. Nu transforma o funcție în rollout într-o promisiune universală.
- [ ] Revizuiește instantaneul de modele și tarife API de la pagina 94 a manualului: compară modelele accesibile public, modelele cu acces limitat, prețurile pe token și exemplul de calcul cu paginile Anthropic actuale. Păstrează data consultării și separă informația istorică de afirmațiile despre situația curentă.
- [ ] Gmail: verifică limita actuală pentru atașamente, cerința de code execution/file creation și permisiunile de citire/trimitere. Explică faptul că aprobările și excepțiile pot depinde de modul Auto și de politica organizației.
- [ ] Drive: verifică precis ce poate citi, crea, edita, muta, partaja sau șterge conectorul. Nu afirma că poate modifica fișiere existente arbitrare: documentația curentă limitează mutarea/partajarea/ștergerea la fișierele create de Claude.
- [ ] Projects și memory: verifică separarea memoriei pe proiect, folosirea opțională a memoriei contului în proiect și controlul „Use account memory”. Verifică și opțiunea de oprire a memoriei pentru o conversație înainte de primul mesaj.
- [ ] Skills: verifică cerința de code execution, calea curentă către Customize/Skills, controalele organizației și comportamentul skill-urilor Anthropic pentru Word, Excel, PowerPoint și PDF. Distinge skill-urile integrate de cele pe care utilizatorul le adaugă.
- [ ] AI Act: citește FAQ-urile Comisiei și textul consolidat/actul de modificare. Pentru Art. 4, confirmă obligația organizației de a lua măsuri adaptate rolurilor, sistemelor și contextului; legea nu impune un nivel individual unic, un test sau un certificat. Cursul nu dovedește singur conformitatea organizației.
- [ ] AI Act Art. 50: distinge obligațiile furnizorului de cele ale implementatorului și verifică excepțiile, tipul de conținut și datele de aplicare. Regula nu înseamnă că orice text AI trebuie etichetat. Termenul tranzitoriu pentru obligația furnizorilor de marcare din Art. 50(2), aplicabil sistemelor introduse pe piață înainte de 2 august 2026, a expirat la 2 decembrie 2026; verifică regimul curent.
- [ ] Compară edițiile RO și EN: aceleași module, sublecții, competențe, răspunsuri corecte, explicații, prag de promovare, linkuri și limitări. Verificarea automată confirmă structura și numărul de elemente; nu înlocuiește revizia semantică și corectura unui vorbitor nativ.
- [ ] Revizuiește separat ghidul și manualul lung în engleză. Textul tradus automat este doar o versiune de lucru până la corectura nativă; scanurile paginilor manualului sunt în română și trebuie descrise ca atare.
- [ ] Actualizează datele „verificat” doar după consultarea efectivă a surselor. Revede canonical, `hreflang`, `og:url` și legăturile dintre versiuni la schimbări de adresă.
- [ ] Rulează `node tools/check-parity.mjs` după modificări de structură și verifică manual exemplele interactive din browser.

## Surse oficiale de urmărit

### Anthropic

- [Anthropic model updates](https://www.anthropic.com/news/models)
- [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Google Workspace connectors](https://support.claude.com/en/articles/10166901-use-google-workspace-connectors)
- [Projects](https://support.claude.com/en/articles/9519177-how-can-i-create-and-manage-projects)
- [Memory and chat search](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context)
- [Use Skills in Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude)
- [What are Skills?](https://support.claude.com/en/articles/12512176-what-are-skills)
- [Skills, connectors and plugins directory](https://support.claude.com/en/articles/14328846-browse-skills-connectors-and-plugins-in-one-directory)

### Uniunea Europeană

- [AI literacy FAQ — Article 4](https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers)
- [Transparency FAQ — Article 50](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act)
- [AI Act, Regulation (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng)
- [Digital Omnibus on AI, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng)
- [Commission guidance on Article 50 transparency obligations](https://digital-strategy.ec.europa.eu/en/policies/guidelines-ai-transparency-obligations)

## Nivelul de încredere al diplomei

Diploma actuală este o **confirmare locală, cu autoevaluare**, pentru parcurgerea cursului și promovarea testului din browser (minimum 16/20). Numele, scorul și rezultatul sunt generate din date locale; serverul nu validează identitatea, încercarea sau documentul. Nu există registru, identificator public de verificare ori acreditare externă. Prin urmare, documentul nu este o certificare independentă a competenței și nu dovedește conformitatea cu AI Act.

Nu mutăm verificarea pe server la acest nivel de încredere. Dacă se dorește ulterior o diplomă verificabilă independent, emiterea trebuie mutată pe server și trebuie păstrat un identificator unic, rezultatul, data, titularul și starea de revocare. O diplomă evaluată de trainer se descrie astfel doar după revizia reală a portofoliului și semnarea de către un trainer identificat; interfața actuală nu verifică identitatea sau semnătura trainerului.

## Acces, plăți și protecția conținutului

Politica afișată în aplicația Claude este explicită:

- **Gratuit:** pagina de start, ghidul începătorului, catalogul de skill-uri, glosarul, ajutorul, videoul de prezentare și lecțiile de citit din modulele M1–M7. HTML-ul, CSS-ul și `lectura.js` rămân publice pentru aceste previzualizări.
- **O plată unică de 5 €:** manualul complet din aplicație și PDF-ul original în română, pașii practici, checklist-urile, textele de copiat, uneltele și verificările modulelor, testul final și certificatul autoevaluat.
- **Cursul Agent AI de pe `agent.danenachesoft.space`:** lecțiile și instrumentele sunt gratuite; plata de 5 € deblochează numai testul final și certificatul autoevaluat.

| Flux | Verificare și protecție |
| --- | --- |
| Manualul Claude AI | Stripe Checkout; se verifică sesiunea plătită, plata unică, produsul și charge-ul. `curs.js`, fișierul JSON complet al manualului și PDF-ul original în română sunt servite numai după `auth_request`. Cookie-ul HttpOnly are termen de 30 de zile și se reînnoiește când registrul confirmă accesul activ. Recuperarea caută în Stripe o sesiune plătită pentru emailul introdus și verifică registrul de acces; nu mai cere numărul sau linkul chitanței. Emailul singur nu dovedește controlul căsuței poștale, deci recuperarea este limitată la cinci încercări per IP. |
| Cursul Agent AI | `/api/cumpara`, `/api/acces` și `/api/recupereaza` verifică plățile Stripe. Tokenurile sunt semnate și expiră după 30 de zile; aplicația le revalidează periodic și le reînnoiește numai dacă registrul server-side indică acces activ. Tokenurile vechi sunt migrate după verificarea sesiunii Stripe. |

`/var/lib/agent-plata/access-registry.json` păstrează ID-ul sesiunii Stripe, PaymentIntent-ul, drepturile de acces și starea revocării; nu păstrează emailul. Webhook-ul Stripe de pe `https://claude.danenachesoft.space/api/stripe/webhook` validează semnătura pe corpul brut al cererii și actualizează registrul la `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`, `charge.dispute.created` și `charge.dispute.closed`. Deschiderea unei contestații revocă accesul; închiderea cu `won` reactivează accesul revocat numai din cauza contestației, iar `lost` și `warning_closed` îl mențin revocat. Rambursarea are prioritate și nu este anulată de rezultatul contestației. Registrul păstrează starea și timpul evenimentului pentru a ignora webhook-urile de contestație sosite în ordine veche; retrimiterile rămân idempotente.

Fișierele HTML, CSS, `manual.js` și `en/manual.js` rămân publice fiindcă oferă numai previzualizările gratuite și metadatele cuprinsului; materialele premium propriu-zise sunt în fișierele protejate de mai sus. Accesul server-side oprește cererile viitoare după revocare, dar nu poate șterge copii descărcate anterior. Cookie-urile vechi ale manualului nu conțin ID-ul sesiunii Stripe și nu pot fi migrate sigur; la prima vizită după această schimbare, cumpărătorii existenți pot folosi „Ai cumpărat deja cursul?” și emailul utilizat la plată.

## Salvarea și transferul progresului

Progresul cursantului se păstrează în `localStorage` pe dispozitiv; aplicația nu îl sincronizează cu un cont sau server. Exportul recomandat este un fișier JSON necriptat, care include bifele, răspunsurile, scorurile și textele introduse în curs, Manualul afacerii și notițele din caiet. Interfața avertizează să fie păstrat privat.

Linkurile de transfer noi sunt criptate în browser, atât în scriptul complet, cât și în fallback-ul pentru previzualizare, cu AES-GCM și o cheie derivată dintr-o parolă prin PBKDF2-SHA-256 (310.000 de iterații). Parola are minimum 12 caractere, nu apare în link și trebuie transmisă separat. Linkul conține întregul progres al cursantului; numai persoanele care au atât linkul, cât și parola îl pot importa. Linkul nu expiră și nu poate fi revocat din aplicație. Linkurile vechi necriptate sunt respinse și utilizatorul este îndrumat spre transferul prin fișier. Nu există sincronizare server-side sau recuperare a parolei.

Îmbunătățire de evaluat ulterior: sincronizare server-side cu autentificare, export și ștergere controlată, după definirea perioadei de retenție și a accesului administratorilor.

## Analytics și retenție

- Browserul trimite numai ruta logică a paginii la `/analytics/visit`. Nginx o transmite către API-ul Danensoft (`127.0.0.1:8091/analytics/visit`), care verifică originea, limitează rata și acceptă numai rute dintr-o listă fixă.
- Analytics de vizită stochează adresa IP, ruta logică și timestamp-ul; nu stochează URL-ul complet sau user-agent-ul. Raportul admin grupează vizitele după IP și estimează localizarea aproximativă pe baza IP-ului.
- Politica de retenție este de 30 de zile. `danen-claude-analytics-cleanup.timer` rulează zilnic în jurul orei 03:15 UTC și șterge din SQLite vizitele și înregistrările de plată mai vechi de 30 de zile; endpointul raportului păstrează aceeași curățare ca măsură de siguranță. O rulare ratată se recuperează la pornirea systemd datorită `Persistent=true`.
- La confirmarea plății pentru Manualul Claude AI, serviciul `agent-plata` trimite IP-ul către endpointul intern `/internal/claude-analytics/payment`, autentificat cu secret partajat. În tabelul de plăți analytics se păstrează IP-ul și timestamp-ul, nu ID-ul sesiunii sau suma. Raportul financiar separat interoghează Stripe și calculează plăți brute, rambursări și net.
- Endpointul asemănător `/api/analytics/visit` din `agent-plata` nu este cel folosit de ruta publică Nginx pentru curs.

## Implementări duplicate și rute legacy

Atelierul, testul și diploma active sunt în `curs.js` / `en/curs.js`. Fișierele redundante `activitati.js` și `en/activitati.js` au fost scoase; rutele vechi răspund `410 Gone`. Activele vechi din `practica/` au fost eliminate și rutele CSS/JS redirecționează către copiile canonice. Copiile de siguranță sunt în `/var/backups/claude-consolidation-20261211/`.

## Îmbunătățiri prioritare și stare

1. **Revocarea și restaurarea accesului după rambursare sau contestație — implementată:** registrul server-side revocă la deschiderea contestației, aplică rezultatul final Stripe și păstrează rambursările ca revocări permanente; starea evenimentelor protejează împotriva webhook-urilor sosite în ordine veche.
2. **Granița gratuit/plătit și protejarea fișierelor premium — implementată:** interfața precizează ce este gratuit; PDF-ul și JSON-ul manualului, alături de JavaScriptul interactiv, cer acces server-side. HTML-ul, CSS-ul și lecțiile de previzualizare rămân publice conform politicii afișate.
3. **Transferul progresului — implementat local:** fișierul este opțiunea implicită și rămâne necriptat; linkurile noi din scriptul complet și fallback folosesc criptare cu parolă, iar linkurile vechi necriptate sunt respinse. Linkurile nu expiră și nu pot fi revocate din aplicație. Evaluează sincronizarea server-side numai după ce sunt stabilite autentificarea, retenția și ștergerea controlată.
4. **Retenția analytics — implementată:** timer systemd zilnic șterge, după pragul de 30 de zile, atât vizitele, cât și IP-urile folosite la confirmările de plată; curățarea la citirea raportului rămâne ca protecție suplimentară.
5. **Corectura finală a ediției EN:** solicită o corectură editorială nativă pentru manualul de 101 pagini și înlocuiește scanurile în română cu pagini în engleză înainte de a prezenta manualul ca ediție complet tradusă.
6. **Diplomă verificabilă numai dacă se dorește acel nivel de încredere:** emitere pe server, identificator unic și pagină publică de verificare cu stare de revocare; colectează doar datele titularului strict necesare.
7. **Paritate și conținut — verificări structurale extinse:** checkerul validează acum linkurile interne și resursele locale, fragmentele, etichetele controalelor, textele accesibile, câmpurile manualului și paritatea ID-urilor controalelor RO/EN. Aceste verificări nu confirmă sensul traducerilor, calitatea explicațiilor sau echivalența competențelor; acestea cer în continuare corectură umană.
8. **Dimensiunea bundle-urilor — conținut încărcat la cerere:** ghidul, catalogul de skill-uri, exercițiile rapide și glosarul au fost extrase în module RO/EN separate. `course-content-loader.js` ține harta rutelor și cache-ul comun; pagina de start nu cere loaderul sau modulele. Lecțiile încarcă exercițiile și glosarul, iar ghidul și testul încarcă doar conținutul de care au nevoie. Banca testului final rămâne în bundle-ul premium protejat. Bundle-urile principale au scăzut de la 273.440 la 226.182 B (RO premium), de la 260.657 la 219.964 B (EN premium), de la 247.894 la 200.636 B (RO fallback) și de la 236.276 la 195.583 B (EN fallback). Verificarea browserului confirmă că la pornire nu se solicită nici loaderul, nici vreun chunk și că fiecare rută cere numai conținutul ei. Logica principală și textele interfeței rămân încă duplicate între RO/EN și premium/fallback; un runtime comun complet este o etapă separată, cu risc mai mare și economie suplimentară de întreținere.

## Verificări automate

Rulează `npm install` o singură dată, apoi `npm test`. `check:parity` compară structura RO/EN și verifică linkurile, resursele, etichetele, textele obligatorii și structura manualelor. `check:flows` pornește aplicația local și verifică în browser toate cele 16 rute în ambele limbi, atât cu scripturile premium, cât și cu fallback-urile servite de Nginx. Verifică și faptul că loaderul și chunk-urile localizate se descarcă numai la rutele care le folosesc; `check:parity` raportează dimensiunile brute și gzip pentru bundle-uri și chunk-uri. Verifică schimbarea limbii cu păstrarea rutei, înscrierea, revenirea după anularea plății, recuperarea accesului și transferul progresului prin link criptat, inclusiv cazul parolei greșite. Serviciile de plată sunt simulate; testele nu inițiază plăți Stripe reale. Corectura semantică și editorială RO/EN rămâne manuală.

Testele de browser folosesc Playwright și Chromium. Dacă instalarea Chromium implicită nu pornește în mediul curent, scriptul încearcă automat copiile `chrome-headless-shell` instalate în cache-ul Playwright.

## Jurnal

| Data | Acțiune |
| --- | --- |
| 2026-12-09 | Stabilită revizuire lunară și listă inițială; verificarea accesului din client documentată ca UX, nu drept limită de securitate. |
| 2026-12-11 | Corectate afirmații despre Workspace, memory, Skills și AI Act; adăugate surse oficiale și verificări lunare. Actualizat instantaneul modelelor și tarifelor API de la pagina 94 în RO/EN. Stabilit nivelul diplomei. Revizuite și sincronizate modulele RO/EN structural; manualul EN necesită în continuare corectură nativă. Verificate fluxurile Stripe, analytics, retenția și rutele Nginx; eliminate implementările duplicate nefolosite. |
| 2026-12-11 | Setat exportul de progres în fișier ca opțiune principală și documentat conținutul necriptat. Criptate linkurile de transfer cu AES-GCM și parolă; linkurile vechi necriptate sunt respinse. |
| 2026-12-11 | Activat timerul systemd zilnic pentru ștergerea vizitelor și IP-urilor de plată mai vechi de 30 de zile. Testul operațional a introdus și eliminat rânduri sintetice expirate; rularea normală a raportat zero înregistrări expirate rămase. |
| 2026-12-11 | Extins checkerul RO/EN pentru linkuri, resurse, etichete și câmpuri obligatorii; adăugate teste browser pentru 16 rute și fluxurile de înscriere, anulare, recuperare, transfer criptat și schimbare de limbă. Testele au găsit și reparat funcții lipsă pentru transfer și ghid în `curs.js`, `en/curs.js`, `lectura.js` și `en/lectura.js`. Corectura semantică EN rămâne manuală. |
| 2026-12-11 | Separat ghidul, catalogul de skill-uri, exercițiile și glosarul în chunk-uri RO/EN încărcate la cerere; mutată harta rutelor și cache-ul într-un loader comun. Adăugate și activate locații Nginx exacte pentru loader și cele opt chunk-uri publice; configurarea a trecut `nginx -t`, iar toate cele nouă URL-uri au răspuns HTTP 200. Bundle-urile au scăzut cu 15,6–19,1% în bytes, în funcție de ediție și fallback. Checkerul raportează dimensiuni raw/gzip, iar testele browser verifică încărcarea lazy pentru toate rutele. |
| 2026-12-11 | Eliminat din RO și EN câmpul pentru numărul/linkul chitanței din „Ai cumpărat deja cursul?”. Recuperarea caută acum sesiunea plătită în Stripe după email și păstrează verificarea registrului/revocărilor și limita de cinci încercări per IP. Actualizat serviciul `agent-plata`; checkerul de flux a fost aliniat la corpul email-only. |
| 2026-12-11 | Separată tratarea webhook-urilor de contestație: deschiderea revocă accesul, rezultatul `won` reactivează numai drepturile revocate de contestație, iar `lost` și `warning_closed` păstrează revocarea. Rambursările au prioritate. Registrul stochează starea/timpul evenimentelor și ignoră evenimentele mai vechi, inclusiv înregistrările vechi migrate la prima actualizare. |
