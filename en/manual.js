function lectie(titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii) {
  return {titlu, pagina, idee, exemplu, sarcina, model, intrebare, optiuni, corect, explicatii};
}
const lectii = [
  lectie("The first conversation", 16,
    "Claude can draft a first version of a text. Tell it who the text is for, which information it may use, and what the result should look like. A clear check helps you decide whether the draft is ready to use.",
    "The photography workshop is on Thursday at 4 p.m. in Room 3. Registration is free. The same notes could support an invitation to students or an administrative notice to teachers.",
    "Write a prompt for an invitation to students. Try it in Claude, then check that it includes the day and time, room, and registration details.",
    "Using only these notes, write an invitation of no more than 45 words for students. Include the day and time, room, and registration details. Notes: photography workshop; Thursday at 4 p.m.; Room 3; free registration.",
    "Claude adds an award that the notes do not mention. What should you do?", ["Publish it if the invitation sounds convincing.", "Remove the unsupported claim and ask for a version based on the notes.", "Ask for a shorter invitation."], 1,
    ["A convincing tone does not show that the award exists. Check every claim against the source.", "The source does not support the award. Revise the invitation so it stays within the facts provided.", "A shorter invitation could still contain the unsupported claim."]),
  lectie("An assistant that works from sources", 26,
    "A project can bring together instructions, files, and related conversations. To create a useful assistant, choose a short source document, describe the assistant’s role, and explain what to do when information is missing.",
    "The club schedule says that the reading group meets on Tuesday at 6 p.m. A member asks when it finishes. The schedule gives the start time, but the organizer must confirm the end time.",
    "Design an assistant for the club. Write its instructions, add the schedule, and test two questions: when does the meeting start, and when does it end?",
    "Answer members using the club schedule. For each answer, quote the relevant entry. If the schedule leaves out information, say what is missing and ask the organizer to confirm it.",
    "Which answer handles the missing information correctly?", ["Name the schedule in the introduction.", "Guess a typical finishing time.", "Give the listed start time and ask the organizer to confirm the end time."], 2,
    ["Naming the document does not show what it says.", "A typical duration would still be a guess.", "This answer separates what the source confirms from what still needs checking."]),
  lectie("The working folder", 34,
    "In Cowork, a task involving files has a source, a destination, and an access scope. The interface, the computer that runs the task, and the files may be in different places. Check which files are available in the selected environment.",
    "You have notes on your laptop and a work folder on a server. A window showing the server folder can read only files available there through the connected tools.",
    "You have three sample files: monday.txt, tuesday.txt, and budget.txt. Plan a folder for a meeting summary and state where the result will be saved.",
    "Put copies of monday.txt and tuesday.txt in Notes/Inputs. Save the summary in Notes/Reports. Before running the task, check the available files and leave budget.txt out.",
    "The file is on the server, but the document you need is on your laptop. What should you do first?", ["Copy it to a location available to the task, then confirm that it is there.", "Repeat the file name in the application.", "Wait for the model to memorize the laptop’s disk."], 0,
    ["Check the file in the same environment that will run the task.", "A file name does not make the file accessible.", "The model cannot access a disk unless the working environment and connected tools provide access."]),
  lectie("The weekly report", 47,
    "Before automating a workflow, test it manually. Specify the date range, the output format, and what to do when information is missing. When resuming a task, check whether a report for that period already exists.",
    "For October 12–18, two notes say that the poster was approved on October 13 and printing was postponed on October 16. A note dated October 9 belongs to the previous week.",
    "Write instructions for a report covering the specified week. Check them against all three notes, then decide what should happen if the task runs a second time.",
    "Read notes dated October 12–18, inclusive. Record each decision and delay with the date of its source. Save a draft named for the date range. If a draft for that range already exists, flag it before making changes.",
    "The report includes a decision from October 9. What should you check first?", ["The report’s font.", "The date-range rule and which notes were included.", "The next run time."], 1,
    ["Formatting does not explain why the wrong note was selected.", "The date range and included entries help locate the error.", "Changing the run time will not fix the source selection."]),
  lectie("A reusable skill", 57,
    "A reusable skill describes a procedure you want to apply repeatedly. State when to use it, what inputs it needs, what the result should look like, and how to check it on a new case.",
    "For a research brief, the team wants a summary, two findings with sources, and one open question. The topic changes from project to project.",
    "Draft a reusable skill for this research brief. Include a rule for cases where the user provides only one source.",
    "For a research brief, ask for the topic and source documents. Provide a summary, supported findings, and open questions. If only one source supports a finding, say so and keep the citation.",
    "What should the skill retain so it works with different topics?", ["The conclusion from the first brief.", "The first client’s name.", "The output structure and verification rules."], 2,
    ["Each conclusion must be supported by sources for the current topic.", "A client’s name is a case-specific detail.", "A reusable structure and clear checks can apply across topics."]),
  lectie("Delegating a brief", 65,
    "Split research into questions that can be investigated independently. Ask each contributor to provide claims and evidence, then assign someone to check and combine the results.",
    "Two colleagues recommend the same archiving method and cite the same report. You have two interpretations, but only one source of evidence.",
    "Prepare two research tasks for a brief about a club archive. State what each contributor should return and how you will resolve disagreements.",
    "The first contributor documents costs; the second compares search methods. Each records the source, date, and relevant passage. When combining the findings, I check the passages, flag contradictions, and leave unresolved questions open.",
    "Two summaries rely on the same report. How should you present them?", ["As two independent confirmations.", "As two interpretations of the same source.", "Choose the longer summary."], 1,
    ["Independent confirmation requires separate evidence.", "Tracing each claim to its source prevents the same evidence from being counted twice.", "Length does not show whether evidence is independent."]),
  lectie("From request to prototype", 73,
    "A simple website starts with its audience, purpose, and content. Choose one main action and define an example a visitor can try.",
    "A pottery studio needs a page with Saturday’s hours and a contact address. You can also check the acceptance criteria on a phone.",
    "Ask Claude to create a test HTML page for the pottery studio. Include Saturday hours of 10 a.m.–2 p.m. and the email address atelier@example.org.",
    "Create an English HTML page for the pottery studio. Show Saturday hours, 10 a.m.–2 p.m., and a working email link to atelier@example.org. On a 360-pixel-wide screen, visitors must be able to read the hours and open the contact link without horizontal scrolling.",
    "Which criterion can you check directly in the prototype?", ["The contact link opens a message addressed to the requested email.", "Everyone finds the page inspiring.", "The code looks modern."], 0,
    ["Activate the link and compare its address with the specification.", "Audience preferences need evidence and a way to assess them.", "The code’s appearance does not confirm that the required function works."]),
  lectie("A change you can verify", 84,
    "When changing existing code, describe both the current behavior and the desired change. Test the new behavior and the functions users already rely on. Reusable project instructions can be recorded in CLAUDE.md.",
    "You add Sunday hours to the studio page. Saturday’s hours and the contact link must keep working after the change.",
    "Ask Claude to change only the opening hours. Write down three checks for the updated page.",
    "Add Sunday hours, 12–3 p.m., below Saturday’s hours. Check that both schedules are correct, the contact link has the right destination, and the page still fits on a phone screen.",
    "The new hours are correct, but the contact link is gone. What should you do?", ["Accept the change because the new hours appear.", "Ask for a different color for the hours.", "Ask Claude to restore the link, then repeat the checks."], 2,
    ["The update removed a function visitors need.", "Changing the color will not restore the missing link.", "You found a regression. Retest both the existing function and the new change."]),
  lectie("A proposal you can evaluate", 103,
    "An AI-assisted service should start with a customer problem. Define the deliverable, show a sample, and agree who will review it. The business situations in the handbook are teaching examples.",
    "A club secretary spends several minutes each week reviewing meeting notes and wants to find decisions, owners, and deadlines quickly.",
    "Write a two-sentence service offer. Include evidence the secretary can review before accepting the work.",
    "From the meeting notes, I deliver a table of decisions, owners, deadlines, and source references. The secretary can check each row against the quoted passage and see which deadlines are missing.",
    "What evidence helps the customer assess the service?", ["The number of words generated.", "A table that can be checked against the source documents.", "A general promise of higher productivity."], 1,
    ["Word count does not show whether the table captures the right decisions.", "The customer can verify the deliverable against their own documents.", "A promise needs a measure and clear quality criteria."]),
  lectie("How much time do you save?", 105,
    "Compare the full process at a similar quality level. Include drafting, review, and corrections. The difference from the manual process is the time saved per delivery. Recover the initial setup effort over repeated use.",
    "In the handbook’s hypothetical example, the manual process takes 60 minutes. With AI, drafting takes 10 minutes, review 20 minutes, and corrections 15 minutes. That saves 15 minutes per delivery.",
    "If setup takes 10 hours, how many similar deliveries are needed to recover that time? Show the calculation and state when the comparison is valid.",
    "Ten hours is 600 minutes. At 15 minutes saved per delivery, setup is recovered after 600 ÷ 15 = 40 deliveries, assuming the same accepted quality and similar process times.",
    "If review time rises from 20 to 30 minutes, how much time is saved per delivery?", ["5 minutes.", "15 minutes.", "50 minutes."], 0,
    ["The assisted process takes 10 + 30 + 15 = 55 minutes, so it saves 5 minutes.", "Fifteen minutes was the saving before review time increased.", "This calculation leaves out review and correction time."]),
  lectie("Agent design worksheet", 125,
    "An agent has an objective, tools, and a state that helps it track what it has done. Specify allowed actions, the information it keeps, and when it must stop. Give it only the access needed for the task.",
    "An assistant reads a club’s notes and prepares a draft. Its log records which documents it processed. Sending the report to members is a separate decision made after review.",
    "Write the agent’s design in five rows: objective, tools, state, human control, and stop condition.",
    "Objective: prepare a weekly report with sources. Tools: read notes and write drafts. State: reporting period and files processed. Control: the secretary approves distribution. Stop: the draft is ready or a required detail is missing.",
    "What helps the agent resume after an interruption?", ["A stronger tone in the request.", "Repeating every step without checking.", "Saved state and a check for any result already created."], 2,
    ["Tone does not preserve the task history.", "Repeating every action can create duplicates.", "The saved state and existing result show what has already been done."]),
  lectie("Testing difficult cases", 127,
    "Prepare evaluation cases before judging an agent. Include ordinary situations, empty files, duplicates, and conflicting information. Define what an acceptable result looks like for each case.",
    "One note says a meeting is on Tuesday; another says Thursday. If neither source has priority, the report should flag the conflict and ask for clarification.",
    "Create a test sheet with three cases: ordinary input, duplicate information, and a contradiction. State the expected result for each.",
    "Decision: include the source. Identical duplicate: record the decision once. Conflicting dates: cite both versions and ask the responsible person to clarify.",
    "The agent chooses Thursday without mentioning the conflict. What have you found?", ["A success, because it returned one answer.", "A failure to handle conflicting evidence, supported by the two notes.", "A success, if the wording sounds natural."], 1,
    ["A single answer can hide an important contradiction.", "The result breaks a clear, repeatable criterion.", "Fluent wording does not resolve conflicting evidence."]),
  lectie("Tracing a claim to its source", 137,
    "To check an answer, preserve the link between each claim, the passage used, and the document version. When a rule changes, the effective date determines which version applies.",
    "The March sheet allows three loans. A June revision allows five from July 1. Using the newest file to answer a question about May would apply the wrong rule.",
    "Answer the questions for May and August. For each, name the rule, source document, and reason for choosing that version.",
    "May: three loans, under the March sheet that was valid then. August: five loans, under the June revision that took effect on July 1.",
    "Which detail explains why the May rule applies?", ["The effective date of each version.", "The length of each file.", "The alphabetical order of the titles."], 0,
    ["The effective date connects each rule to the period when it applied.", "File length does not determine which rule applies.", "A title does not show when a rule took effect."]),
  lectie("A reproducible final project", 146,
    "Compare two methods using the same documents. Method A asks directly for a summary. Method B first extracts supporting passages. Define the criteria, keep separate evaluation cases, and record failures as well as successes.",
    "Use the loan notes from the previous lesson for development. For a fresh evaluation, use these fictional notes: in April, the club opens at 9; a revision dated August says it opens at 10 from September 1.",
    "Test both methods on the July and October schedules. Save the prompts and answers. Compare accuracy, source support, and total time. What conclusion does the evidence support?",
    "The reference answers are 9 in July and 10 in October. For each method, record both answers, the relevant passages, time taken, and any errors. Report the difference observed in this sample and what you would test next.",
    "Method B performs better on one pair of files. What can you conclude?", ["Method B is best for every archive.", "Remove the cases where either method failed.", "Method B performed better under the conditions tested."], 2,
    ["Generalizing requires more documents and a suitable evaluation method.", "Removing failures would distort the performance record.", "The conclusion should stay within the tested cases and stated conditions."])
];

const manual = [{"title":"Cover and title page","page":1},{"title":"Preface to the expanded academic edition","page":2},{"title":"Contents","page":5},{"title":"An introduction to informed use of Claude","page":8},{"title":"Language models and delegated intelligence","page":9},{"title":"Book One · Getting to know Claude and using it critically","page":13},{"title":"Chapter 1 · Creating an account","page":14},{"title":"Chapter 2 · Understanding the interface","page":15},{"title":"Chapter 3 · Your first conversation","page":16},{"title":"Chapter 4 · Attaching files","page":18},{"title":"Chapter 5 · Creating artifacts with Claude","page":19},{"title":"Chapter 6 · Searching the web","page":20},{"title":"Chapter 7 · Memory and what Claude remembers","page":21},{"title":"Chapter 8 · Organizing your work with Projects","page":22},{"title":"Chapter 9 · Subscriptions and pricing","page":23},{"title":"Chapter 10 · Writing instructions and asking questions","page":24},{"title":"Chapter 11 · Final project: create a personal AI assistant","page":26},{"title":"Advanced chapter · Epistemology and context engineering","page":27},{"title":"Book Two · Cowork and the automation of knowledge work","page":32},{"title":"Chapter 1 · What Cowork can do","page":32},{"title":"Chapter 2 · Installing Claude Desktop","page":33},{"title":"Chapter 3 · The Cowork interface","page":34},{"title":"Chapter 4 · Choosing a working folder","page":34},{"title":"Chapter 5 · Working with local files","page":35},{"title":"Chapter 6 · Multi-step tasks","page":37},{"title":"Chapter 7 · Creating professional documents","page":38},{"title":"Chapter 8 · Searching the web from Cowork","page":40},{"title":"Chapter 9 · Computer use","page":40},{"title":"Chapter 10 · Scheduled tasks","page":42},{"title":"Chapter 11 · Global and folder-level instructions","page":44},{"title":"Chapter 12 · MCP connectors","page":45},{"title":"Chapter 13 · Final project: automate a weekly task","page":47},{"title":"Advanced chapter · Automation as a controlled process","page":48},{"title":"Book Three · Reusable skills, extensions and delegation","page":53},{"title":"Chapter 1 · What reusable skills are","page":54},{"title":"Chapter 2 · Preinstalled skills","page":55},{"title":"Chapter 3 · Installing a skill","page":56},{"title":"Chapter 4 · Creating a custom skill from scratch","page":57},{"title":"Chapter 5 · What extensions are","page":58},{"title":"Chapter 6 · Extensions in action: practical examples","page":60},{"title":"Chapter 7 · Slash commands","page":61},{"title":"Chapter 8 · Advanced connectors and MCP","page":62},{"title":"Chapter 9 · Subagents and delegating complex tasks","page":64},{"title":"Chapter 10 · Final project: your first custom skill","page":65},{"title":"Advanced chapter · Modularity and extension governance","page":67},{"title":"Book Four · AI-assisted software development","page":72},{"title":"Chapter 1 · Building in Cowork without a terminal","page":73},{"title":"Chapter 2 · Your first web page","page":73},{"title":"Chapter 3 · The art of iteration","page":74},{"title":"Chapter 4 · Project: build a business website","page":76},{"title":"Chapter 5 · When to use Claude Code","page":78},{"title":"Chapter 6 · Installing Claude Code","page":79},{"title":"Chapter 7 · The terminal interface","page":80},{"title":"Chapter 8 · Creating a web application","page":81},{"title":"Chapter 9 · Automation and scripts","page":83},{"title":"Chapter 10 · Working with an existing codebase","page":84},{"title":"Chapter 11 · Project memory in CLAUDE.md","page":85},{"title":"Chapter 12 · Subagents and agent teams","page":86},{"title":"Advanced chapter · Software engineering with generative systems","page":88},{"title":"Book Five · Services, productivity and economic value","page":93},{"title":"Chapter 1 · Areas of opportunity","page":93},{"title":"Chapter 2 · Freelancing with Claude","page":95},{"title":"Chapter 3 · Content-based businesses","page":97},{"title":"Chapter 4 · Digital products","page":98},{"title":"Chapter 5 · Automation as a service","page":99},{"title":"Chapter 6 · AI consulting","page":100},{"title":"Chapter 7 · Combining services in an AI-based business","page":102},{"title":"Chapter 8 · Final project: launch your first AI-assisted service","page":103},{"title":"Advanced chapter · Productivity and economic value","page":105},{"title":"Book Six · Designing and evaluating agents","page":110},{"title":"Chapter 1 · The anatomy of an agent","page":111},{"title":"Chapter 2 · The reasoning loop","page":112},{"title":"Chapter 3 · Tools that let agents take action","page":114},{"title":"Chapter 4 · Memory architectures","page":116},{"title":"Chapter 5 · Objectives and safety boundaries","page":117},{"title":"Chapter 6 · Safety, reliability and testing","page":119},{"title":"Chapter 7 · Evaluating an agent","page":121},{"title":"Chapter 8 · Multi-agent systems","page":122},{"title":"Chapter 9 · From prototype to production","page":124},{"title":"Chapter 10 · Final project: design and run your first agent","page":125},{"title":"Advanced chapter · Agent evaluation and reliable operation","page":127},{"title":"Advanced studies in AI philosophy and engineering","page":133},{"title":"Study 1 · Meaning, understanding and justified trust","page":133},{"title":"Study 2 · Learning objectives and the limits of alignment","page":135},{"title":"Study 3 · Knowledge retrieval, provenance and maintenance","page":137},{"title":"Study 4 · Reliable agents as stateful software systems","page":139},{"title":"Study 5 · Evaluation, uncertainty and experimental reasoning","page":141},{"title":"Study 6 · Responsibility, expertise and institutional power","page":144},{"title":"Study 7 · A reproducible academic capstone","page":146},{"title":"Appendix A · API access and cost estimation","page":148},{"title":"Appendix B · A starter library of instructions","page":150},{"title":"Appendix C · Troubleshooting for beginners","page":152},{"title":"Appendix D · Glossary","page":153},{"title":"Appendix E · The Claude ecosystem in October 2026","page":155},{"title":"Appendix F · A reproducible evaluation worksheet","page":156},{"title":"Appendix G · An advanced library of instructions and specifications","page":157},{"title":"Appendix H · Extended technical glossary","page":158},{"title":"Closing essay · Human judgment after automation","page":159},{"title":"Bibliography and further reading","page":161},{"title":"About the author","page":164},{"title":"Back cover","page":166}];
let handbookRuntimeRequest;
function getHandbookRuntime() {
  if (!handbookRuntimeRequest) handbookRuntimeRequest = import('/course-content-loader.js').then(({createHandbookRuntime}) => createHandbookRuntime(manual));
  return handbookRuntimeRequest;
}
function readHandbookWhenReady(container, index, render) {
  getHandbookRuntime().then(runtime => runtime.readWhenReady(container, index, () => render(runtime))).catch(() => {
    container.textContent = document.documentElement.lang === 'en' ? 'The handbook could not be loaded. Reload the page and try again.' : 'Manualul nu s-a putut încărca. Reîncarcă pagina și încearcă din nou.';
  });
}
function bookTitle(index) {
  const c = manual[index];
  return c.title + (index === 0 || index === manual.length - 1 ? "" : " · p. " + c.page);
}
function bookRoute(index) { return "#manual-" + (index + 1); }
function normalizeWords(s) {
  return s.toLocaleLowerCase("en").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
const workshops = [
  ["Instruction builder", "Prepare an instruction for Claude specifying the task, source and verification criterion."],
  ["Weekly report folder", "Choose the right entries for the club's report on October 12–18."],
  ["Skill worksheet", "Define two directions of research and how you will combine the evidence."],
  ["Workshop page prototype", "Build a presentation page and check what a visitor will see on your phone."],
  ["Productivity calculator", "Change the process times and learn after how many deliveries you recover the initial training."],
  ["Agent simulator", "Run a simulation. Decide how to handle duplicate entries, resuming work, and report approval."],
  ["Evaluation lab", "Compare two responses against the same sources and draw a conclusion that others can reproduce."]
];
