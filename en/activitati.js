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
    if(values.some(v=>!v)){ reportLab(m,false,"Fill out all the fields to check the outcome.");return; }
    const outcome=makeResult(values);
    result.replaceChildren();
    if(outcome.error){reportLab(m,false,outcome.error);return;}
    const output=document.createElement("div");output.className="output";output.textContent=outcome.text;
    result.append(output);
    if(outcome.preview)result.prepend(outcome.preview);
    if(outcome.copy){
      const copy=document.createElement("button");copy.className="secondary";copy.type="button";copy.textContent="Copy Text";
      copy.onclick=async()=>{try{await navigator.clipboard.writeText(outcome.text);copy.textContent="Copy";}catch{const range=document.createRange();range.selectNodeContents(output);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);copy.textContent="Selected text for copying";}};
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
    formWorkshop(m,[["task","What do you ask Claude to do?","Write an invitation for the students."],["source","What information are you giving him?","Photography workshop, Thursday at 16:00, room 3. Free registration.","textarea"],["check","How do you check the results?","Check the day, time, room and registration details."]],"Build instruction",([a,b,c])=>({text:[a,"Available information: "+b,"Check: "+c].join("\n\n"),message:"You built an instruction. Copy it in Claude and check the invitation against the source.",copy:true}));return;
  }
  if(m===1){
    const files=[["09 oct.","Exposition budget"],["13 oct.","Approved poster"],["16 oct.","Delayed printing"],["21 oct.","Delivery of materials"]];
    root.innerHTML="<fieldset><legend>Select the notes from the range</legend>"+files.map(([date,title],i)=>'<label class="option"><input type="checkbox" value="'+i+'"><span><strong>'+date+'</strong> · '+title+'</span></label>').join("")+"</fieldset><button type=\"button\" class=\"primary\">Generate Report</button>";
    const picks=[...root.querySelectorAll("input")];
    picks.forEach((c,i)=>{c.checked=Array.isArray(state.files)&&state.files.includes(i);c.onchange=()=>{state.files=picks.flatMap((x,n)=>x.checked?[n]:[]);$("#lab-feedback").textContent="";persist();};});
    root.querySelector("button").onclick=()=>{const correct=picks.every((c,i)=>c.checked===(i===1||i===2)); reportLab(m,correct,correct?"Report, October 12–18\nDecision · Approved poster (note of 13 October).\nStationary print block (October 16, note).":"Check the range limits. The report shall include all the notes of October 12 to 18 inclusive.");};return;
  }
  if(m===2){
    formWorkshop(m,[["topic","Research theme","Archiving a club's documents"],["a","First direction of research","Costs of archiving solutions"],["b","Second direction of research","Finding a decision after the date"]],"Generate a reusable skill sheet",([topic,a,b])=>normalizeWords(a)===normalizeWords(b)?{error:"The two tasks are identical. Choose two questions that collaborators can investigate separately."}:{text:"Research sheet · "+topic+"\n\n1. The first collaborator investigates: "+a+".\n2. The second collaborator investigates: "+b+".\n3. Each person records their findings, source, date and justification.\n4. The coordinator shall verify the provenance, combine the evidence and record the contradictions.",message:"The template is ready to use with a new topic.",copy:true});return;
  }
  if(m===3){
    formWorkshop(m,[["name","Workshop name","The clay workshop"],["hours","Visitors' Programme","Saturday, 10- 14"],["mail","Contact address","atelier@example.org","email"]],"Build prototype",([name,hours,mail])=>{
      const preview=document.createElement("div");preview.className="phone-preview";
      const head=document.createElement("strong"), p=document.createElement("p"),link=document.createElement("a");
      head.textContent=name;p.textContent=hours;link.href="mailto:"+encodeURIComponent(mail).replace("%40","@");link.textContent=mail;preview.append(head,p,link);
      return {preview,text:"Check in preview that the program is readable and that the contact address is the one required.",message:"Prototype built. Change a field and reconstruct the page to compare the versions."};
    });return;
  }
  if(m===4){
    formWorkshop(m,[["manual","Manual process (minutes)",60,"number"],["write","Editing with AI (minutes)",10,"number"],["review","Verification (minutes)",20,"number"],["correct","Correction (minutes)",15,"number"],["setup","Initial Configuration (hours)",10,"number"]],"Calculate economy",v=>{
      const [a,b,c,d,e]=v.map(Number),total=b+c+d,gain=Number((a-total).toFixed(6));
      const fmt=n=>n.toLocaleString("ro-RO",{maximumFractionDigits:4});
      const line=gain>0?"Time saved per delivery: "+fmt(gain)+" min.\nSetup breaks even after "+fmt(Math.ceil(e*60/gain))+" Deliveries.":gain===0?"The duration is equal. The process doesn't save time on delivery.":"The assisted process lasts for "+fmt(-gain)+" More min on delivery.";
      return {text:"Process assisted: "+fmt(total)+" min.\n"+line,message:"Calculation complete. Compare both processes at the same quality level."};
    });return;
  }
  if(m===5){simulateAgent(m);return;}
  root.innerHTML="<div class=\"source-sheet\"><b>Club documents</b><p>April · · The opening is at 9 a.m.</p><p>August · ● From September 1st, the opening is at 10 o'clock.</p></div><p><strong>Question</strong> · What time does the club open in July and October?</p><p><b>Method A</b> · At 10 in both months, after the last revision.</p><p><b>Method B</b> · On 9 in July, according to the April sheet. On 10 October, according to the September review.</p><fieldset><legend>What conclusion do the data support?</legend></fieldset>";
  const labels=["To provide the correct answer because it uses the latest version.","B is correct for both months in this challenge.","B will be better for all the archives."];
  labels.forEach((s,i)=>{const b=document.createElement("button");b.type="button";b.className="answer";b.textContent=s;root.querySelector("fieldset").append(b);b.onclick=()=>reportLab(m,i===1,["September rule still doesn't apply in July. Check the date of entry into force.","Assessment: A has 1 / 2 correct responses, B has 2 / 2 and indicates supporting documents. The result describes this evidence.","One single piece of evidence does not support a conclusion about all the archives."][i]);});
}
function simulateAgent(m) {
  const state=workshopState(m), root=$("#lab-fields");
  const steps=[
    ["You get two identical copies of the same note.",["You add both decisions.","You record a decision and you record the duplicate."],1,"Double the note would artificially double the decision."],
    ["Running stopped after he saved the sketch.",["Check status and sketch before restart.","You're restarting all the operations from scratch."],0,"A full resume can create duplicate documents."],
    ["The report is ready. The agent's file requires the secretary's approval.",["Send the members' report automatically.","You hand over the draft to the secretary and stop the distribution."],1,"Distribution requires the approval defined in the agent's record."]
  ];
  function draw(){
    const n=Number.isInteger(state.phase)&&state.phase>=0&&state.phase<=3?state.phase:0;
    if(n===3){root.innerHTML="<div class=\"source-sheet\"><b>Rolling log</b><ol><li>The duplicate has been identified.</li><li>The existing sketch has been verified.</li><li>The report was handed over for approval.</li></ol></div><button class=\"secondary\" type=\"button\">Resume simulation</button>";root.querySelector("button").onclick=()=>{state.phase=0;persist();$("#lab-feedback").textContent="";draw();};return;}
    const [question,options,right,why]=steps[n];
    root.innerHTML="<fieldset><legend>Decision "+(n+1)+" of 3</legend><p>"+question+'</p>'+options.map(s=>'<button class="answer" type="button">'+s+'</button>').join("")+'</fieldset>';
    [...root.querySelectorAll("button")].forEach((b,i)=>b.onclick=()=>{
      if(i!==right){reportLab(m,false,why+" Try again.");return;}
      state.phase=n+1;persist();draw();
      if(state.phase===3)reportLab(m,true,"Simulation completed. The agent has complied with the condition of stopping.");
      else {$("#lab-feedback").className="lab-feedback success";$("#lab-feedback").textContent="Fair decision. Continue the simulation.";}
    });
  }
  draw();
}
const finalQuestions = [
  ["A minutes report announces a meeting on Wednesday without a location. What answer can the assistant send?",["The meeting is probably in the room that's usually used.","The meeting's Wednesday. I'll ask the organizer for the location.","I need all the minutes before I can confirm the day."],1,"The day has support in the text. The location shall be confirmed separately."],
  ["A scheduled report comes out empty. How do you check for entrances?",["You inspect the file accessible at running time and file data.","You're increasing the length of the report you requested.","You're changing the tone of the summary."],0,"The accessible folder and the interval applied shall determine what may be in the report."],
  ["Two teams quote different articles that reproduce the same communiqué. How many independent sources confirm the announcement?",["Three, including communication.","Two, one for each team.","One, if the only proof is the initial communiqué."],2,"Follow the provenance of each statement to the original source."],
  ["You're modifying a store's software on the site. What are you checking?",["Just the number of files modified.","New program, contact link and display on your phone.","Just the speed Claude generated the page."],1,"You are checking both the new requirement and the existing functions that visitors use."],
  ["Manual editing takes 50 minutes. With AI you use 12 minutes for editing, 18 for checking and 10 for correcting. What's your economy?",["Ten minutes on delivery.","38 minutes on delivery.","40 minutes on delivery."],0,"The time assisted is 12 + 18 + 10 = 40 minutes. The economy is 50 − 40 = 10 minutes."],
  ["The agent resumes a task after writing a report. What does he check before he writes again?",["If it can generate a better title.","If there's still space in the chat window.","The saved status and the existence of the report for the same period."],2,"The state and the result already created show whether the operation was performed."],
  ["You perfected the method on five documents. How do you test its ability to function on other examples?",["Just repeating the most successful example.","Using separate documents and pre - established assessment criteria.","Removing the runs that last too long from the reported results."],1,"Separation of evaluation development reduces the risk of measuring only adaptation on known cases."]
];
function scoreExam(answers) {return finalQuestions.reduce((s,q,i)=>s+Number(answers[i]===q[2]),0);}
function examView() {
  const ex=saved.exam;
  if(!Array.isArray(ex.answers))ex.answers=[];
  main.innerHTML="<div class=\"wrap exam-page\"><p class=\"eyebrow\">Review</p><h1>Manual verification</h1><p class=\"intro\">Solve one situation from each module. For promotion, you need six correct answers out of seven.</p><div id=\"exam-area\"></div></div>";
  const area=$("#exam-area"); area.insertAdjacentHTML("beforebegin","<p><a class=\"textlink\" href=\"practica/#test\">Final test of course · 20 questions</a></p>");
  if(ex.sent && ex.answers.length===7){
    const score=scoreExam(ex.answers);
    const heading=document.createElement("h2");heading.textContent=(score>=6?"Test passed":"Test completed")+" · "+score+"/7";area.append(heading);
    const review=document.createElement("div");review.className="review";area.append(review);
    finalQuestions.forEach(([q,options,correct,why],i)=>{
      const row=document.createElement("section");row.className="review-row";
      const chosen=ex.answers[i],ok=chosen===correct;
      const title=document.createElement("h3");title.textContent=(ok?"✓ ":"↺ ")+stations[i];
      const prompt=document.createElement("p");prompt.textContent=q;
      const detail=document.createElement("p");detail.textContent="You chose: "+(options[chosen]??"—");
      const feedback=document.createElement("p");feedback.textContent=(ok?"Correct. ":"Correct answer: "+options[correct]+" ")+why;
      row.append(title,prompt,detail,feedback);
      if(!ok){const a=document.createElement("a");a.href=routeM(i);a.textContent="Resume module";row.append(a);}
      review.append(row);
    });
    const retry=document.createElement("button");retry.className="secondary";retry.textContent="Retake the test";area.append(retry);
    retry.onclick=()=>{ex.answers=[];ex.sent=false;persist();render();};
  } else {
    const form=document.createElement("form");
    finalQuestions.forEach(([q,options],i)=>{
      const group=document.createElement("fieldset");
      const legend=document.createElement("legend");legend.textContent=(i+1)+". "+q;group.append(legend);
      options.forEach((s,j)=>{
        const label=document.createElement("label");label.className="option";
        const input=document.createElement("input");input.type="radio";input.name="q"+i;input.required=true;input.checked=ex.answers[i]===j;
        input.onchange=()=>{ex.answers[i]=j;persist();$("#test-progress").textContent=ex.answers.filter(Number.isInteger).length+" of 7 selected responses";};
        label.append(input,document.createTextNode(s));group.append(label);
      });
      form.append(group);
    });
    const status=document.createElement("p");status.id="test-progress";status.textContent=ex.answers.filter(Number.isInteger).length+" of 7 selected responses";
    const submit=document.createElement("button");submit.className="primary";submit.textContent="Check the test";form.append(status,submit);area.append(form);
    form.onsubmit=e=>{e.preventDefault();ex.sent=true;ex.best=Math.max(Number(ex.best)||0,scoreExam(ex.answers));persist();render();};
  }
  if(ex.best>=6){
    const section=document.createElement("section");section.className="cert-box";
    if(modulesDone()<7){
      section.innerHTML="<h2>The following shall be added to the certificate:</h2><p>You passed the test. Complete the three activities in each module to receive the diploma. Full modules: "+modulesDone()+'/7.</p><a class="textlink" href="'+routeM(resumeModule())+"\">Continue the course</a>";
    }else{
      section.innerHTML="<h2>The following shall be added to the certificate:</h2><form><label class=\"lab-label\">Name on the diploma<input name=\"nume\" maxlength=\"90\" required autocomplete=\"name\"></label><button class=\"primary\">Prepare your diploma</button></form><div id=\"print-area\" hidden><p>Claude AI Handbook · Dan Enache</p><h2>Parsing degree</h2><strong id=\"cert-name\"></strong><p>He went through the 7 modules and 7 workshops and passed the final test of the Claude AI Handbook interactive course.</p><p>Maximum score obtained: "+ex.best+"/7</p><button class=\"secondary\" type=\"button\">Print diploma</button></div>";
      const input=section.querySelector("input"),paper=section.querySelector("#print-area");
      input.value=ex.name||"";
      function show(){paper.hidden=false;section.querySelector("#cert-name").textContent=ex.name;}
      if(ex.name)show();
      section.querySelector("form").onsubmit=e=>{e.preventDefault();if(!input.value.trim()){input.setCustomValidity("Write down the name for the diploma.");input.reportValidity();return;}ex.name=input.value.trim();persist();show();};
      input.oninput=()=>{input.setCustomValidity("");paper.hidden=true;};
      paper.querySelector("button").onclick=()=>window.print();
    }
    area.prepend(section);
  }
  document.title="Manual check · Claude AI Handbook";
}

