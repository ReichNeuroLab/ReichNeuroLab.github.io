/* ==========================================================
   PEOPLE — edit this list to update the People page.
   ----------------------------------------------------------
   Every person uses the same fields (leave any of them "" to hide it):
     group:   "pi" | "staff" | "undergrad" | "alumni"
     name, role
     meta:    degree / major / class year (one short line)
     photo:   e.g. "images/people/name.jpg" (square works best). "" = blank photo slot
     honors:  list of awards, e.g. ["Goldwater Scholar"]
     projects: research project titles, one per entry (list as many or as few as needed)
     also:    other affiliation (optional)
   ========================================================== */

/* Poster/project titles used on more than one card (so they stay identical) */
const P = {
  RENEWAL: "Revisiting the renewal effect in contextual fear conditioning",
  EXTINCTION: "Modeling contextual fear extinction in adolescent rats",
  FEAR_2AG: "Effects of elevating 2-AG levels on hippocampal-dependent fear conditioning in male and female adolescent rats",
  LTP: "Sex differences in endocannabinoid-mediated synaptic plasticity in the adolescent rat hippocampus"
};

window.PEOPLE = [
  // ---------------- Principal Investigator ----------------
  {
    group: "pi",
    name: "Dr. Christian G. Reich",
    role: "Principal Investigator · Professor of Psychology (Behavioral Neuroscience)",
    photo: "https://www.ramapo.edu/sssw/wp-content/uploads/sites/16/2013/02/Reich-Christian.jpg",
    email: "creich@ramapo.edu",
    office: "Office G257 · (201) 684-7742",
    researchgate: "https://www.researchgate.net/profile/Christian-Reich",
    education: [
      "Ph.D., State University of New York",
      "M.A., State University of New York",
      "B.S., Elizabethtown College"
    ],
    bio: "Dr. Reich joined Ramapo College in 2007. Before coming to Ramapo he did research at the University of Maryland School of Medicine on hippocampal synaptic physiology and endocannabinoid signaling, including work that used optical tools to probe endocannabinoid signaling dynamics. At Ramapo he directs the Behavioral Neuroscience Lab, where his NIH-funded research examines how stress changes hippocampal endocannabinoid signaling and how these effects differ between males and females."
  },

  // ---------------- Lab staff & research assistants ----------------
  {
    group: "staff",
    name: "Daniel Mercado",
    role: "Research Assistant",
    meta: "B.S. Neuroscience, Ramapo College",
    photo: "images/people/daniel-mercado.jpg",
    projects: [
      "Effects of DSI duration on endocannabinoid-mediated suppression: sex differences in adolescent rats",
      P.LTP,
      P.FEAR_2AG,
      P.EXTINCTION
    ],
    also: "Full-time researcher, Paré Lab, Center for Molecular & Behavioral Neuroscience (CMBN), Rutgers University–Newark"
  },
  {
    group: "staff",
    name: "Arwa Adawi",
    role: "Lab Technician & Animal Handler",
    meta: "B.S. Neuroscience, Ramapo College",
    photo: "",
    projects: [P.RENEWAL, P.EXTINCTION]
  },
  {
    group: "staff",
    name: "Victor Flores",
    role: "Research Assistant",
    meta: "B.S. Neuroscience, Ramapo College",
    photo: "",
    projects: [
      "The planarian endocannabinoid system and reward learning",
      "Ex vivo electrophysiology of LTD in adolescent rats",
      P.RENEWAL,
      P.EXTINCTION
    ],
    also: "Researcher, Mena Lab, Center for Molecular & Behavioral Neuroscience (CMBN), Rutgers University–Newark"
  },

  // ---------------- Undergraduate researchers ----------------
  {
    group: "undergrad",
    name: "Franco Miyashiro",
    role: "Research Assistant · Behavior Study Lead",
    meta: "Senior, Neuroscience & Biochemistry double major",
    photo: "",
    honors: ["Barry Goldwater Scholar", "NJ Governor's STEM Scholar"],
    projects: [P.RENEWAL + " (lead)", P.EXTINCTION + " (lead)"]
  },
  {
    group: "undergrad",
    name: "Francesca Carrillo",
    role: "Research Assistant",
    meta: "Senior, Neuroscience & Biology double major",
    photo: "",
    projects: [P.RENEWAL, P.EXTINCTION]
  },
  {
    group: "undergrad",
    name: "Charbel Maroun",
    role: "Research Assistant",
    meta: "Senior, Psychology",
    photo: "",
    projects: [P.RENEWAL, P.EXTINCTION]
  },
  {
    group: "undergrad",
    name: "Emelda Phillip",
    role: "Research Assistant",
    meta: "",   // add major / class year when known
    photo: "",
    projects: [P.RENEWAL]
  },
  {
    group: "undergrad",
    name: "Mary Botros",
    role: "Research Assistant",
    meta: "",
    photo: "",
    projects: [P.RENEWAL]
  },
  {
    group: "undergrad",
    name: "Olivia Ha",
    role: "Research Assistant",
    meta: "",
    photo: "",
    projects: [P.RENEWAL]
  },

  // ---------------- Alumni (newest first) ----------------
  { group: "alumni", name: "Shubhashree Shahi", meta: "Class of 2026", photo: "",
    projects: [P.FEAR_2AG, P.EXTINCTION] },
  { group: "alumni", name: "Isabella Weeks", meta: "Class of 2026", photo: "",
    projects: [P.EXTINCTION] },
  { group: "alumni", name: "Victoria Smith", meta: "Class of 2025", photo: "",
    projects: [P.LTP, P.FEAR_2AG] },
  { group: "alumni", name: "Gabriela Petrova", meta: "Class of 2025", photo: "",
    projects: [P.LTP, P.FEAR_2AG] },
  { group: "alumni", name: "Katelyn Molina", meta: "Class of 2025", photo: "",
    projects: [P.FEAR_2AG] },
  { group: "alumni", name: "Nicholas Calhman", meta: "Class of 2025", photo: "",
    projects: [P.FEAR_2AG] },
  { group: "alumni", name: "Sidra Ballan", meta: "Class of 2025", photo: "",
    projects: [P.FEAR_2AG] },
  { group: "alumni", name: "Patricia Kalaidjian", meta: "Class of 2025", photo: "",
    projects: [P.FEAR_2AG] },
  { group: "alumni", name: "Numa Quraishi", meta: "Class of 2025", photo: "" },
  { group: "alumni", name: "Mohammed Oudah", meta: "Class of 2025", photo: "" }
];
