module.exports = {
  sub: 'Module 11 | M11A3: Becoming a Systems Citizen',
  title: 'Becoming a Systems Citizen',
  blocks: [
['p', 'Senge frames systems citizenship as four things held together: **seeing systems, talking across ' +
  'boundaries, the system seeing itself, and living as if we are the system**. Looking back across this ' +
  'course, each of the four corresponds to a point where something I believed about engineering turned ' +
  'out to be too small. What follows is the honest version of that, organized around his four elements ' +
  'and grounded in the remote patient monitoring system I carried from Module 1 to Module 11.'],

['h2', 'Seeing systems: the boundary is a decision, not a discovery'],
['p', 'I began the course believing that a system had edges and my job was to find them. The context ' +
  'diagram in Module 1 was the first correction. Deciding that the dialysis cycler sits **outside** the ' +
  'boundary, that the electronic health record sits outside it, and that clinical decision authority ' +
  'stays with the nephrologist were not observations about where the system ended. They were choices, ' +
  'and every later artifact inherited them. The trade study in Module 4 could only be framed because the ' +
  'gateway had been placed inside; the interface requirements in Module 7 existed because three things ' +
  'had been placed outside.'],
['p', 'Kossiakoff’s lifecycle gave that a shape. Needs become requirements, requirements become ' +
  'functions, functions become physical elements, and each step is traceable to the one before it. What ' +
  'I did not expect was how unforgiving the chain is. When the Module 7 feedback told me my requirements ' +
  'packed several obligations into a single statement, the cost was not stylistic. A requirement with ' +
  'four obligations cannot be verified, which means it cannot appear honestly in a verification matrix, ' +
  'which means the trace breaks three modules later. **Seeing the system meant seeing that a sentence ' +
  'written badly in Module 7 becomes an untestable claim in Module 8.**'],

['h2', 'Talking across boundaries: the failure that lived between three languages'],
['p', 'The sharpest lesson came from Module 6. The scenario I worked through had a cluster of ' +
  'silent-device events, with a carrier reporting no outage, a firmware team reporting no faults, and ' +
  'nursing reporting no patient complaints. Every statement was true. The failure lived in the space ' +
  'between three vocabularies, where no single language reached, and what resolved it was not a better ' +
  'instrument but a shared evidence log and a patient seated in the review.'],
['p', 'I had treated communication as a soft topic layered on top of the engineering. It is not. It is ' +
  'a **failure mode**. By Module 9 I could name it: becoming bicultural, in Senge’s terms, is the ' +
  'discipline that lets a requirement like a thirty decibel noise limit read simultaneously as a ' +
  'measurable specification to a manufacturer and as a bedroom a patient has to sleep in. Working on the ' +
  'team project made that concrete rather than theoretical. Six people, a functional architecture split ' +
  'across two levels, and a decomposition I produced that had to nest exactly inside someone else’s ' +
  'diagram. Reusing his control allocation rules unchanged was not politeness; it was the only way the ' +
  'two artifacts could be read as one system.'],

['h2', 'The system seeing itself: designing for the failure that reports nothing'],
['p', 'Senge’s third element asks whether a system can perceive its own condition. I did not ' +
  'understand how practical that was until the test approach in Module 8. The decisive step in the ' +
  'exceptional-path scenario was not detecting a bad reading. It was detecting the **absence** of ' +
  'readings — an alert raised because data that should have arrived did not.'],
['p', 'Nothing in the original failure did that. Every component reported healthy, because every ' +
  'component was healthy. A system that can only report faults it experiences is blind to the failures ' +
  'it most needs to catch, and in a monitoring system that blindness is clinical, not technical: silence ' +
  'from a patient reads identically to stability. Designing the feedback loop that lets the system ' +
  'notice its own silence is, I think, the most useful single idea I take out of this course.'],

['h2', 'Living as if we are the system'],
['p', 'The fourth element is the one I resisted longest, because it sounds like a slogan. What made it ' +
  'real was noticing where my decisions actually land. An alert threshold is not a parameter; it is a ' +
  'nurse’s queue at two in the morning and a patient who either is or is not contacted. A ' +
  'twenty-four hour battery is not a specification; it exists because somebody switched off a power ' +
  'strip before bed and the system went blind. A producibility decision about a radio module is a ' +
  'decision about whether the fleet survives a carrier shutting down a network in four years.'],
['p', 'The engineer is not outside the system looking in. I am one of its components, and so are the ' +
  'contract manufacturer, the carrier, the payer and the patient — which is exactly what made ' +
  'the acknowledged system-of-systems framing from Module 2 matter more than it first appeared. I ' +
  'cannot direct most of those parties. I can only design interfaces, agreements and feedback that let ' +
  'us act coherently without a single authority, which is a reasonable working definition of ' +
  'citizenship.'],

['h2', 'Where this leaves me'],
['p', 'I came in expecting to learn a process and I did: Kossiakoff’s lifecycle, trade studies with ' +
  'weights that come from pairwise comparison rather than opinion, risk expressed as likelihood against ' +
  'consequence, verification separated from validation. That framework is genuinely useful and I will ' +
  'use it. But the thing I will carry further is smaller and harder. **Most of the failures I studied ' +
  'this semester were not component failures.** They were boundaries drawn in the wrong place, ' +
  'requirements that could not be tested, languages that did not meet, and systems that could not ' +
  'perceive their own gaps. None of those are visible from inside a single discipline, which is why ' +
  'systems citizenship is a practice rather than a credential — and why I expect to be worse at it ' +
  'than I think I am, for some time yet.'],
]};
