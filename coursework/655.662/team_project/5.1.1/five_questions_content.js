// The five questions from the Sprint 1-2 integration, cut from 22.
// Selection rule: the four that actually block Sections 1-5, plus the one
// that costs the most marks. One question per person, so the meeting moves.
const TITLE = 'Five Questions for the Team';
const SUBTITLE = 'From the Sprint 1–2 integration · Sections 1–5 of the combined report';
const COURSE = 'Vance Vanvolkenburgh · documentation integration · Dec 6 review';
const TEAM = ''; const MEMBERS = '';

const blocks = [

['p', 'Four of these stop me finishing Sections 1 through 5. The fifth is the single biggest risk to the grade. Each has a default — what I will do if we run out of time — so silence is a valid answer, just not the best one.'],

['h1', '1. Everyone — what is the target population?'],
['p', 'Section 2.1 still reads "Decide on whether the initial design should include all eligible patients or focus on a higher-risk subgroup." That has been open since before the Nov 8 requirements freeze. Frozen requirements sitting over an undecided population is a contradiction a grader can see in one read.'],
['p', '**I need one sentence:** all eligible adults with chronic heart failure in outpatient care, or a named higher-risk subgroup?'],
['owner', 'if we do not decide, I write it as all eligible outpatient adults, since that is what the requirements, scenarios and KPPs already assume.'],

['h1', '2. Elisa — which work breakdown structure is the real one?'],
['p', 'The 1.2 document contains two. The text and the level 1 banner give six branches ending in "1.6 Integration and Security". The decomposition figure gives seven, including Test and Integration and Risk Management, and has no Integration and Security at all.'],
['p', 'Right now both are in the draft, as Figures 3 and 4, because that is how the source has it. **We cannot submit both.**'],
['owner', 'I keep the seven-branch decomposition and rewrite the text to match it, because it is the one that gives the Sprint 4 integration, test and risk work somewhere to hang.'],

['h1', '3. Will — your level 1 diagram is the authority, and the draft disagrees with it twice'],
['p', '**(a) Six RTM allocations.** OR9, the validation requirement, traces to F8 Store Data rather than F7 Validate Data. OR13 "apply clinical review criteria" traces to F11 Display Clinical Data and OR12, the dashboard, traces to F10 Apply Review Criteria — those two look swapped. OR10, OR22, OR23 and OR24 all trace to F9 Generate Patient Identifier, though none of them generates an identifier. The RTM also has no F13 column at all, so F13 traces to nothing. I reprinted the matrix exactly as it stands, as Table 10. Deliberate, or do you want them changed before it goes in?'],
['p', '**(b) Privacy and Security Regulations on F7.** Someone added that control to my level 2 diagram, on 7.2, 7.4 and 7.6. Your level 1 does not route it to F7, and the allocation rule we published puts it on external inputs, outputs, storage and network transmission — none of which F7 is. Drop it from level 2, or add it to F7 at level 1 and widen the rule?'],
['owner', 'I leave the RTM as drafted and flag it, and I leave the level 2 control as drawn, which keeps the report internally consistent but disagreeing with level 1. Both are worse than a two-minute answer from you.'],

['h1', '4. Rebecca — KPP3 traces to the same requirements as KPP2'],
['p', 'Both point at OR13–OR15. Those are review criteria, notification and disposition, which is exactly KPP2 Clinical Alert Timeliness. For KPP3 Data Accuracy and Integrity I would expect OR6, OR7 and OR9 — patient attribution, acquisition timestamp and validation.'],
['p', 'This matters more than its size suggests: the rubric\'s top band asks that needs, requirements and KPPs be "fully aligned and traceable", and this is reprinted in Table 6 where it is easy to check.'],
['owner', 'I change it to ON6, ON8; OR6, OR7, OR9 and tell you I did.'],

['h1', '5. Yuhao, and the team — who carries Senge?'],
['p', 'Senge appears in one of our twenty artifacts. Chapter 17 appears in none. The rubric is explicit about this: the 181–190 band requires "explicit application of both Kossiakoff and Senge concepts," and the 191–200 band requires the report to "seamlessly integrate Senge\'s Chapter 17 Futures perspective with Kossiakoff\'s lifecycle framework."'],
['p', 'As it stands that caps us near the Fair band however good the engineering is. I have put chapters 10 and 11 into Section 2.8 for the front half. The forward-looking chapter belongs in Section 16, the closing section.'],
['p', '**Yuhao, can you take it, with Rebecca\'s 4.8 as the source?** If not, somebody has to.'],
['owner', 'there is not one. This one needs an owner today, not a plan to come back to it.'],

];

module.exports = { TITLE, SUBTITLE, COURSE, TEAM, MEMBERS, blocks };
