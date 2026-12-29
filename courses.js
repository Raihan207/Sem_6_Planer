const courses=[
 {
  "num": 1,
  "name": "Software Engineering",
  "code": "01CE0607",
  "units": [
   {
    "title": "Introduction and Software process models",
    "short": "Process models",
    "h": 8,
    "path": "01 - Software Engineering - 01CE0607/01 - Process models/Explanation.pdf",
    "q": "Why can a successful prototype still be unsafe to release?",
    "a": "It may demonstrate usability while skipping persistence, concurrency checks and failure handling."
   },
   {
    "title": "Project Management Concepts",
    "short": "Project planning",
    "h": 8,
    "path": "01 - Software Engineering - 01CE0607/02 - Project planning/Explanation.pdf",
    "q": "What happens if the API takes two extra days?",
    "a": "The API branch becomes 5 days. One day consumes its slack and the finish moves to day 8."
   },
   {
    "title": "Requirement Analysis and Design Concepts",
    "short": "Requirements and design",
    "h": 9,
    "path": "01 - Software Engineering - 01CE0607/03 - Requirements and design/Explanation.pdf",
    "q": "Why is 'the app should be easy' hard to verify?",
    "a": "No task, audience or success criterion is defined. Specify how many first-time users must complete a booking unaided."
   },
   {
    "title": "Coding and Testing",
    "short": "Coding and testing",
    "h": 7,
    "path": "01 - Software Engineering - 01CE0607/04 - Coding and testing/Explanation.pdf",
    "q": "Does executing every statement guarantee every branch was tested?",
    "a": "No. An if without an else can execute all statements while its false path remains untested."
   },
   {
    "title": "Software Quality Assurance and Maintenance",
    "short": "Quality and maintenance",
    "h": 8,
    "path": "01 - Software Engineering - 01CE0607/05 - Quality and maintenance/Explanation.pdf",
    "q": "How does reverse engineering help maintenance?",
    "a": "It recovers design and dependencies from existing code, allowing changes to be planned before rebuilding components."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0607-1.pdf",
  "folder": "01 - Software Engineering - 01CE0607"
 },
 {
  "num": 2,
  "name": "Mini Project",
  "code": "01CE0609",
  "units": [
   {
    "title": "Phase 1 - Project identification",
    "short": "Project identification",
    "h": 4,
    "path": "02 - Mini Project - 01CE0609/01 - Project identification/Explanation.pdf",
    "q": "What would make this proposal testable?",
    "a": "Define a task and target, such as finding an available kit within 30 seconds, then time representative users."
   },
   {
    "title": "Phase 2 - Requirements and prior work",
    "short": "Requirements and prior work",
    "h": 4,
    "path": "02 - Mini Project - 01CE0609/02 - Requirements and prior work/Explanation.pdf",
    "q": "What test demonstrates R1?",
    "a": "Submit two simultaneous requests for one remaining kit. Expect one success, one unavailable message and one reservation record."
   },
   {
    "title": "Phase 3 - Prototype validation",
    "short": "Prototype validation",
    "h": 4,
    "path": "02 - Mini Project - 01CE0609/03 - Prototype validation/Explanation.pdf",
    "q": "Can a paper prototype validate the simultaneous reservation rule?",
    "a": "It tests communication of the rule. A running data layer and concurrency test are needed to verify enforcement."
   },
   {
    "title": "Phase 4 - Implementation",
    "short": "Implementation",
    "h": 12,
    "path": "02 - Mini Project - 01CE0609/04 - Implementation/Explanation.pdf",
    "q": "What happens if logging a reservation fails after stock changes?",
    "a": "Rolling back both operations restores stock and avoids an unexplained missing kit."
   },
   {
    "title": "Phase 5 - Report and presentation",
    "short": "Report and presentation",
    "h": 4,
    "path": "02 - Mini Project - 01CE0609/05 - Report and presentation/Explanation.pdf",
    "q": "If 8 of 10 students finish unaided, what can you claim?",
    "a": "Report 80% observed success in this sample. Describe the two failures and avoid generalizing to every student."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0609-1.pdf",
  "folder": "02 - Mini Project - 01CE0609"
 },
 {
  "num": 3,
  "name": "Quantitative Aptitude and Verbal Ability",
  "code": "01CR0602",
  "units": [
   {
    "title": "(Quantitative Aptitude) - Data Interpretation",
    "short": "Data interpretation",
    "h": 4,
    "path": "03 - Quantitative Aptitude and Verbal Ability - 01CR0602/01 - Data interpretation/Explanation.pdf",
    "q": "A value rises from 80 to 100 and returns to 80. What are the two percentage changes?",
    "a": "The increase is 20/80 = 25%. The decrease is 20/100 = 20%. The denominators differ."
   },
   {
    "title": "Quantitative Aptitude - Geometry",
    "short": "Geometry",
    "h": 4,
    "path": "03 - Quantitative Aptitude and Verbal Ability - 01CR0602/02 - Geometry/Explanation.pdf",
    "q": "Similar triangles have side ratio 2 to 3. What is their area ratio?",
    "a": "Base and height both scale, so areas are in ratio 4 to 9."
   },
   {
    "title": "Verbal Ability - Module 1",
    "short": "Reading and reasoning",
    "h": 3,
    "path": "03 - Quantitative Aptitude and Verbal Ability - 01CR0602/03 - Reading and reasoning/Explanation.pdf",
    "q": "Does a fall in waiting after the desk opened prove causation?",
    "a": "No. A simultaneous drop in arrivals could explain it. Compare arrival rates and similar periods."
   },
   {
    "title": "Verbal Ability - Module 2",
    "short": "Grammar and logic",
    "h": 3,
    "path": "03 - Quantitative Aptitude and Verbal Ability - 01CR0602/04 - Grammar and logic/Explanation.pdf",
    "q": "All poets are writers. Some writers are teachers. Must some poets be teachers?",
    "a": "No. The teachers might all lie in the part of the writers group outside the poets."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CR0602-1.pdf",
  "folder": "03 - Quantitative Aptitude and Verbal Ability - 01CR0602"
 },
 {
  "num": 4,
  "name": "Machine Learning",
  "code": "01CE0617",
  "units": [
   {
    "title": "Introduction to ML",
    "short": "Learning paradigms",
    "h": 4,
    "path": "04 - Machine Learning - 01CE0617/01 - Learning paradigms/Explanation.pdf",
    "q": "Why split time-series data chronologically?",
    "a": "Training on later observations can leak future information into evaluation of earlier predictions."
   },
   {
    "title": "Supervised Learning",
    "short": "Classification",
    "h": 12,
    "path": "04 - Machine Learning - 01CE0617/02 - Classification/Explanation.pdf",
    "q": "Why can 99% accuracy hide complete failure?",
    "a": "If only 1% are positive, predicting negative for everyone achieves 99% accuracy with zero positive recall."
   },
   {
    "title": "Regression Techniques",
    "short": "Regression",
    "h": 12,
    "path": "04 - Machine Learning - 01CE0617/03 - Regression/Explanation.pdf",
    "q": "What does a negative test R squared indicate?",
    "a": "The predictions have more squared error than predicting the test-set mean on that evaluation set."
   },
   {
    "title": "Unsupervised Learning",
    "short": "Unsupervised methods",
    "h": 10,
    "path": "04 - Machine Learning - 01CE0617/04 - Unsupervised methods/Explanation.pdf",
    "q": "In 100 baskets, 40 contain tea and 30 contain both tea and milk. Find support and confidence for tea to milk.",
    "a": "Support is 30/100 = 30%. Confidence conditions on tea and equals 30/40 = 75%."
   },
   {
    "title": "Neural Network",
    "short": "Neural networks",
    "h": 7,
    "path": "04 - Machine Learning - 01CE0617/05 - Neural networks/Explanation.pdf",
    "q": "Why insert nonlinear activations between dense layers?",
    "a": "Composing only affine maps yields another affine map, regardless of depth."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0617-1.pdf",
  "folder": "04 - Machine Learning - 01CE0617"
 },
 {
  "num": 5,
  "name": "Theory of Computation",
  "code": "01CE1608",
  "units": [
   {
    "title": "Mathematical Theory and Regular Languages",
    "short": "Regular languages",
    "h": 5,
    "path": "05 - Theory of Computation - 01CE1608/01 - Regular languages/Explanation.pdf",
    "q": "Why must the proof handle every legal split?",
    "a": "The lemma guarantees existence of a suitable split. Rejecting one chosen split leaves other candidates open."
   },
   {
    "title": "Finite State Machine",
    "short": "Finite automata",
    "h": 10,
    "path": "05 - Theory of Computation - 01CE1608/02 - Finite automata/Explanation.pdf",
    "q": "Why can E and O never merge?",
    "a": "The empty suffix already distinguishes them because only E accepts."
   },
   {
    "title": "Context Free Grammar (CFG)",
    "short": "Context-free grammars",
    "h": 10,
    "path": "05 - Theory of Computation - 01CE1608/03 - Context-free grammars/Explanation.pdf",
    "q": "Why is E -> E+E or id ambiguous?",
    "a": "The string id+id+id admits both left and right grouping, giving different trees."
   },
   {
    "title": "Push Down Automata (PDA)",
    "short": "Pushdown automata",
    "h": 9,
    "path": "05 - Theory of Computation - 01CE1608/04 - Pushdown automata/Explanation.pdf",
    "q": "What happens on aabbb?",
    "a": "Two pushes support two pops. The third b finds no matching marker and the input is rejected."
   },
   {
    "title": "Turing machine and REL",
    "short": "Turing machines",
    "h": 8,
    "path": "05 - Theory of Computation - 01CE1608/05 - Turing machines/Explanation.pdf",
    "q": "Why does this procedure halt on a finite input?",
    "a": "Each successful round removes two unmarked symbols and each scan stops at a tape boundary marker or blank."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE1608-1.pdf",
  "folder": "05 - Theory of Computation - 01CE1608"
 },
 {
  "num": 6,
  "name": "Information and Network Security",
  "code": "01CE0619",
  "units": [
   {
    "title": "Conventional Encryption and Techniques",
    "short": "Symmetric encryption",
    "h": 12,
    "path": "06 - Information and Network Security - 01CE0619/01 - Symmetric encryption/Explanation.pdf",
    "q": "Does hiding a file inside an image establish who sent it?",
    "a": "No. Concealment alone provides no evidence of origin. Authentication is a separate requirement."
   },
   {
    "title": "Public Key Cryptography",
    "short": "Public keys",
    "h": 5,
    "path": "06 - Information and Network Security - 01CE0619/02 - Public keys/Explanation.pdf",
    "q": "Why use session keys for a large file?",
    "a": "Symmetric operations handle bulk data efficiently and session keys limit how much data shares the same working key."
   },
   {
    "title": "Message Authentication, Hash Functions and Cryptographic Hash Functions",
    "short": "Hashes and authentication",
    "h": 8,
    "path": "06 - Information and Network Security - 01CE0619/03 - Hashes and authentication/Explanation.pdf",
    "q": "Can every party who verifies a shared-key MAC also generate one?",
    "a": "Yes, when they hold the same secret. A MAC alone cannot distinguish which holder created it."
   },
   {
    "title": "Digital Signature",
    "short": "Digital signatures",
    "h": 6,
    "path": "06 - Information and Network Security - 01CE0619/04 - Digital signatures/Explanation.pdf",
    "q": "Why include a version in the signed content?",
    "a": "It binds the version to the file so the client can enforce its policy on outdated releases."
   },
   {
    "title": "Network Security",
    "short": "Network identity",
    "h": 6,
    "path": "06 - Information and Network Security - 01CE0619/05 - Network identity/Explanation.pdf",
    "q": "Why does clock synchronization matter for tickets?",
    "a": "Validity windows and timestamp checks depend on peers agreeing on time within allowed limits."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0619-1.pdf",
  "folder": "06 - Information and Network Security - 01CE0619"
 },
 {
  "num": 7,
  "name": "Internet of Things and Applications",
  "code": "01CE0620",
  "units": [
   {
    "title": "Introduction to Internet of Things",
    "short": "IoT architecture",
    "h": 6,
    "path": "07 - Internet of Things and Applications - 01CE0620/01 - IoT architecture/Explanation.pdf",
    "q": "Why keep urgent control near the device?",
    "a": "It avoids dependence on network latency and keeps basic behavior available during outages."
   },
   {
    "title": "Sensor and Actuators",
    "short": "Sensors and actuators",
    "h": 5,
    "path": "07 - Internet of Things and Applications - 01CE0620/02 - Sensors and actuators/Explanation.pdf",
    "q": "If repeated readings are almost identical but all 5 degrees high, what is wrong?",
    "a": "Precision is high but accuracy is poor. Check the calibration offset against a reference."
   },
   {
    "title": "Microcontroller, Microprocessor and their Interfacing",
    "short": "Controller interfaces",
    "h": 6,
    "path": "07 - Internet of Things and Applications - 01CE0620/03 - Controller interfaces/Explanation.pdf",
    "q": "Is a 25% duty cycle a constant analog voltage?",
    "a": "The output switches between levels and is high a quarter of each period. The load or filter determines its response."
   },
   {
    "title": "Protocols for IoT",
    "short": "IoT protocols",
    "h": 5,
    "path": "07 - Internet of Things and Applications - 01CE0620/04 - IoT protocols/Explanation.pdf",
    "q": "When would a request-response model fit better?",
    "a": "A controller that occasionally reads one device setting can request the resource on demand."
   },
   {
    "title": "IoT Security and Applications of IoT",
    "short": "Connected applications",
    "h": 6,
    "path": "07 - Internet of Things and Applications - 01CE0620/05 - Connected applications/Explanation.pdf",
    "q": "Why avoid showing the last value as a live measurement?",
    "a": "A stale normal reading can conceal an excursion. Show its age and mark the current state unknown."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0620-1.pdf",
  "folder": "07 - Internet of Things and Applications - 01CE0620"
 },
 {
  "num": 10,
  "name": "UI and UX Design",
  "code": "01CE0622",
  "units": [
   {
    "title": "Introduction to the UI and UX",
    "short": "UI and UX",
    "h": 3,
    "path": "10 - UI and UX Design - 01CE0622/01 - UI and UX/Explanation.pdf",
    "q": "What evidence would show that feedback helped?",
    "a": "Compare duplicate submissions, observed hesitation and correct recognition of saved status on the same task."
   },
   {
    "title": "The Design Challenge",
    "short": "Interface principles",
    "h": 5,
    "path": "10 - UI and UX Design - 01CE0622/02 - Interface principles/Explanation.pdf",
    "q": "Why is a red outline alone inadequate?",
    "a": "Some users cannot distinguish it and it gives no correction instructions. Add text associated with the field."
   },
   {
    "title": "User Research and Information Architecture",
    "short": "Research and information architecture",
    "h": 6,
    "path": "10 - UI and UX Design - 01CE0622/03 - Research and information architecture/Explanation.pdf",
    "q": "Why avoid asking 'Would this helpful feature save time?'",
    "a": "It suggests the desired answer. Ask about the last attempt and observe time and errors on a realistic task."
   },
   {
    "title": "Visual Design and Usability Testing",
    "short": "Visual design and usability",
    "h": 8,
    "path": "10 - UI and UX Design - 01CE0622/04 - Visual design and usability/Explanation.pdf",
    "q": "Why keep the task wording stable across rounds?",
    "a": "Changing the prompt may explain improved results, making the design change harder to evaluate."
   },
   {
    "title": "Practical Aspects of UI Design",
    "short": "Design workshop",
    "h": 6,
    "path": "10 - UI and UX Design - 01CE0622/05 - Design workshop/Explanation.pdf",
    "q": "How does a user flow differ from a storyboard?",
    "a": "A flow maps decisions and screens. A storyboard shows the person, setting and consequences of the interaction."
   }
  ],
  "url": "https://www.marwadiuniversity.ac.in/wp-content/uploads/2026/06/01CE0622-1.pdf",
  "folder": "10 - UI and UX Design - 01CE0622"
 }
]