// Questions arising from Vance's half of the integration (Sections 1-5,
// plan items 1.1-1.7 and 2.1-2.3.2). Scoped to things he cannot resolve
// alone: forks where the source artifacts disagree, or where an author's
// intent decides which version is right.
const TITLE = 'Questions from the Sprint 1–2 Integration';
const SUBTITLE = 'Sections 1–5 of the combined report · for the Dec 6 team review';
const COURSE = 'Vance Vanvolkenburgh · documentation integration · Team Gold · EN.655.662';
const TEAM = ''; const MEMBERS = '';

const blocks = [

['p', 'These are the questions I hit while building Sections 1 through 5. They are not the full defect list — that is the separate register. These are specifically the places where **I cannot finish the integration without an answer from the person who wrote the artifact**, because the sources disagree with each other and only the author knows which version was intended.'],

['p', 'Each one is written to be answerable in a sentence. Where I had to pick something to keep the draft readable, I say what I picked, so a "leave it" is a valid answer.'],

['h1', 'Will — functional architecture and the RTM'],

['p', 'Your level 1 diagram is the authority for everything in Section 5, so these decide what Section 5 says.'],

['num', [
  '**Is the level 1 RTM meant to stop at F12?** The header runs F1 through F12, but the diagram and the N-squared matrix both carry 13 functions, so F13 Display System Data currently traces to no requirement. Should I add F13 with OR19 against it, or is there a reason it is excluded?',
  '**Were the OR9, OR12 and OR13 allocations deliberate?** OR9 is the validation requirement and traces to F8 Store Data, not F7 Validate Data. OR13 says "apply clinical review criteria" and traces to F11 Display Clinical Data, not F10 Apply Review Criteria. OR12 is the dashboard and traces to F10, not F11. The last two look like they are swapped. I reproduced the matrix exactly as it stands in Table 10 — do you want them changed before I reprint it?',
  '**Where should the storage requirements sit?** OR10, OR22, OR23 and OR24 — 30-day history, audit retention, EHR transmit, data warehouse — all trace to F9 Generate Patient Identifier. None of them generates an identifier. Should they move to F8 Store Data?',
  '**Should OR6 trace to F9?** It requires association with "a unique enrolled patient identifier" and currently traces to F5 Compile Patient Data, while F9 is literally Generate Patient Identifier. Is the intent that F5 applies an identifier F9 produced? If so I will say that in the text.',
  '**Privacy & Security Regulations on F7.** Someone added that control to my level 2 diagram, allocated to 7.2, 7.4 and 7.6. Your level 1 does not route it to F7 — it goes to F3, F4, F5, F6, F8 and F11 — and the allocation rule we published puts it on external inputs, outputs, storage and network transmission, none of which F7 is. Two ways to resolve it: drop it from level 2, or add it to F7 at level 1 and widen the rule to cover functions that read stored patient data. Which do you want? Right now Section 5.4 describes the diagram as drawn, so the report is internally consistent but disagrees with level 1.',
  '**Item 1.7, trade study component selection.** It is a Sprint 1 artifact, so mine, but under the lifecycle structure it lands in Section 7 with the trade studies, which is Yuhao\'s. Do you want me to write that paragraph and hand it over, or does it belong with whoever writes Section 7?',
]],

['h1', 'Rebecca — needs, requirements and KPPs'],

['num', [
  '**KPP3\'s traceability is the same as KPP2\'s.** Both point at OR13–OR15. Those are review criteria, notification and disposition, which fit KPP2 Alert Timeliness. For KPP3 Data Accuracy and Integrity I would expect OR6, OR7 and OR9 — attribution, timestamp and validation. Is that the correction, or did you intend something else?',
  '**OR21 wording.** It reads "transmit buffere observations" and "flag uncovered gaps". I read those as *buffered* and *unrecovered*, since ON9 and Scenario 3 both say unrecovered. Confirm and I will correct them. Same for OR24, "within 24 hours ofacceptance".',
  '**24 requirements against a planned 20.** The plan asks for 20 and you delivered 24. I have written it in Section 3.3 as "24 developed against a planned minimum of 20", which I think reads as thoroughness rather than scope creep. Are you happy with that framing?',
  '**The two sources in the burden paragraph.** I need full citations for Dimitri et al. (2021) and Margosian et al. (2025). I reconstructed both from your in-text citations and have flagged them in the reference list as unverified. Can you send the originals? Given the plagiarism section on the assignment sheet these two should not go in unchecked.',
]],

['h1', 'Elisa — concept, context and scope'],

['num', [
  '**There are two different work breakdown structures in the 1.2 document.** The text and the level 1 banner give six branches ending in "1.6 Integration and Security". The decomposition figure gives seven, including Test and Integration and Risk Management, with no Integration and Security at all. Which is the real one? Both are currently in the draft as Figures 3 and 4, which is how the source has it, but we cannot submit both.',
  '**The context diagram lists "PA pressure" as a physiological input.** We ruled pulmonary artery pressure sensors out of scope on Nov 1 and Section 2.4.3 says so explicitly. Is the diagram out of date, or was the intent that we receive PA pressure from an existing implanted device we do not develop? Those are different scope statements and I need to write one of them.',
  '**The concept diagram.** It reads "3. HRFMS Platform" — transposed letters — and carries a stray "Text" label in the cloud shape plus visible canvas gridlines. Can you re-export it clean? It is Figure 1, so it is the first thing the grader sees.',
  '**The CONOPS in 2.1 is 273 words.** It is good as far as it goes, but it is the shortest section in the front half and it carries deliverable element 3 on its own. Is there more you wanted to say about the operating rhythm — monitoring schedules, who configures thresholds, what the care team does daily — or should I expand it from the scenarios?',
]],

['h1', 'Caitlin — operational architecture'],

['num', [
  '**I wrote an interface table for 2.2 that you did not author.** The assignment sheet requires architectures "with Interfaces and Information Support", and the operational architecture shipped as a figure with no table, so I built one from the five flows in your diagram and traced each to requirements — it is Table 7. Can you check it says what you meant? Specifically: I read the "Health Record" arrow as the EHR making the record available to the patient, governed by OR11 and OR22. Is that right?',
  '**Do both physical architectures carry an equivalent interface table?** Same requirement applies to 3.1.1 and 3.1.2. If not, it is the same gap I just closed for the operational one, and it is cheaper to fix now than at final compile.',
]],

['h1', 'Mai — the seam between my scenarios and your test approach'],

['num', [
  '**Do the three operational scenarios in Section 3.1 map to your test approach?** They were written to be the validation cases — routine monitoring, deterioration and escalation, connectivity interruption and recovery. If 4.2 validates against a different set, the report will claim a traceability that is not there. If they do match, I will say so explicitly at the end of Section 3.1 and you can reference them by number from Section 11.',
]],

['h1', 'Yuhao — integration counterpart'],

['num', [
  '**Does Section 16 carry Senge chapter 17?** The rubric\'s top band requires the report to "seamlessly integrate Senge\'s Chapter 17 Futures perspective with Kossiakoff\'s lifecycle framework", and Senge currently appears in one of our twenty artifacts. I have put ch. 10 and 11 into Section 2.8 for the front half. The forward-looking chapter belongs in your closing section — can you take it, with Rebecca\'s 4.8 as the source?',
  '**Figure and table numbering.** Part A ends at Figure 8 and Table 13. Can you start Part B at Figure 9 and Table 14 so we never have to renumber? I have written that into the handoff note in the draft.',
  '**Reference list.** Mine covers Sections 1 through 5 and is alphabetized. Do you want to send me yours to merge, or should we both drop into one list at final compile and re-alphabetize together?',
]],

['h1', 'Whole team'],

['num', [
  '**Target population.** Section 2.1 still reads "Decide on whether the initial design should include all eligible patients or focus on a higher-risk subgroup." That has been open since before the Nov 8 requirements freeze, and frozen requirements sitting over an undecided population is the kind of contradiction a grader notices. I need one sentence: all eligible outpatient chronic HF adults, or a named higher-risk subgroup?',
  '**The system has three names.** HFRMS in most artifacts, RHFMS in the needs and requirements document, and "Remote Heart Failure Monitoring System" on the context diagram. RHFMS is a transposed acronym, not a second system. I propose we standardize on Heart Failure Remote Monitoring System (HFRMS) everywhere. Any objection? If not it is one find-and-replace per document plus one figure edit.',
  '**Three sections have no owner and no draft:** engineering development approach, production rollout, and support and maintenance. None of them is among the eight required deliverable elements, so short bridging sections would close them rather than new analysis. Who takes them?',
]],

['h1', 'What I am blocked on'],

['p', 'Everything above is useful, but these four actually stop me finishing Sections 1 through 5:'],

['tbl', {cap: '', head: ['Question', 'Who', 'What it blocks'],
  widths: [46, 18, 36], boldFirst: true,
  rows: [
    ['Which WBS is the real one', 'Elisa', 'Section 2.7 currently prints two contradictory figures'],
    ['Target population', 'Team', 'Section 2.1 cannot be written as a statement'],
    ['Privacy & Security on F7', 'Will', 'Section 5.4 disagrees with Section 5.1 as drafted'],
    ['RTM allocations', 'Will', 'Table 10 reprints six allocations I believe are wrong'],
  ]}],

['p', 'The rest I can carry as written and correct later. If I get those four today, Sections 1 through 5 are finished tonight.'],

];

module.exports = { TITLE, SUBTITLE, COURSE, TEAM, MEMBERS, blocks };
