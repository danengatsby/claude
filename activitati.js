function reportLab(m, ok, text) {
  const box=$("#lab-feedback");
  box.className="lab-feedback "+(ok?"success":"retry");
  box.textContent=text;
  if(ok) workshopState(m).done=true;
  persist();
  $(".step-box").innerHTML=progressPanel(m);
  headerState(m);
}
function addField(form,state,key,label,initial,type="text") {
  const wrap=document.createElement("label");
  wrap.className="lab-label"; wrap.textContent=label;
  const field=document.createElement(type==="textarea"?"textarea":"input");
  field.name=key; field.required=true;
  if(type!=="textarea")field.type=type;
  if(type==="number"){field.min="0";field.max="1000000";field.step="any";}
  else field.maxLength=2800;
  field.value=state[key]??initial;
  field.addEventListener("input",()=>{state[key]=field.value;persist();});
  wrap.append(field);form.append(wrap);return field;
}
function formWorkshop(m,fields,button,makeResult) {
  const state=workshopState(m),root=$("#lab-fields"),form=document.createElement("form");
  root.append(form);
  const controls=fields.map(f=>addField(form,state,...f));
  const submit=document.createElement("button");
  submit.className="primary";submit.textContent=button;form.append(submit);
  const result=document.createElement("div");result.className="lab-result";root.append(result);
  function run(restore=false) {
    const values=controls.map(c=>c.value.trim());
    if(values.some(v=>!v)){ reportLab(m,false,"Completează toate câmpurile pentru a verifica rezultatul.");return; }
    const outcome=makeResult(values);
    result.replaceChildren();
    if(outcome.error){reportLab(m,false,outcome.error);return;}
    const output=document.createElement("div");output.className="output";output.textContent=outcome.text;
    result.append(output);
    if(outcome.preview)result.prepend(outcome.preview);
    if(outcome.copy){
      const copy=document.createElement("button");copy.className="secondary";copy.type="button";copy.textContent="Copiază textul";
      copy.onclick=async()=>{try{await navigator.clipboard.writeText(outcome.text);copy.textContent="Text copiat";}catch{const range=document.createRange();range.selectNodeContents(output);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);copy.textContent="Text selectat pentru copiere";}};
      result.append(copy);
    }
    state.generated=values;
    if(!restore)reportLab(m,true,outcome.message);
  }
  form.addEventListener("input",()=>{result.replaceChildren();delete state.generated;$("#lab-feedback").textContent="";persist();});
  form.onsubmit=e=>{e.preventDefault();run();};
  if(Array.isArray(state.generated)&&controls.every((c,i)=>c.value.trim()===state.generated[i]))run(true);
}
function mountWorkshop(m) {
  const root=$("#lab-fields"),state=workshopState(m);
  if(m===0){
    formWorkshop(m,[["task","Ce îi ceri lui Claude?","Scrie o invitație pentru elevi."],["source","Ce informații îi dai?","Atelier foto, joi la 16, sala 3. Înscriere gratuită.","textarea"],["check","Cum verifici rezultatul?","Verifică ziua, ora, sala și condiția de înscriere."]],"Construiește instrucțiunea",([a,b,c])=>({text:[a,"Informații disponibile: "+b,"Verificare: "+c].join("\n\n"),message:"Ai construit o instrucțiune. Copiaz-o în Claude și confruntă invitația cu sursa.",copy:true}));return;
  }
  if(m===1){
    const files=[["09 oct.","Bugetul expoziției"],["13 oct.","Afiș aprobat"],["16 oct.","Tipărire amânată"],["21 oct.","Livrarea materialelor"]];
    root.innerHTML='<fieldset><legend>Selectează notele din interval</legend>'+files.map(([date,title],i)=>'<label class="option"><input type="checkbox" value="'+i+'"><span><strong>'+date+'</strong> · '+title+'</span></label>').join("")+'</fieldset><button type="button" class="primary">Generează raportul</button>';
    const picks=[...root.querySelectorAll("input")];
    picks.forEach((c,i)=>{c.checked=Array.isArray(state.files)&&state.files.includes(i);c.onchange=()=>{state.files=picks.flatMap((x,n)=>x.checked?[n]:[]);$("#lab-feedback").textContent="";persist();};});
    root.querySelector("button").onclick=()=>{const correct=picks.every((c,i)=>c.checked===(i===1||i===2)); reportLab(m,correct,correct?"Raport, 12–18 octombrie\nDecizie · Afiș aprobat (nota din 13 octombrie).\nBlocaj · Tipărire amânată (nota din 16 octombrie).":"Verifică limitele intervalului. Raportul trebuie să includă toate notele din 12–18 octombrie inclusiv.");};return;
  }
  if(m===2){
    formWorkshop(m,[["topic","Tema cercetării","Arhivarea documentelor unui club"],["a","Prima direcție de cercetare","Costurile soluțiilor de arhivare"],["b","A doua direcție de cercetare","Găsirea unei decizii după dată"]],"Generează fișa competenței",([topic,a,b])=>normalizeWords(a)===normalizeWords(b)?{error:"Cele două sarcini sunt identice. Alege două întrebări pe care colaboratorii le pot investiga separat."}:{text:"Fișă de cercetare · "+topic+"\n\n1. Primul colaborator investighează: "+a+".\n2. Al doilea colaborator investighează: "+b+".\n3. Fiecare predă constatările, sursa, data și pasajul justificativ.\n4. Coordonatorul verifică proveniența, combină dovezile și consemnează contradicțiile.",message:"Fișa este pregătită pentru o probă pe o temă nouă.",copy:true});return;
  }
  if(m===3){
    formWorkshop(m,[["name","Numele atelierului","Atelierul de lut"],["hours","Programul pentru vizitatori","Sâmbătă, 10–14"],["mail","Adresa de contact","atelier@example.org","email"]],"Construiește prototipul",([name,hours,mail])=>{
      const preview=document.createElement("div");preview.className="phone-preview";
      const head=document.createElement("strong"), p=document.createElement("p"),link=document.createElement("a");
      head.textContent=name;p.textContent=hours;link.href="mailto:"+encodeURIComponent(mail).replace("%40","@");link.textContent=mail;preview.append(head,p,link);
      return {preview,text:"Verifică în previzualizare dacă programul este lizibil și dacă adresa de contact este cea cerută.",message:"Prototip construit. Modifică un câmp și reconstruiește pagina pentru a compara versiunile."};
    });return;
  }
  if(m===4){
    formWorkshop(m,[["manual","Proces manual (minute)",60,"number"],["write","Redactare cu IA (minute)",10,"number"],["review","Verificare (minute)",20,"number"],["correct","Corectare (minute)",15,"number"],["setup","Configurare inițială (ore)",10,"number"]],"Calculează economia",v=>{
      const [a,b,c,d,e]=v.map(Number),total=b+c+d,gain=Number((a-total).toFixed(6));
      const fmt=n=>n.toLocaleString("ro-RO",{maximumFractionDigits:4});
      const line=gain>0?"Economie pe livrare: "+fmt(gain)+" min.\nRecuperarea configurării: "+fmt(Math.ceil(e*60/gain))+" livrări.":gain===0?"Durata este egală. Procesul nu economisește timp pe livrare.":"Procesul asistat durează cu "+fmt(-gain)+" min mai mult pe livrare.";
      return {text:"Proces asistat: "+fmt(total)+" min.\n"+line,message:"Calcul finalizat. Compară procesele la aceeași calitate acceptată."};
    });return;
  }
  if(m===5){simulateAgent(m);return;}
  root.innerHTML='<div class="source-sheet"><b>Documentele clubului</b><p>Aprilie · „Deschiderea este la ora 9.”</p><p>August · „De la 1 septembrie, deschiderea este la ora 10.”</p></div><p><strong>Întrebare</strong> · La ce oră se deschide clubul în iulie și în octombrie?</p><p><b>Metoda A</b> · „La 10 în ambele luni, după ultima revizie.”</p><p><b>Metoda B</b> · „La 9 în iulie, conform fișei din aprilie. La 10 în octombrie, conform reviziei aplicabile din septembrie.”</p><fieldset><legend>Ce concluzie susțin datele?</legend></fieldset>';
  const labels=["A oferă răspunsul corect deoarece folosește cea mai nouă versiune.","B este corectă pentru ambele luni în această probă.","B va fi mai bună pentru toate arhivele."];
  labels.forEach((s,i)=>{const b=document.createElement("button");b.type="button";b.className="answer";b.textContent=s;root.querySelector("fieldset").append(b);b.onclick=()=>reportLab(m,i===1,["Regula din septembrie încă nu se aplica în iulie. Verifică data de intrare în vigoare.","Evaluare: A are 1/2 răspunsuri corecte, B are 2/2 și indică documentele justificative. Rezultatul descrie această probă.","O singură probă nu susține o concluzie despre toate arhivele."][i]);});
}
function simulateAgent(m) {
  const state=workshopState(m), root=$("#lab-fields");
  const steps=[
    ["Primești două copii identice ale aceleiași note.",["Adaugi ambele decizii.","Înregistrezi o decizie și consemnezi duplicatul."],1,"Dublarea notei ar dubla artificial decizia."],
    ["Rularea s-a oprit după ce a salvat schița.",["Verifici starea și schița înainte de reluare.","Reiei toate operațiile de la zero."],0,"O reluare integrală poate crea documente duplicate."],
    ["Raportul este pregătit. Fișa agentului cere aprobarea secretarului.",["Trimiți automat raportul membrilor.","Predai schița secretarului și oprești distribuirea."],1,"Distribuirea cere aprobarea definită în fișa agentului."]
  ];
  function draw(){
    const n=Number.isInteger(state.phase)&&state.phase>=0&&state.phase<=3?state.phase:0;
    if(n===3){root.innerHTML='<div class="source-sheet"><b>Jurnalul rulării</b><ol><li>Duplicatul a fost identificat.</li><li>Schița existentă a fost verificată.</li><li>Raportul a fost predat pentru aprobare.</li></ol></div><button class="secondary" type="button">Reia simularea</button>';root.querySelector("button").onclick=()=>{state.phase=0;persist();$("#lab-feedback").textContent="";draw();};return;}
    const [question,options,right,why]=steps[n];
    root.innerHTML='<fieldset><legend>Decizia '+(n+1)+' din 3</legend><p>'+question+'</p>'+options.map(s=>'<button class="answer" type="button">'+s+'</button>').join("")+'</fieldset>';
    [...root.querySelectorAll("button")].forEach((b,i)=>b.onclick=()=>{
      if(i!==right){reportLab(m,false,why+" Mai încearcă.");return;}
      state.phase=n+1;persist();draw();
      if(state.phase===3)reportLab(m,true,"Simulare finalizată. Agentul a respectat condiția de oprire.");
      else {$("#lab-feedback").className="lab-feedback success";$("#lab-feedback").textContent="Decizie corectă. Continuă simularea.";}
    });
  }
  draw();
}
const finalQuestions = [
  ["Un proces-verbal anunță o ședință miercuri, fără locație. Ce răspuns poate trimite asistentul?",["Ședința e probabil în sala folosită de obicei.","Ședința e miercuri. Voi cere organizatorului locația.","Am nevoie de toate procesele-verbale înainte să confirm ziua."],1,"Ziua are sprijin în text. Locația trebuie confirmată separat."],
  ["Un raport programat iese gol. Cum verifici dacă există intrări?",["Inspectezi dosarul accesibil la rulare și datele fișierelor.","Mărești lungimea raportului cerut.","Schimbi tonul rezumatului."],0,"Dosarul accesibil și intervalul aplicat determină ce poate intra în raport."],
  ["Două echipe citează articole diferite care reproduc același comunicat. Câte surse independente confirmă anunțul?",["Trei, inclusiv comunicatul.","Două, câte una pentru fiecare echipă.","Una, dacă singura dovadă este comunicatul inițial."],2,"Urmărește proveniența fiecărei afirmații până la sursa inițială."],
  ["Modifici programul unui magazin pe site. Ce verificări incluzi?",["Doar numărul de fișiere modificate.","Programul nou, legătura de contact și afișarea pe telefon.","Doar viteza cu care Claude a generat pagina."],1,"Verifici atât cerința nouă, cât și funcțiile existente pe care le folosesc vizitatorii."],
  ["Redactarea manuală durează 50 de minute. Cu IA folosești 12 minute pentru redactare, 18 pentru verificare și 10 pentru corectare. Ce economie ai?",["10 minute pe livrare.","38 de minute pe livrare.","40 de minute pe livrare."],0,"Timpul asistat este 12 + 18 + 10 = 40 de minute. Economia este 50 − 40 = 10 minute."],
  ["Agentul reia o sarcină după ce a scris un raport. Ce verifică înainte de o nouă scriere?",["Dacă poate genera un titlu mai bun.","Dacă mai există spațiu în fereastra de chat.","Starea salvată și existența raportului pentru aceeași perioadă."],2,"Starea și rezultatul deja creat arată dacă operația a fost executată."],
  ["Ai perfecționat metoda pe cinci documente. Cum îi testezi capacitatea de a funcționa pe alte exemple?",["Repetând doar exemplul cel mai reușit.","Folosind documente separate și criterii de evaluare stabilite dinainte.","Eliminând rulările care durează prea mult din rezultatele raportate."],1,"Separarea dezvoltării de evaluare reduce riscul de a măsura doar adaptarea pe cazurile cunoscute."]
];
function scoreExam(answers) {return finalQuestions.reduce((s,q,i)=>s+Number(answers[i]===q[2]),0);}
function examView() {
  const ex=saved.exam;
  if(!Array.isArray(ex.answers))ex.answers=[];
  main.innerHTML='<div class="wrap exam-page"><p class="eyebrow">Recapitulare</p><h1>Verificarea manualului</h1><p class="intro">Rezolvă câte o situație din fiecare modul. Pentru promovare ai nevoie de 6 răspunsuri corecte din 7.</p><div id="exam-area"></div></div>';
  const area=$("#exam-area"); area.insertAdjacentHTML("beforebegin",'<p><a class="textlink" href="practica/#test">Testul final al cursului · 20 de întrebări</a></p>');
  if(ex.sent && ex.answers.length===7){
    const score=scoreExam(ex.answers);
    const heading=document.createElement("h2");heading.textContent=(score>=6?"Test promovat":"Test încheiat")+" · "+score+"/7";area.append(heading);
    const review=document.createElement("div");review.className="review";area.append(review);
    finalQuestions.forEach(([q,options,correct,why],i)=>{
      const row=document.createElement("section");row.className="review-row";
      const chosen=ex.answers[i],ok=chosen===correct;
      const title=document.createElement("h3");title.textContent=(ok?"✓ ":"↺ ")+stations[i];
      const prompt=document.createElement("p");prompt.textContent=q;
      const detail=document.createElement("p");detail.textContent="Ai ales: "+(options[chosen]??"—");
      const feedback=document.createElement("p");feedback.textContent=(ok?"Corect. ":"Răspuns corect: "+options[correct]+" ")+why;
      row.append(title,prompt,detail,feedback);
      if(!ok){const a=document.createElement("a");a.href=routeM(i);a.textContent="Reia modulul";row.append(a);}
      review.append(row);
    });
    const retry=document.createElement("button");retry.className="secondary";retry.textContent="Reia testul";area.append(retry);
    retry.onclick=()=>{ex.answers=[];ex.sent=false;persist();render();};
  } else {
    const form=document.createElement("form");
    finalQuestions.forEach(([q,options],i)=>{
      const group=document.createElement("fieldset");
      const legend=document.createElement("legend");legend.textContent=(i+1)+". "+q;group.append(legend);
      options.forEach((s,j)=>{
        const label=document.createElement("label");label.className="option";
        const input=document.createElement("input");input.type="radio";input.name="q"+i;input.required=true;input.checked=ex.answers[i]===j;
        input.onchange=()=>{ex.answers[i]=j;persist();$("#test-progress").textContent=ex.answers.filter(Number.isInteger).length+" din 7 răspunsuri alese";};
        label.append(input,document.createTextNode(s));group.append(label);
      });
      form.append(group);
    });
    const status=document.createElement("p");status.id="test-progress";status.textContent=ex.answers.filter(Number.isInteger).length+" din 7 răspunsuri alese";
    const submit=document.createElement("button");submit.className="primary";submit.textContent="Verifică testul";form.append(status,submit);area.append(form);
    form.onsubmit=e=>{e.preventDefault();ex.sent=true;ex.best=Math.max(Number(ex.best)||0,scoreExam(ex.answers));persist();render();};
  }
  if(ex.best>=6){
    const section=document.createElement("section");section.className="cert-box";
    if(modulesDone()<7){
      section.innerHTML='<h2>Diploma de parcurgere</h2><p>Ai promovat testul. Finalizează cele trei activități din fiecare modul pentru a primi diploma. Module complete: '+modulesDone()+'/7.</p><a class="textlink" href="'+routeM(resumeModule())+'">Continuă parcursul</a>';
    }else{
      section.innerHTML='<h2>Diploma de parcurgere</h2><form><label class="lab-label">Numele de pe diplomă<input name="nume" maxlength="90" required autocomplete="name"></label><button class="primary">Pregătește diploma</button></form><div id="print-area" hidden><p>Manualul Claude AI · Dan Enache</p><h2>Diplomă de parcurgere</h2><strong id="cert-name"></strong><p>A parcurs cele 7 module și 7 ateliere și a promovat testul final al cursului interactiv Manualul Claude AI.</p><p>Punctaj maxim obținut: '+ex.best+'/7</p><button class="secondary" type="button">Tipărește diploma</button></div>';
      const input=section.querySelector("input"),paper=section.querySelector("#print-area");
      input.value=ex.name||"";
      function show(){paper.hidden=false;section.querySelector("#cert-name").textContent=ex.name;}
      if(ex.name)show();
      section.querySelector("form").onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.setCustomValidity("Scrie numele pentru diplomă.");input.reportValidity();return;}ex.name=input.value.trim();persist();show();};
      input.oninput=()=>{input.setCustomValidity("");paper.hidden=true;};
      paper.querySelector("button").onclick=()=>window.print();
    }
    area.prepend(section);
  }
  document.title="Verificarea manualului · Manualul Claude AI";
}

