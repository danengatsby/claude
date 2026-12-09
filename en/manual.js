function lectie(titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii) {
  return {titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii};
}
const lectii = [
  lectie("The first conversation", 16,
    "Claude can draft a first version of a text. Tell it who the text is for, what information it may use and what form the result should take. A concrete criterion helps you decide if you can use the answer.",
    "The photography workshop is taking place Thursday at 4:00 in Room 3. Registration is free. The same note can be used to write an invitation for students or an administrative notice for teachers.",
    "Write a request for the invitation to students. Try Claude and check that all three details (location, time and registration) are included.",
    "From these notes, write an invitation for students of no more than 45 words. Include the day and time, the room and the registration condition. Notes: photography workshop, Thursday at 4 p.m., Room 3, free registration.",
    "Claude added an award to the invitation that is not included in the notes. What should you do?", ["I'll publish the invitation if it sounds convincing.", "I remove the unsupported claim and ask for a version based on the notes.", "I ask for a shorter invitation."], 1,
    ["A convincing tone does not confirm the existence of the prize. Check every promise in the notes.", "The prize has no support in the source. A fact-based revision keeps the invitation consistent with the source.", "Shortening the invitation would not remove the unsupported claim."]),
  lectie("An assistant that works from sources", 26,
    "A project can group instructions, documents and related conversations. To build a personal assistant, choose a short document, explain the assistant’s role and specify how it should handle missing information.",
    "Club schedule says \"Tuesday,\" 6:00 P.M. reading. A colleague asks when the meeting is over. The document confirms the starting time. The organizer must be consulted for the closing hours.",
    "Design an assistant for the club. Write the instruction, add the above program and test two questions: when does the meeting start and when does it end?",
    "Answer the members on the basis of the club's schedule. For each reply, quote the relevant row. If the document leaves out information, identify what is missing and ask the organizer to confirm it.",
    "What evidence shows that the assistant is treating the missing information correctly?", ["Name the document in the introduction.", "Offer an hour of regular endings.", "Indicates the start time and requests confirmation of the end time."], 2,
    ["The name of the document does not show what each row stands for.", "A common duration remains a guess.", "The answer separates what it can quote from what needs to be confirmed."]),
  lectie("The working folder", 34,
    "In Cowork, a file-based task has a source, a destination and an access scope. The interface, execution and files may be in different places. Check which documents are available in the selected environment.",
    "You have your notes on your computer and a work file on your server. A window that shows the server folder can only read the files available there through connected tools.",
    "You have three fictitious files: monday.txt, tuesday.txt and budget.txt. Design the folder for a summary of the meetings and write down where the result is saved.",
    "I put copies of the lun.txt and tuesday.txt files in Notes/Inputs. The summary should be saved in Notes/Reports. I check the list of entries before rolling and keep the budget out of the file.",
    "You picked the file on the server, but the document is on the laptop. What's the first step?", ["I'll put a copy in the accessible file and confirm that it is available.", "I repeat the file name in the application.", "I'm waiting for the model to memorize the laptop disk."], 0,
    ["Now you can check the existence of the file right in the environment that will perform the task.", "The name only helps identify when the file is accessible.", "Access to disk depends on the working environment and connected tools."]),
  lectie("The weekly report", 47,
    "Manual flow testing before programming. Specifies the range analysed, the result format and behaviour when inputs are missing. When resuming, check that a report for that period already exists.",
    "For the week of October 12–18 there are two notes: the poster was approved on the 13th and printing was postponed on the 16th. A note dated 9 October was given in the previous week.",
    "Write instructions for a report covering the specified period. Compare the result with the three notes and decide what happens if you run the task a second time.",
    "Read the notes dated October 12–18 inclusive. Write down decisions and bottlenecks, with the date of each source. Save a draft named for the date range. If a draft for that date range already exists, flag it before making changes.",
    "The report includes a decision from October 9. What are you checking first?", ["The font of the report.", "The date-range rule and which notes were included.", "Next run time."], 1,
    ["Formation does not explain the choice of documents.", "The interval and entry list show where the error occurred.", "Changing the time does not repair the wrong selection of sources."]),
  lectie("A reusable skill", 57,
    "A reusable skill describes a procedure you want to apply repeatedly. Describe when it's used, what entries it requires, what the result looks like and how you check it on a new case.",
    "For a research briefing, the team wants a summary, two findings with sources and an open question. The theme changes from project to project.",
    "Write a reusable skill sheet for the research brief. Include a rule for cases where the user provides only one source.",
    "Use the procedure for documentary summaries. Ask for the theme and documents. Deliver the summary, supported findings and open questions. If a single source supports an idea, it indicates this limit and keeps the citation.",
    "What should the skill retain so it can be used with different topics?", ["Conclusion of the first brief.", "First client's name.", "The structure of the result and the verification rules."], 2,
    ["A conclusion must be derived from the sources of each theme.", "The client's name is a project specific entry.", "The procedure should remain applicable when the theme and sources change."]),
  lectie("Delegating a brief", 65,
    "Divide a research into questions that can be investigated independently. Ask each participant for statements and evidence, then assign to someone the task of checking and combining results.",
    "Two collaborators recommend the same method of archiving. They both quote the same report. You have two interpretations, but only one source of evidence.",
    "Prepare two tasks for a briefing about a club archive. Specifies what each collaborator returns and how you solve a disagreement.",
    "The first collaborator documents the costs, the second compares the search methods. Each should note the relevant source, date and passage. When combining the findings, I check the cited passages, flag contradictions and leave unresolved questions open.",
    "Two summaries are based on the same report. How do you present them?", ["As two independent confirmations.", "Like two interpretations of the same source.", "I choose the longer summary."], 1,
    ["Independent confirmation requires separate evidence.", "The tracing of the origin should prevent the same evidence from being counted twice.", "The length doesn't say if the evidence is independent."]),
  lectie("From request to prototype", 73,
    "A first website starts with the public, purpose and content. Choose a main action and formulate a sample that a visitor can perform.",
    "A ceramic workshop needs a page with Saturday's schedule and a contact address. The acceptance criterion can also be checked on a phone screen.",
    "Write a request for Claude that produces a test HTML page. Use the name of the clay workshop, program 10–14 and workshop address @ example.org. The name is:",
    "Create a HTML page in English for the clay workshop. Show Saturday's program 10-14 and an email link to the workshop @ example.org. On a 360 px screen, the user must be able to read the program and open the contact link without horizontal scrolling.",
    "Which criterion can be checked directly in the prototype?", ["The contact link opens a message to the requested address.", "The page inspires everyone.", "The code seems modern."], 0,
    ["You can activate the link and compare the address with the specification.", "The public's preferences require further evidence and an assessment method.", "The aspect of the code does not verify the required function."]),
  lectie("A change you can verify", 84,
    "When you change existing code, describe the current behavior and the desired change. It tests new behaviour along with the functions that users already use. The recurrent project instructions may be recorded in CLAUDE.md.",
    "On the workshop page you add Sunday's program. After editing, Saturday's program and contact link must continue to work.",
    "Ask Claude for a change limited to the program. Write down three checks you'll be doing on the resulting page.",
    "Add Sunday 12–15 under Saturday's schedule. I'm checking both the browser intervals, the destination of the contact link and the location on the phone screen.",
    "The new program is correct, but the contact link is gone. How do you assess the change?", ["I accept it because the new program is coming up.", "I'm asking for a different color for the program.", "I ask Claude to restore the link and I repeat the checks."], 2,
    ["The result lost a function that visitors needed.", "The color doesn't solve the missing function.", "You've detected a regression. The retest covers both the old function and the new change."]),
  lectie("A proposal you can evaluate", 103,
    "A service assisted by AI starts from a customer problem. Define the delivery, show a sample and determine who accepts it. The commercial situations in the manual are teaching examples.",
    "A club reads several minutes a week. The secretary wants to find decisions, responsibilities and deadlines quickly.",
    "Write the offer in two sentences. It includes a piece of evidence that the secretary can make before accepting delivery.",
    "From the minutes I deliver a table of decisions, responsibilities, deadlines and reference to the source. The secretary confronts each row with the passage quoted and sees explicitly what deadlines are missing.",
    "What evidence does the customer help to assess the service?", ["Number of words generated.", "A verifiable evidence table in the original documents.", "A general promise of productivity."], 1,
    ["The volume of the text does not measure whether the secretary finds the right decisions.", "The client can evaluate the deliverable using their own documents.", "A promise needs a measurement and quality criteria."]),
  lectie("How much time do you save?", 105,
    "It measures the whole process to a comparable quality. Gather the drafting, verification and correction. The difference from manual duration is the time saved per delivery. The initial configuration should be recovered over time.",
    "In the hypothetical example in the manual, the manual process lasts 60 minutes. With AI, the drafting takes 10 minutes, checking 20 and correcting 15. The economy is 15 minutes on delivery.",
    "If initial training takes 10 hours, how many similar deliveries do this time take? Write the calculation and the condition under which the comparison is valid.",
    "10 hours is 600 minutes. At 15 minutes saved per delivery, it takes 600 ÷ 15 = 40 deliveries to recover the setup time. The calculation involves the same accepted quality and constant times.",
    "If the check goes up from 20 to 30 minutes, how much do you save on a delivery?", ["5 minutes", "15 minutes", "50 minutes"], 0,
    ["The assisted process lasts 10 + 30 + 15 = 55 minutes. You save 5 minutes.", "15 minutes was the economy before the verification was extended.", "The difference in writing omits the verification and correction."]),
  lectie("Agent design worksheet", 125,
    "An agent uses an objective, tools and a state that helps him track what he's done. Describe the permitted operations, the data they keep and the condition of stopping. Configure effective access to the working environment.",
    "A synthesizer reads a club's notes and writes a sketch. The log records the documents processed. Publication to members is a separate decision, taken after verification.",
    "Write the agent's sheet in five rows: objective, tools, status, human control, stop.",
    "Objective: weekly sketch with sources. Instruments: Note reading, Sketches writing. Status: period and files processed. Control: The secretary approves the distribution. Stop: report is prepared or missing a necessary entry.",
    "What helps the agent resume work after a break?", ["A stronger tone in demand.", "Unlimited repetition of all steps.", "A saved state and verification of the result already created."], 2,
    ["The tone does not keep the history of operations.", "Repeating can create duplicates.", "The state and verification of the result show what has already been executed."]),
  lectie("Testing difficult cases", 127,
    "Prepare the evaluation cases before judging the agent. Includes ordinary situations, empty files, duplicates and conflicting information. For each case, it says what is acceptable.",
    "One note says the meeting takes place on Tuesday, another says Thursday. If none of them has documented priority, the report must keep the conflict until further clarification.",
    "Build a test fiche with three cases: regular input, duplicate, contradiction. For each note the expected result.",
    "Note: The decision is given with the source. Duplicated identical: the decision occurs only once. Contrary: both versions are cited and the responsible is asked to be clarified.",
    "The agent chooses Thursday without mentioning the contradiction. What do you have?", ["Good luck, because he returned it once.", "Failure to deal with the conflict, with the two notes as evidence.", "Good luck if the text seems natural."], 1,
    ["Only once can it hide an important contradiction.", "The result violates an observable criterion and you can reproduce the error.", "Fluence does not resolve the conflict between sources."]),
  lectie("Tracing a claim to its source", 137,
    "In order to control a response, it keeps the link between the statement, the fragment used and the document version. When a rule changes, the date of question decides which version applies.",
    "The March sheet allows three loans. The June review allows five from 1 July. On the question about May, the most recent file choice gives the wrong rule.",
    "Write answers for May and August. For each note the rule, document and reason for choosing the version.",
    "May: three loans, according to the March sheet, valid in May. August: five, according to the June review, entered into force on 1 July.",
    "What field clarifies the choice of May rule?", ["Date of entry into force of each version.", "Length of each file.", "The alphabetical order of the titles."], 0,
    ["The validity interval links the rule to the moment of question.", "The length does not determine the applicability.", "The title does not specify when the rule was applied."]),
  lectie("A reproducible final project", 146,
    "Compare two methods on the same documents. Method A directly requires a summary. Method B requires first extraction of supporting passages. Set conditions, keep a separate set for evaluation and note including failures.",
    "Use the loan texts from the previous lesson for development. For a new sample, use these fictional notes: April: the club opens at 9. August Review: From 1 September, the opening is at 10.",
    "It requires both methods of the July and October programme. Save requests and answers. Compare accuracy, support in sources and total time. What conclusion does this evidence allow?",
    "The reference response is 9 in July and 10 in October. For each method I note the two responses, the relevant passages, duration and errors. I report the difference observed on this sample and what I would test on other documents.",
    "Method B gets a better result on a single pair of files. What can you argue?", ["B is the best way for any archive.", "The cases that have failed must be eliminated.", "B had a better result under the circumstances of this evidence."], 2,
    ["Generalisation requires additional documents and an appropriate assessment of the field.", "Removing failures changes the image of performance.", "The conclusion remains related to the assessment set and the reported conditions."])
];

const manual = [{"title":"Cover and title page","page":1},{"title":"Preface to the expanded academic edition","page":2},{"title":"Contents","page":5},{"title":"An introduction to informed use of Claude","page":8},{"title":"Language models and delegated intelligence","page":9},{"title":"Book One · Getting to know Claude and using it critically","page":13},{"title":"Chapter 1 · Creating an account","page":14},{"title":"Chapter 2 · Understanding the interface","page":15},{"title":"Chapter 3 · Your first conversation","page":16},{"title":"Chapter 4 · Attaching files","page":18},{"title":"Chapter 5 · Creating artifacts with Claude","page":19},{"title":"Chapter 6 · Searching the web","page":20},{"title":"Chapter 7 · Memory and what Claude remembers","page":21},{"title":"Chapter 8 · Organizing your work with Projects","page":22},{"title":"Chapter 9 · Subscriptions and pricing","page":23},{"title":"Chapter 10 · Writing instructions and asking questions","page":24},{"title":"Chapter 11 · Final project: create a personal AI assistant","page":26},{"title":"Advanced chapter · Epistemology and context engineering","page":27},{"title":"Book Two · Cowork and the automation of knowledge work","page":32},{"title":"Chapter 1 · What Cowork can do","page":32},{"title":"Chapter 2 · Installing Claude Desktop","page":33},{"title":"Chapter 3 · The Cowork interface","page":34},{"title":"Chapter 4 · Choosing a working folder","page":34},{"title":"Chapter 5 · Working with local files","page":35},{"title":"Chapter 6 · Multi-step tasks","page":37},{"title":"Chapter 7 · Creating professional documents","page":38},{"title":"Chapter 8 · Searching the web from Cowork","page":40},{"title":"Chapter 9 · Computer use","page":40},{"title":"Chapter 10 · Scheduled tasks","page":42},{"title":"Chapter 11 · Global and folder-level instructions","page":44},{"title":"Chapter 12 · MCP connectors","page":45},{"title":"Chapter 13 · Final project: automate a weekly task","page":47},{"title":"Advanced chapter · Automation as a controlled process","page":48},{"title":"Book Three · Reusable skills, extensions and delegation","page":53},{"title":"Chapter 1 · What reusable skills are","page":54},{"title":"Chapter 2 · Preinstalled skills","page":55},{"title":"Chapter 3 · Installing a skill","page":56},{"title":"Chapter 4 · Creating a custom skill from scratch","page":57},{"title":"Chapter 5 · What extensions are","page":58},{"title":"Chapter 6 · Extensions in action: practical examples","page":60},{"title":"Chapter 7 · Slash commands","page":61},{"title":"Chapter 8 · Advanced connectors and MCP","page":62},{"title":"Chapter 9 · Subagents and delegating complex tasks","page":64},{"title":"Chapter 10 · Final project: your first custom skill","page":65},{"title":"Advanced chapter · Modularity and extension governance","page":67},{"title":"Book Four · AI-assisted software development","page":72},{"title":"Chapter 1 · Building in Cowork without a terminal","page":73},{"title":"Chapter 2 · Your first web page","page":73},{"title":"Chapter 3 · The art of iteration","page":74},{"title":"Chapter 4 · Project: build a business website","page":76},{"title":"Chapter 5 · When to use Claude Code","page":78},{"title":"Chapter 6 · Installing Claude Code","page":79},{"title":"Chapter 7 · The terminal interface","page":80},{"title":"Chapter 8 · Creating a web application","page":81},{"title":"Chapter 9 · Automation and scripts","page":83},{"title":"Chapter 10 · Working with an existing codebase","page":84},{"title":"Chapter 11 · Project memory in CLAUDE.md","page":85},{"title":"Chapter 12 · Subagents and agent teams","page":86},{"title":"Advanced chapter · Software engineering with generative systems","page":88},{"title":"Book Five · Services, productivity and economic value","page":93},{"title":"Chapter 1 · Areas of opportunity","page":93},{"title":"Chapter 2 · Freelancing with Claude","page":95},{"title":"Chapter 3 · Content-based businesses","page":97},{"title":"Chapter 4 · Digital products","page":98},{"title":"Chapter 5 · Automation as a service","page":99},{"title":"Chapter 6 · AI consulting","page":100},{"title":"Chapter 7 · Combining services in an AI-based business","page":102},{"title":"Chapter 8 · Final project: launch your first AI-assisted service","page":103},{"title":"Advanced chapter · Productivity and economic value","page":105},{"title":"Book Six · Designing and evaluating agents","page":110},{"title":"Chapter 1 · The anatomy of an agent","page":111},{"title":"Chapter 2 · The reasoning loop","page":112},{"title":"Chapter 3 · Tools that let agents take action","page":114},{"title":"Chapter 4 · Memory architectures","page":116},{"title":"Chapter 5 · Objectives and safety boundaries","page":117},{"title":"Chapter 6 · Safety, reliability and testing","page":119},{"title":"Chapter 7 · Evaluating an agent","page":121},{"title":"Chapter 8 · Multi-agent systems","page":122},{"title":"Chapter 9 · From prototype to production","page":124},{"title":"Chapter 10 · Final project: design and run your first agent","page":125},{"title":"Advanced chapter · Agent evaluation and reliable operation","page":127},{"title":"Advanced studies in AI philosophy and engineering","page":133},{"title":"Study 1 · Meaning, understanding and justified trust","page":133},{"title":"Study 2 · Learning objectives and the limits of alignment","page":135},{"title":"Study 3 · Knowledge retrieval, provenance and maintenance","page":137},{"title":"Study 4 · Reliable agents as stateful software systems","page":139},{"title":"Study 5 · Evaluation, uncertainty and experimental reasoning","page":141},{"title":"Study 6 · Responsibility, expertise and institutional power","page":144},{"title":"Study 7 · A reproducible academic capstone","page":146},{"title":"Appendix A · API access and cost estimation","page":148},{"title":"Appendix B · A starter library of instructions","page":150},{"title":"Appendix C · Troubleshooting for beginners","page":152},{"title":"Appendix D · Glossary","page":153},{"title":"Appendix E · The Claude ecosystem in October 2026","page":155},{"title":"Appendix F · A reproducible evaluation worksheet","page":156},{"title":"Appendix G · An advanced library of instructions and specifications","page":157},{"title":"Appendix H · Extended technical glossary","page":158},{"title":"Closing essay · Human judgment after automation","page":159},{"title":"Bibliography and further reading","page":161},{"title":"About the author","page":164},{"title":"Back cover","page":166}];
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
  status.textContent = "Loading the handbook…";
  container.replaceChildren(status);
  loadBook().then(() => {
    if (status.isConnected) { status.remove(); render(); }
  }).catch(() => {
    if (!status.isConnected) return;
    status.textContent = "The handbook could not be loaded. ";
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn';
    retry.textContent = "Try again";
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
      image.alt = chapter.title.startsWith("Cover") ? chapter.title : "Illustration from the" + chapter.title + "”";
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
  ["Instruction builder", "Prepare an instruction for Claude specifying the task, source and verification criterion."],
  ["Weekly report folder", "Choose the right entries for the club's report on October 12–18."],
  ["Skill worksheet", "Define two directions of research and how you will combine the evidence."],
  ["Workshop page prototype", "Build a presentation page and check what a visitor will see on your phone."],
  ["Productivity calculator", "Change the process times and learn after how many deliveries you recover the initial training."],
  ["Agent simulator", "Drive a trial run. Decide how to deal with the entries, resumption and approval of the report."],
  ["Evaluation lab", "It assesses two responses based on the same sources and makes a reproducible conclusion."]
];
