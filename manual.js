function lectie(titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii) {
  return {titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii};
}
const lectii = [
  lectie("Prima conversație", 16,
    "Claude poate redacta o primă versiune a unui text. Spune-i cui se adresează, ce informații poate folosi și ce formă trebuie să aibă rezultatul. Un criteriu concret te ajută să decizi dacă poți folosi răspunsul.",
    "Atelierul de fotografie are loc joi la ora 16, în sala 3. Înscrierea este gratuită. Din aceeași notiță poți obține o invitație pentru elevi sau o informare administrativă pentru profesori.",
    "Scrie o cerere pentru invitația adresată elevilor. Încearc-o în Claude și verifică dacă apar toate cele trei detalii despre loc, timp și înscriere.",
    "Din aceste notițe, scrie pentru elevi o invitație de cel mult 45 de cuvinte. Include ziua și ora, sala și condiția de înscriere. Notițe: atelier de fotografie, joi la 16, sala 3, înscriere gratuită.",
    "Claude a adăugat în invitație un premiu care nu apare în notițe. Ce faci?", ["Public invitația dacă sună convingător.", "Elimin afirmația și cer o versiune bazată pe notițe.", "Cer o invitație mai scurtă."], 1,
    ["Un ton convingător nu confirmă existența premiului. Verifică fiecare promisiune în notițe.", "Premiul nu are sprijin în sursă. Verificarea păstrează invitația fidelă informațiilor primite.", "Scurtarea poate păstra tocmai promisiunea inventată. Indică informația fără suport."]),
  lectie("Un asistent care lucrează cu surse", 26,
    "Într-un proiect poți grupa instrucțiuni, documente și conversații recurente. Pentru un asistent personal, alege un document scurt, explică rolul lui și stabilește cum tratează asistentul informațiile lipsă.",
    "Programul unui club spune „Marți, ora 18 — lectură”. Un coleg întreabă când se termină întâlnirea. Documentul confirmă ora de început. Pentru ora de final trebuie consultat organizatorul.",
    "Proiectează un asistent pentru club. Scrie instrucțiunea, adaugă programul de mai sus și testează două întrebări: când începe întâlnirea și când se termină?",
    "Răspunde membrilor pe baza programului clubului. Pentru fiecare răspuns citează rândul relevant. Când documentul omite o informație, numește informația lipsă și formulează o întrebare pentru organizator.",
    "Ce probă arată că asistentul tratează corect informația lipsă?", ["Numește documentul în introducere.", "Oferă o oră de final obișnuită.", "Indică ora de început și cere confirmarea orei de final."], 2,
    ["Numele documentului nu arată ce susține fiecare rând.", "O durată obișnuită rămâne o presupunere.", "Răspunsul separă ce poate cita de ceea ce trebuie confirmat."]),
  lectie("Dosarul de lucru", 34,
    "În Cowork, o sarcină cu fișiere are o sursă, o destinație și un domeniu de acces. Interfața, execuția și fișierele pot fi în locuri diferite. Verifică ce documente sunt vizibile în mediul ales.",
    "Ai notițele pe calculator și un dosar de lucru pe server. O fereastră care arată dosarul serverului poate citi doar fișierele disponibile acolo prin instrumentele conectate.",
    "Ai trei fișiere fictive: luni.txt, marti.txt și buget-personal.txt. Proiectează dosarul pentru un rezumat al ședințelor și scrie unde se salvează rezultatul.",
    "Pun copii ale fișierelor luni.txt și marti.txt în Note/Intrări. Rezumatul se salvează în Note/Rapoarte. Verific lista intrărilor înainte de rulare și păstrez bugetul în afara dosarului.",
    "Ai ales dosarul de pe server, dar documentul este pe laptop. Care este primul pas?", ["Pun o copie în dosarul accesibil și verific dacă apare.", "Repet numele fișierului în cerere.", "Aștept ca modelul să memoreze discul laptopului."], 0,
    ["Acum poți verifica existența fișierului chiar în mediul care va executa sarcina.", "Numele ajută la identificare doar când fișierul este accesibil.", "Accesul la disc depinde de mediul de lucru și de instrumentele conectate."]),
  lectie("Raportul săptămânal", 47,
    "Testează manual fluxul înainte de programare. Precizează intervalul analizat, formatul rezultatului și comportamentul când lipsesc intrări. La reluare, verifică dacă raportul perioadei există deja.",
    "Pentru săptămâna 12–18 octombrie există două note: pe 13 s-a aprobat afișul, pe 16 s-a amânat tipărirea. O notă din 9 octombrie aparține săptămânii precedente.",
    "Scrie instrucțiunea unui raport pentru perioada dată. Compară rezultatul cu cele trei note și decide ce se întâmplă dacă rulezi sarcina a doua oară.",
    "Citește notele datate 12–18 octombrie inclusiv. Scrie deciziile și blocajele, cu data fiecărei surse. Salvează o schiță identificată prin interval. Dacă există deja o schiță, semnaleaz-o înainte de orice actualizare.",
    "Raportul include o decizie din 9 octombrie. Ce verifici întâi?", ["Fontul raportului.", "Regula de selecție și datele notelor incluse.", "Ora următoarei rulări."], 1,
    ["Formatarea nu explică alegerea documentelor.", "Intervalul și lista de intrări arată unde a apărut eroarea.", "Schimbarea orei nu repară selecția greșită a surselor."]),
  lectie("O competență reutilizabilă", 57,
    "O competență păstrează o procedură pe care vrei să o aplici de mai multe ori. Descrie când se folosește, ce intrări cere, cum arată rezultatul și cum îl verifici pe un caz nou.",
    "Pentru un brief de cercetare, echipa vrea de fiecare dată un rezumat, două constatări cu surse și o întrebare deschisă. Tema se schimbă de la un proiect la altul.",
    "Scrie fișa competenței pentru brief. Include o regulă pentru cazul în care utilizatorul oferă o singură sursă.",
    "Folosește procedura pentru sinteze documentare. Cere tema și documentele. Livrează rezumatul, constatările susținute și întrebările deschise. Dacă o singură sursă susține o idee, indică această limită și păstrează citarea.",
    "Ce merită păstrat în competență pentru a o folosi pe teme diferite?", ["Concluzia primului brief.", "Numele primului client.", "Structura rezultatului și regulile de verificare."], 2,
    ["O concluzie trebuie derivată din sursele fiecărei teme.", "Numele clientului este o intrare specifică proiectului.", "Procedura rămâne aplicabilă atunci când tema și sursele se schimbă."]),
  lectie("Delegarea unui brief", 65,
    "Împarte o cercetare în întrebări care pot fi investigate independent. Cere fiecărui participant afirmații și dovezi, apoi atribuie cuiva sarcina de a verifica și combina rezultatele.",
    "Doi colaboratori recomandă aceeași metodă de arhivare. Amândoi citează același raport. Ai două interpretări, dar o singură sursă de dovezi.",
    "Pregătește două sarcini pentru un brief despre arhiva unui club. Precizează ce returnează fiecare colaborator și cum rezolvi un dezacord.",
    "Primul colaborator documentează costurile, al doilea compară metodele de căutare. Fiecare notează sursa, data și pasajul relevant. La sinteză verific pasajele, semnalez contradicțiile și păstrez întrebările deschise.",
    "Două rezumate se bazează pe același raport. Cum le prezinți?", ["Ca două confirmări independente.", "Ca două interpretări ale aceleiași surse.", "Aleg rezumatul mai lung."], 1,
    ["Confirmarea independentă cere dovezi cu proveniență separată.", "Urmărirea provenienței împiedică numărarea aceleiași dovezi de două ori.", "Lungimea nu spune dacă dovezile sunt independente."]),
  lectie("De la cerere la prototip", 73,
    "O primă pagină web pornește de la public, scop și conținut. Alege o acțiune principală și formulează o probă pe care un vizitator o poate efectua.",
    "Un atelier de ceramică are nevoie de o pagină cu programul de sâmbătă și o adresă de contact. Criteriul de acceptare poate fi verificat și pe ecranul unui telefon.",
    "Scrie o cerere pentru Claude care produce o pagină HTML de probă. Folosește numele „Atelierul de lut”, programul 10–14 și adresa atelier@example.org.",
    "Creează o pagină HTML în română pentru Atelierul de lut. Arată programul de sâmbătă 10–14 și un link de e-mail spre atelier@example.org. Pe un ecran de 360 px, utilizatorul trebuie să poată citi programul și selecta contactul fără derulare laterală.",
    "Care criteriu poate fi verificat direct în prototip?", ["Linkul de contact deschide un mesaj către adresa cerută.", "Pagina inspiră pe toată lumea.", "Codul pare modern."], 0,
    ["Poți activa linkul și compara adresa cu specificația.", "Preferințele publicului cer alte dovezi și o metodă de evaluare.", "Aspectul codului nu verifică funcția cerută."]),
  lectie("O modificare verificabilă", 84,
    "Când modifici cod existent, descrie comportamentul actual și schimbarea dorită. Testează noul comportament împreună cu funcțiile pe care utilizatorii le folosesc deja. Instrucțiunile recurente ale proiectului pot fi consemnate în CLAUDE.md.",
    "Pe pagina atelierului adaugi programul de duminică. După editare, programul de sâmbătă și linkul de contact trebuie să funcționeze în continuare.",
    "Cere-i lui Claude o modificare limitată la program. Scrie trei verificări pe care le vei face în pagina rezultată.",
    "Adaugă «Duminică 12–15» sub programul de sâmbătă. Verific în browser ambele intervale, destinația linkului de contact și încadrarea pe ecranul telefonului.",
    "Programul nou este corect, dar linkul de contact a dispărut. Cum evaluezi schimbarea?", ["O accept pentru că programul nou apare.", "Cer o altă culoare pentru program.", "Cer restabilirea linkului și repet verificările."], 2,
    ["Rezultatul a pierdut o funcție de care vizitatorii aveau nevoie.", "Culoarea nu rezolvă funcția dispărută.", "Ai depistat o regresie. Retestarea acoperă atât funcția veche, cât și schimbarea nouă."]),
  lectie("O ofertă care poate fi evaluată", 103,
    "Un serviciu asistat de IA pornește de la o problemă a clientului. Definește livrabilul, arată o mostră și stabilește cine îl acceptă. Situațiile comerciale din manual sunt exemple didactice.",
    "Un club citește săptămânal mai multe procese-verbale. Secretarul vrea să găsească rapid deciziile, responsabilii și termenele.",
    "Scrie oferta în două propoziții. Include o probă pe care o poate face secretarul înainte de a accepta livrarea.",
    "Din procesele-verbale primite livrez un tabel cu decizii, responsabili, termene și trimitere la sursă. Secretarul confruntă fiecare rând cu pasajul citat și vede explicit ce termene lipsesc.",
    "Ce dovadă ajută clientul să evalueze serviciul?", ["Numărul de cuvinte generate.", "Un tabel de probă verificabil în documentele inițiale.", "O promisiune generală de productivitate."], 1,
    ["Volumul textului nu măsoară dacă secretarul găsește deciziile corecte.", "Clientul poate verifica produsul pe propria problemă.", "O promisiune are nevoie de o măsurătoare și de criterii de calitate."]),
  lectie("Cât timp economisești?", 105,
    "Măsoară tot procesul la o calitate comparabilă. Adună redactarea, verificarea și corectarea. Diferența față de durata manuală este economia pe livrare. Configurarea inițială se recuperează în timp.",
    "În exemplul ipotetic din manual, procesul manual durează 60 de minute. Cu IA, redactarea durează 10 minute, verificarea 20 și corectarea 15. Economia este de 15 minute pe livrare.",
    "Dacă pregătirea inițială durează 10 ore, câte livrări similare recuperează acest timp? Scrie calculul și condiția în care comparația este valabilă.",
    "10 ore înseamnă 600 de minute. La 15 minute economisite pe livrare, 600 ÷ 15 = 40 de livrări. Calculul presupune aceeași calitate acceptată și timpi constanți.",
    "Dacă verificarea crește de la 20 la 30 de minute, cât economisești la o livrare?", ["5 minute", "15 minute", "50 de minute"], 0,
    ["Procesul asistat durează 10 + 30 + 15 = 55 de minute. Față de 60 de minute economisești 5.", "15 minute era economia înainte de prelungirea verificării.", "Diferența de redactare omite verificarea și corectarea."]),
  lectie("Fișa de proiectare a agentului", 125,
    "Un agent folosește un obiectiv, instrumente și o stare care îl ajută să urmărească ce a făcut. Descrie operațiile permise, datele pe care le păstrează și condiția de oprire. Configurează accesul efectiv în mediul de lucru.",
    "Un agent de sinteză citește notele unui club și scrie o schiță. Jurnalul consemnează documentele procesate. Publicarea către membri este o decizie separată, luată după verificare.",
    "Scrie fișa agentului în cinci rânduri: obiectiv, instrumente, stare, control uman, oprire.",
    "Obiectiv: schiță săptămânală cu surse. Instrumente: citire în Note, scriere în Schițe. Stare: perioada și fișierele procesate. Control: secretarul aprobă distribuirea. Oprire: raportul este pregătit sau lipsește o intrare necesară.",
    "Ce ajută agentul să reia lucrul după o întrerupere?", ["Un ton mai ferm în cerere.", "Repetarea nelimitată a tuturor pașilor.", "O stare salvată și verificarea rezultatului deja creat."], 2,
    ["Tonul nu păstrează istoricul operațiilor.", "Repetarea poate crea duplicate.", "Starea și verificarea rezultatului arată ce a fost deja executat."]),
  lectie("Teste pentru situații dificile", 127,
    "Pregătește cazurile de evaluare înainte de a judeca agentul. Include situații obișnuite, fișiere goale, duplicate și informații contradictorii. Pentru fiecare caz scrie ce rezultat este acceptabil.",
    "O notă spune că întâlnirea are loc marți, alta spune joi. Dacă niciuna nu are prioritate documentată, raportul trebuie să păstreze conflictul până la clarificare.",
    "Construiește o fișă de test cu trei cazuri: intrare obișnuită, duplicat, contradicție. Pentru fiecare notează rezultatul așteptat.",
    "Notă obișnuită: decizia este redată cu sursa. Duplicat identic: decizia apare o singură dată. Contradicție: sunt citate ambele versiuni și este cerută clarificarea responsabilului.",
    "Agentul alege joi fără să menționeze contradicția. Ce consemnezi?", ["Succes, pentru că a returnat o singură dată.", "Eșec la tratarea conflictului, cu cele două note ca dovezi.", "Succes, dacă textul pare natural."], 1,
    ["O singură dată poate ascunde o contradicție importantă.", "Rezultatul încalcă un criteriu observabil și poți reproduce eroarea.", "Fluența nu rezolvă conflictul dintre surse."]),
  lectie("Proveniența unei afirmații", 137,
    "Pentru a putea controla un răspuns, păstrează legătura dintre afirmație, fragmentul folosit și versiunea documentului. Când o regulă se schimbă, data întrebării decide ce versiune se aplică.",
    "Fișa din martie permite trei împrumuturi. Revizia din iunie permite cinci de la 1 iulie. La întrebarea despre luna mai, simpla alegere a fișierului cel mai recent dă o regulă greșită.",
    "Scrie răspunsuri pentru luna mai și luna august. Pentru fiecare notează regula, documentul și motivul alegerii versiunii.",
    "Mai: trei împrumuturi, conform fișei din martie, valabilă în mai. August: cinci, conform reviziei din iunie, intrată în vigoare la 1 iulie.",
    "Ce câmp clarifică alegerea regulii pentru luna mai?", ["Data intrării în vigoare a fiecărei versiuni.", "Lungimea fiecărui fișier.", "Ordinea alfabetică a titlurilor."], 0,
    ["Intervalul de valabilitate leagă regula de momentul întrebării.", "Lungimea nu stabilește aplicabilitatea.", "Titlul nu stabilește când s-a aplicat regula."]),
  lectie("Proiect final reproductibil", 146,
    "Compară două metode pe aceleași documente. Metoda A cere direct un rezumat. Metoda B cere mai întâi extragerea pasajelor justificative. Fixează condițiile, păstrează un set separat pentru evaluare și notează inclusiv eșecurile.",
    "Folosește textele despre împrumuturi din lecția precedentă pentru dezvoltare. Pentru o probă nouă, folosește aceste note fictive: „Aprilie: clubul se deschide la 9.” și „Revizia din august: de la 1 septembrie, deschiderea este la 10.”",
    "Cere ambelor metode programul din iulie și octombrie. Salvează cererile și răspunsurile. Compară exactitatea, sprijinul în surse și timpul total. Ce concluzie permite această probă?",
    "Răspunsul de referință este 9 în iulie și 10 în octombrie. Pentru fiecare metodă notez cele două răspunsuri, pasajele relevante, durata și erorile. Raportez diferența observată pe această probă și ce aș testa pe alte documente.",
    "Metoda B obține un rezultat mai bun pe o singură pereche de fișiere. Ce poți susține?", ["B este cea mai bună metodă pentru orice arhivă.", "Cazurile nereușite trebuie eliminate.", "B a avut un rezultat mai bun în condițiile acestei probe."], 2,
    ["Generalizarea cere documente suplimentare și o evaluare potrivită domeniului.", "Eliminarea eșecurilor schimbă imaginea performanței.", "Concluzia rămâne legată de setul de evaluare și de condițiile raportate."])
];

const manual = [{"title":"Coperta și pagina de titlu","page":1},{"title":"Prefață la ediția academică extinsă","page":2},{"title":"Cuprinsul ediției","page":5},{"title":"Introducere în utilizarea informată a lui Claude","page":8},{"title":"Fundamentele modelelor de limbaj și ale inteligenței delegate","page":9},{"title":"Cartea întâi Familiarizarea cu Claude și utilizarea critică","page":13},{"title":"Capitolul 1 Crearea contului","page":14},{"title":"Capitolul 2 Înțelegerea interfeței","page":15},{"title":"Capitolul 3 Prima conversație","page":16},{"title":"Capitolul 4 Atașarea fișierelor","page":18},{"title":"Capitolul 5 Artefacte create cu Claude","page":19},{"title":"Capitolul 6 Căutarea pe web","page":20},{"title":"Capitolul 7 Memoria și informațiile reținute de Claude","page":21},{"title":"Capitolul 8 Proiectele ca spațiu de lucru organizat","page":22},{"title":"Capitolul 9 Abonamente și prețuri","page":23},{"title":"Capitolul 10 Formularea instrucțiunilor și a întrebărilor","page":24},{"title":"Capitolul 11 Proiect final Crearea asistentului personal cu IA","page":26},{"title":"Capitol avansat despre epistemologie și ingineria contextului","page":27},{"title":"Cartea a doua Cowork și automatizarea muncii intelectuale","page":32},{"title":"Capitolul 1 Capacitățile și domeniul de utilizare Cowork","page":32},{"title":"Capitolul 2 Instalarea Claude Desktop","page":33},{"title":"Capitolul 3 Interfața Cowork","page":34},{"title":"Capitolul 4 Alegerea unui dosar de lucru","page":34},{"title":"Capitolul 5 Lucrul cu fișiere locale","page":35},{"title":"Capitolul 6 Sarcini în mai multe etape","page":37},{"title":"Capitolul 7 Crearea documentelor profesionale","page":38},{"title":"Capitolul 8 Căutarea pe web din Cowork","page":40},{"title":"Capitolul 9 Utilizarea calculatorului","page":40},{"title":"Capitolul 10 Sarcini programate","page":42},{"title":"Capitolul 11 Instrucțiuni globale și la nivel de dosar","page":44},{"title":"Capitolul 12 Conectori MCP","page":45},{"title":"Capitolul 13 Proiect final Automatizarea unei sarcini săptămânale","page":47},{"title":"Capitol avansat despre automatizare ca proces controlat","page":48},{"title":"Cartea a treia Competențe reutilizabile extensii și delegare","page":53},{"title":"Capitolul 1 Ce sunt competențele reutilizabile","page":54},{"title":"Capitolul 2 Competențe preinstalate","page":55},{"title":"Capitolul 3 Instalarea unei competențe","page":56},{"title":"Capitolul 4 Crearea de la zero a unei competențe personalizate","page":57},{"title":"Capitolul 5 Ce sunt extensiile","page":58},{"title":"Capitolul 6 Extensii în acțiune Exemple practice","page":60},{"title":"Capitolul 7 Comenzi cu bară oblică","page":61},{"title":"Capitolul 8 Conectori și MCP la nivel avansat","page":62},{"title":"Capitolul 9 Subagenți și delegarea sarcinilor complexe","page":64},{"title":"Capitolul 10 Proiect final Prima competență personalizată","page":65},{"title":"Capitol avansat despre modularitate și guvernanța extensiilor","page":67},{"title":"Cartea a patra Dezvoltarea software asistată de IA","page":72},{"title":"Capitolul 1 Construirea în Cowork fără terminal","page":73},{"title":"Capitolul 2 Prima pagină web","page":73},{"title":"Capitolul 3 Arta iterației","page":74},{"title":"Capitolul 4 Proiect Crearea site-ului afacerii","page":76},{"title":"Capitolul 5 Când se folosește Claude Code","page":78},{"title":"Capitolul 6 Instalarea Claude Code","page":79},{"title":"Capitolul 7 Interfața terminalului","page":80},{"title":"Capitolul 8 Crearea unei aplicații web","page":81},{"title":"Capitolul 9 Automatizări și scripturi","page":83},{"title":"Capitolul 10 Lucrul cu un cod existent","page":84},{"title":"Capitolul 11 Memoria proiectului în CLAUDE.md","page":85},{"title":"Capitolul 12 Subagenți și echipe de agenți","page":86},{"title":"Capitol avansat despre ingineria software cu sisteme generative","page":88},{"title":"Cartea a cincea Servicii productivitate și valoare economică","page":93},{"title":"Capitolul 1 Domenii de oportunitate","page":93},{"title":"Capitolul 2 Activitatea independentă cu Claude","page":95},{"title":"Capitolul 3 Afaceri bazate pe crearea de conținut","page":97},{"title":"Capitolul 4 Produse digitale","page":98},{"title":"Capitolul 5 Automatizarea ca serviciu","page":99},{"title":"Capitolul 6 Consultanță în domeniul IA","page":100},{"title":"Capitolul 7 Integrarea serviciilor într-o afacere bazată pe IA","page":102},{"title":"Capitolul 8 Proiect final Lansarea primului serviciu asistat de IA","page":103},{"title":"Capitol avansat despre productivitate și valoare economică","page":105},{"title":"Cartea a șasea Proiectarea și evaluarea agenților","page":110},{"title":"Capitolul 1 Anatomia unui agent","page":111},{"title":"Capitolul 2 Bucla de raționament","page":112},{"title":"Capitolul 3 Instrumente pentru acțiunea agentului","page":114},{"title":"Capitolul 4 Arhitecturi ale memoriei","page":116},{"title":"Capitolul 5 Obiective și limite de siguranță","page":117},{"title":"Capitolul 6 Siguranță fiabilitate și testare","page":119},{"title":"Capitolul 7 Evaluarea agentului","page":121},{"title":"Capitolul 8 Sisteme cu mai mulți agenți","page":122},{"title":"Capitolul 9 De la prototip la producție","page":124},{"title":"Capitolul 10 Proiect final Proiectarea și rularea primului agent","page":125},{"title":"Capitol avansat despre evaluarea agenților și funcționarea fiabilă","page":127},{"title":"Studii avansate de filosofie și inginerie a IA","page":133},{"title":"Studiul 1 Sens înțelegere și încredere justificată","page":133},{"title":"Studiul 2 Obiectivele învățării și limitele alinierii","page":135},{"title":"Studiul 3 Regăsirea proveniența și întreținerea cunoștințelor","page":137},{"title":"Studiul 4 Agenții fiabili ca sisteme software cu stare","page":139},{"title":"Studiul 5 Evaluare incertitudine și raționament experimental","page":141},{"title":"Studiul 6 Responsabilitate expertiză și putere instituțională","page":144},{"title":"Studiul 7 Un proiect academic final reproductibil","page":146},{"title":"Anexa A Accesul la API și estimarea costurilor","page":148},{"title":"Anexa B O bibliotecă inițială de instrucțiuni","page":150},{"title":"Anexa C Ghid de depanare pentru începători","page":152},{"title":"Anexa D Glosar de termeni","page":153},{"title":"Anexa E Ecosistemul Claude în octombrie 2026","page":155},{"title":"Anexa F Fișă de evaluare reproductibilă","page":156},{"title":"Anexa G Bibliotecă avansată de instrucțiuni și specificații","page":157},{"title":"Anexa H Glosar tehnic extins","page":158},{"title":"Eseu final despre judecata umană după automatizare","page":159},{"title":"Bibliografie și lecturi suplimentare","page":161},{"title":"Despre autor","page":164},{"title":"Coperta a patra","page":166}];
let bookRequest;

function loadBook() {
  if (!bookRequest) {
    bookRequest = fetch('continut-manual.json?v=1').then(async response => {
      if (!response.ok) throw new Error('manual');
      const blocks = await response.json();
      if (blocks.length !== manual.length) throw new Error('cuprins');
      manual.forEach((chapter, i) => { chapter.blocks = blocks[i]; });
    }).catch(error => { bookRequest = null; throw error; });
  }
  return bookRequest;
}

function readWhenReady(container, render) {
  if (manual[0].blocks) { render(); return; }
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.textContent = 'Se încarcă manualul…';
  container.replaceChildren(status);
  loadBook().then(() => {
    if (status.isConnected) { status.remove(); render(); }
  }).catch(() => {
    if (!status.isConnected) return;
    status.textContent = 'Manualul nu s-a putut încărca. ';
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn';
    retry.textContent = 'Încearcă din nou';
    retry.onclick = () => readWhenReady(container, render);
    status.append(retry);
  });
}

function bookBlocks(container, chapter, blocks) {
  const frag = document.createDocumentFragment();
  for (const [kind, value] of blocks) {
    if (kind === "image") {
      const image = document.createElement("img");
      image.src = value;
      image.alt = chapter.title.startsWith("Coperta") ? chapter.title : "Ilustrație din „" + chapter.title + "”";
      image.loading = "lazy";
      frag.append(image);
    } else {
      const node = document.createElement(kind === "p" ? "p" : "h3");
      node.textContent = value;
      frag.append(node);
    }
  }
  container.append(frag);
}
function bookTitle(index) {
  const c = manual[index];
  return c.title + (index === 0 || index === manual.length - 1 ? "" : " · p. " + c.page);
}
function bookRoute(index) { return "#manual-" + (index + 1); }
function normalizeWords(s) {
  return s.toLocaleLowerCase("ro").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
const workshops = [
  ["Constructorul de instrucțiuni", "Pregătește o instrucțiune pentru Claude care precizează sarcina, sursa și criteriul de verificare."],
  ["Dosarul săptămânii", "Alege intrările potrivite pentru raportul clubului din 12–18 octombrie."],
  ["Fișa unei competențe", "Definește două direcții de cercetare și modul în care vei combina dovezile."],
  ["Prototipul atelierului", "Construiește o pagină de prezentare și verifică ce va vedea un vizitator pe telefon."],
  ["Calculatorul de productivitate", "Modifică timpii procesului și află după câte livrări recuperezi pregătirea inițială."],
  ["Simulatorul unui agent", "Condu o rulare de probă. Decide cum tratezi intrările, reluarea și aprobarea raportului."],
  ["Laboratorul de evaluare", "Evaluează două răspunsuri pe baza acelorași surse și formulează o concluzie reproductibilă."]
];
