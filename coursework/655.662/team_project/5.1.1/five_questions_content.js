// The five questions from the Sprint 1-2 integration, each with the
// conflicting source evidence that raises it.
const TITLE = 'Five Questions for the Team';
const SUBTITLE = 'From the Sprint 1–2 integration · Sections 1–5 of the combined report';
const COURSE = 'Vance Vanvolkenburgh · documentation integration · Dec 6 review';
const TEAM = ''; const MEMBERS = '';

const blocks = [

['p', 'Four of these stop me finishing Sections 1 through 5. The fifth is the single biggest risk to the grade. Each one comes with the conflicting sources that raise it, so you can check my reading rather than take my word for it. Each also has a default — what I do if we run out of time — so silence is a valid answer, just not the best one.'],

// =====================================================================
['h1', '1. Everyone — what is the target population?'],

['p', 'Section 2.1 of the draft, carried from the 1.2 combined concept, still contains an unanswered question in the middle of the problem statement.'],

['tbl', {cap: 'The conflict', head: ['Source', 'What it says'], widths: [30, 70], boldFirst: true,
  rows: [
    ['1.2 Combined Concept, §1', '"Our target populations are patients with chronic heart failure receiving outpatient care. **Decide on whether the initial design should include all eligible patients or focus on a higher-risk subgroup** (hypertension, cardiovascular conditions, metabolic disorders etc.)."'],
    ['1.2 Combined Concept, §3.1', '"monitor **adults with chronic heart failure** outside of traditional clinical settings" — no subgroup.'],
    ['ON1', '"**Patients with chronic heart failure** need a manageable means of collecting and reporting…" — no subgroup.'],
    ['OR5', '"enabling 90% of **representative HF patients** to complete a symptom report in 2 minutes or less" — a population-wide figure.'],
    ['Project plan, Nov 8', '"Requirement lock, entire team must be notified immediately if requirements are changed after this date."'],
  ]}],

['p', 'So the open question is in one paragraph and every artifact downstream of it has already answered it as "all eligible". The requirements were frozen on Nov 8 over a population we never formally settled, and the paragraph that admits that is still in the report.'],

['p', '**I need one sentence:** all eligible adults with chronic heart failure in outpatient care, or a named higher-risk subgroup?'],

['owner', 'if we do not decide, I write it as all eligible outpatient adults, since that is what the requirements, scenarios and KPPs already assume.'],

// =====================================================================
['h1', '2. Elisa — which work breakdown structure is the real one?'],

['p', 'The 1.2 document contains two work breakdown structures that do not match. Both are in the draft, as Figures 3 and 4, because that is how the source has them.'],

['tbl', {cap: 'The conflict',
  head: ['Branch', 'Text and level 1 banner', 'Decomposition figure'], widths: [34, 33, 33], boldFirst: true,
  rows: [
    ['Physiological Monitoring', 'yes', 'yes'],
    ['Patient Interface', 'yes', 'yes'],
    ['Communications', 'yes', 'yes'],
    ['Data Management', 'yes', 'yes'],
    ['Clinical Monitoring', 'yes', 'yes'],
    ['**Integration and Security**', '**yes — numbered 1.6**', '**absent**'],
    ['**Test and Integration**', '**absent**', '**yes**'],
    ['**Risk Management**', '**absent**', '**yes**'],
  ]}],

['p', 'Six branches in the text, seven in the figure, and the one the text numbers 1.6 does not appear in the figure at all. This also decides something for Sprint 4: the integration, testing and risk work only has a WBS branch to hang on in the seven-branch version.'],

['owner', 'I keep the seven-branch decomposition and rewrite the text to match it, because it is the one that gives the Sprint 4 work somewhere to live.'],

// =====================================================================
['h1', '3. Will — three sources disagree about the level 1 architecture'],

['h2', '3a. The RTM allocates seven requirements to functions whose names describe something else'],

['p', 'I reprinted the matrix exactly as it stands, as Table 10. In seven places the requirement text and the function name point at different functions, and in three of those the requirement and the function share a name.'],

['tbl', {cap: 'The conflict',
  head: ['Requirement, in its own words', 'RTM allocates to', 'Function whose name matches'],
  widths: [46, 27, 27], boldFirst: true,
  rows: [
    ['**OR9** "validate required fields and identify incomplete, duplicate, or invalid observations"', 'F8 Store Data', '**F7 Validate Data**'],
    ['**OR13** "apply clinical review criteria derived from approved care protocols"', 'F11 Display Clinical Data', '**F10 Apply Review Criteria**'],
    ['**OR12** "a dashboard displaying longitudinal monitoring trends over 7–90 days"', 'F10 Apply Review Criteria', '**F11 Display Clinical Data**'],
    ['**OR10** "maintain an accessible 30 days longitudinal history"', 'F9 Generate Patient Identifier', '**F8 Store Data**'],
    ['**OR22** "retain audit records of accessed clinical data for 10 years"', 'F9 Generate Patient Identifier', '**F8 Store Data**'],
    ['**OR23** "transmit approved observations… to the external EHR"', 'F9 Generate Patient Identifier', '**F8 Store Data**'],
    ['**OR24** "make the last 10 years… available to the enterprise data warehouse"', 'F9 Generate Patient Identifier', '**F8 Store Data**'],
  ]}],

['p', 'OR12 and OR13 look straightforwardly swapped. Separately, **the RTM header runs F1 to F12 and has no F13 column**, while the functional diagram and the N-squared matrix both carry thirteen functions — so F13 Display System Data traces to no requirement at all.'],

['h2', '3b. The diagram, the N-squared matrix and the stated rule allocate controls three different ways'],

['p', 'This is the one I got wrong when I first raised it, so here is the full picture. Section 5.2 of the draft states the allocation rules as the 2.3.1 document wrote them. Comparing those rules against the two artifacts:'],

['tbl', {cap: 'Control allocations, diagram against N-squared matrix',
  head: ['Control', 'Level 1 diagram', 'N-squared matrix'], widths: [30, 36, 34], boldFirst: true,
  rows: [
    ['Infrastructure Regulations', 'F3 F4 F5 F7 F12', 'F3 F7 F12'],
    ['Privacy & Security Regulations', 'F3 F4 F5 F6 F8 F11', 'F3 F11 F13'],
    ['Clinical Governance', 'F1 F3 F4 F6 F11 F12', 'F1 F3 F6 F11'],
    ['System Configuration', 'F7 F8 F9 F10', 'F7'],
    ['Geography', 'F4 F5 F7 F12', 'F3 F7 F12'],
  ]}],

['p', '**The two artifacts disagree on all five controls.** The N-squared matrix is a subset in four of them and differs outright on Geography and on Privacy and Security, where it names F13 and the diagram does not.'],

['p', 'Now the stated rule. Privacy and Security Regulations are "applied to functions that represent external system inputs, outputs, or storage, and to functions that transmit over networks." Taking the external inputs and outputs straight off the N-squared matrix:'],

['tbl', {cap: 'Privacy and Security, rule against diagram',
  head: ['Function', 'Touches the system boundary', 'Rule requires it', 'Diagram gives it'],
  widths: [31, 36, 17, 16], boldFirst: true, center: false,
  rows: [
    ['F1 Activate Sensors', 'input: Patient Interaction', 'yes', '**no**'],
    ['F3 Record Clinical Data', 'input: Physiologic Data', 'yes', 'yes'],
    ['F4 Record Manual Symptoms', 'input: Patient-reported Data', 'yes', 'yes'],
    ['F6 Display Patient Data', 'output: Patient Notifications', 'yes', 'yes'],
    ['**F7 Validate Data**', '**output: Analytics Data; also reads Stored Patient Data**', '**yes**', '**no**'],
    ['F8 Store Data', 'storage', 'yes', 'yes'],
    ['F11 Display Clinical Data', 'output: Clinical Status', 'yes', 'yes'],
    ['F12 Receive Clinical Input', 'input and output: Clinical Team Interactions', 'yes', '**no**'],
    ['F13 Display System Data', 'output: System Status', 'yes', '**no**'],
    ['F5 Compile Patient Data', 'nothing external', 'only if it transmits over a network', 'yes'],
  ]}],

['p', '**This reverses what I told you earlier.** I said F7 was not an external input, output or storage function, so the control did not belong on it. That was wrong: F7 produces Analytics Data as an external output and reads Stored Patient Data. By the team\'s own rule it qualifies, so whoever added Privacy and Security to the level 2 diagram was right, and the level 1 diagram is what disagrees with the rule.'],

['p', 'And it is not only F7. Four functions sit on the system boundary with no privacy control on them, and F5, which touches nothing external, has one.'],

['p', '**So the question is bigger than one arrow:** do we correct the level 1 diagram to match the stated rule, narrow the rule to match the diagram, or state the rule as a guideline the diagram departs from where the team judged otherwise? Whichever we pick, the N-squared matrix needs to be rebuilt from the diagram so the two agree.'],

['owner', 'I keep the level 2 diagram as drawn, since the rule supports it, and I add a sentence to Section 5.2 saying the control allocation is under review. That is honest but visible, and a grader checking Figure 7 against the rule finds the same four gaps I did.'],

// =====================================================================
['h1', '4. Rebecca — KPP3 traces to the same requirements as KPP2'],

['p', 'The two KPPs measure different things and point at the same three requirements.'],

['tbl', {cap: 'The conflict', head: ['', 'What it measures', 'Traces to'], widths: [16, 55, 29], boldFirst: true,
  rows: [
    ['KPP2\nAlert Timeliness', 'notifications reaching the clinical review queue within five minutes of validation', 'ON3, ON5; **OR13–OR15**'],
    ['KPP3\nData Accuracy and Integrity', '"patient attribution, timestamp accuracy, completeness, and metadata integrity"', 'ON6, ON8; **OR13–OR15**'],
  ]}],

['p', 'The three requirements they share are: **OR13** apply clinical review criteria, **OR14** generate a notification within 5 minutes, **OR15** record acknowledgement and disposition. Those are notification requirements — exactly KPP2. None of them mentions attribution, timestamps, completeness or metadata.'],

['p', 'The requirements that do are: **OR6** "associate each accepted measurement… with a unique enrolled patient identifier" (attribution), **OR7** "record the originating device… and the acquisition timestamp… accurate to within ±1 minute" (timestamp accuracy), and **OR9** "validate required fields and identify incomplete, duplicate, or invalid observations" (completeness and integrity). KPP3\'s own definition names all three in order.'],

['p', 'This matters more than its size suggests: the rubric\'s top band asks that needs, requirements and KPPs be "fully aligned and traceable", and this is reprinted in Table 6 where anyone can check it against Table 5 on the facing page.'],

['owner', 'I change it to ON6, ON8; OR6, OR7, OR9 and tell you I did.'],

// =====================================================================
['h1', '5. Yuhao, and the team — who carries Senge?'],

['p', 'This one is not a conflict between our artifacts. It is a gap between what the rubric asks for and what we have written.'],

['tbl', {cap: 'The conflict', head: ['Rubric band', 'What it requires'], widths: [26, 74], boldFirst: true,
  rows: [
    ['151–180 Good', '"clear application of Kossiakoff’s process with **some integration of Senge’s principles** (e.g., learning organization, shared vision)"'],
    ['181–190 Excellent', '"**Explicit application of both Kossiakoff and Senge** concepts."'],
    ['191–200 Outstanding', '"**Seamlessly integrates Senge’s Chapter 17 ‘Futures’ perspective** with Kossiakoff’s lifecycle framework."'],
  ]}],

['tbl', {cap: 'What a full-text search of all twenty team artifacts finds',
  head: ['Author', 'Artifacts citing them'], widths: [40, 60], boldFirst: true,
  rows: [
    ['Kossiakoff', '7 of 20'],
    ['Senge', '**1 of 20** — only 4.7 Operational Transition Plan'],
    ['Senge, chapter 17', '**0 of 20**'],
  ]}],

['p', 'As it stands that caps us near the Fair band however good the engineering is, and the engineering is good. I have written chapters 10 and 11 into Section 2.8 for the front half, on shared vision and team learning. The forward-looking chapter belongs in Section 16, the closing section, where it can be set against the lifecycle we structured the whole report around.'],

['p', '**Yuhao, can you take it, with Rebecca’s 4.8 as the source?** If not, somebody has to.'],

['owner', 'there is not one. This one needs an owner today, not a plan to come back to it.'],

];

module.exports = { TITLE, SUBTITLE, COURSE, TEAM, MEMBERS, blocks };
