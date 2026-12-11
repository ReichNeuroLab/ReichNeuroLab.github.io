/* ==========================================================
   PUBLICATIONS & POSTERS — edit this list to update the page.
   ----------------------------------------------------------
   type:      "article" | "preprint" | "poster" | "talk"
   year/month: used for chronological sorting
   relevance: 1–5 (5 = most central to current lab work; used by "Most relevant")
   link:      URL or file path; clicking the entry opens it (DOI, PDF, poster image).
   image:     thumbnail path/URL (e.g. "posters/sfn-2025.jpg"). "" = automatic label.
   students:  true if Ramapo undergraduates were co-authors (shows a badge).
   Papers: PubMed search for Reich CG (Dec 2026). Posters: Ramapo College pages.
   ========================================================== */

window.PUBLICATIONS = [
  // ---------- Journal articles & preprints ----------
  {
    type: "preprint", year: 2026, month: 12, relevance: 5,
    title: "Sex differences in endocannabinoid-mediated synaptic plasticity in the adolescent rat hippocampus",
    authors: "Smith V.*, Mercado D.*, Petrova G., Reich C.G.  (*shared first authors)",
    venue: "Manuscript submitted for publication",
    link: "papers/submitted-manuscript.pdf",
    students: true, tags: ["sex differences", "LTP", "CB1", "2-AG", "AEA", "estrogen", "adolescence", "synaptic plasticity"]
  },
  {
    type: "article", year: 2020, month: 11, relevance: 5,
    title: "Sex differences in endocannabinoid modulation of rat CA1 dendritic neurotransmission",
    authors: "Ferraro A., Wig P., Boscarino J., Reich C.G.",
    venue: "Neurobiology of Stress, 13, 100283",
    link: "https://doi.org/10.1016/j.ynstr.2020.100283",
    students: false, tags: ["sex differences", "endocannabinoids", "CA1", "synaptic physiology"]
  },
  {
    type: "article", year: 2018, month: 3, relevance: 4,
    title: "A novel adolescent chronic social defeat model: reverse-Resident-Intruder Paradigm (rRIP) in male rats",
    authors: "Manz K.M., Levine W.A., Seckler J.C., Iskander A.N., Reich C.G.",
    venue: "Stress, 21(2), 169–178",
    link: "https://doi.org/10.1080/10253890.2017.1423285",
    students: true, tags: ["social defeat", "stress", "adolescence", "behavior"]
  },
  {
    type: "article", year: 2014, month: 7, relevance: 2,
    title: "Evidence of calcium-permeable AMPA receptors in dendritic spines of CA1 pyramidal neurons",
    authors: "Mattison H.A., Bagal A.A., Mohammadi M., Pulimood N.S., Reich C.G., Alger B.E., Kao J.P., Thompson S.M.",
    venue: "Journal of Neurophysiology, 112(2), 263–275",
    link: "https://doi.org/10.1152/jn.00578.2013",
    students: false, tags: ["AMPA receptors", "dendritic spines", "CA1"]
  },
  {
    type: "article", year: 2013, month: 12, relevance: 5,
    title: "Adolescent chronic mild stress alters hippocampal CB1 receptor-mediated excitatory neurotransmission and plasticity",
    authors: "Reich C.G., Mihalik G.R., Iskander A.N., Seckler J.C., Weiss M.S.",
    venue: "Neuroscience, 253, 444–454",
    link: "https://doi.org/10.1016/j.neuroscience.2013.08.066",
    students: true, tags: ["CB1", "stress", "plasticity", "LTP", "adolescence"]
  },
  {
    type: "article", year: 2013, month: 10, relevance: 4,
    title: "Cannabinoid modulation of chronic mild stress-induced selective enhancement of trace fear conditioning in adolescent rats",
    authors: "Reich C.G., Iskander A.N., Weiss M.S.",
    venue: "Journal of Psychopharmacology, 27(10), 947–955",
    link: "https://doi.org/10.1177/0269881113499207",
    students: false, tags: ["cannabinoids", "fear conditioning", "stress", "adolescence"]
  },
  {
    type: "article", year: 2009, month: 11, relevance: 4,
    title: "Differential effects of chronic unpredictable stress on hippocampal CB1 receptors in male and female rats",
    authors: "Reich C.G., Taylor M.E., McCarthy M.M.",
    venue: "Behavioural Brain Research, 203(2), 264–269",
    link: "https://doi.org/10.1016/j.bbr.2009.05.013",
    students: false, tags: ["CB1", "sex differences", "stress"]
  },
  {
    type: "article", year: 2008, month: 9, relevance: 3,
    title: "Endocannabinoid modulation of fear responses: learning and state-dependent performance effects",
    authors: "Reich C.G., Mohammadi M.H., Alger B.E.",
    venue: "Journal of Psychopharmacology, 22(7), 769–777",
    link: "https://doi.org/10.1177/0269881107083999",
    students: false, tags: ["endocannabinoids", "fear", "behavior"]
  },
  {
    type: "article", year: 2005, month: 12, relevance: 3,
    title: "Regulation of IPSP theta rhythm by muscarinic receptors and endocannabinoids in hippocampus",
    authors: "Reich C.G., Karson M.A., Karnup S.V., Jones L.M., Alger B.E.",
    venue: "Journal of Neurophysiology, 94(6), 4290–4299",
    link: "https://doi.org/10.1152/jn.00480.2005",
    students: false, tags: ["endocannabinoids", "theta", "inhibition", "hippocampus"]
  },
  {
    type: "article", year: 2005, month: 10, relevance: 3,
    title: "Endocannabinoid signaling dynamics probed with optical tools",
    authors: "Heinbockel T., Brager D.H., Reich C.G., Zhao J., Muralidharan S., Alger B.E., Kao J.P.",
    venue: "Journal of Neuroscience, 25(41), 9449–9459",
    link: "https://doi.org/10.1523/JNEUROSCI.2078-05.2005",
    students: false, tags: ["endocannabinoids", "optical", "uncaging", "DSI"]
  },
  {
    type: "article", year: 2004, month: 1, relevance: 2,
    title: "Novel form of LTD induced by transient, partial inhibition of the Na,K-pump in rat hippocampal CA1 cells",
    authors: "Reich C.G., Mason S.E., Alger B.E.",
    venue: "Journal of Neurophysiology, 91(1), 239–247",
    link: "https://doi.org/10.1152/jn.00722.2003",
    students: false, tags: ["LTD", "plasticity", "CA1"]
  },

  // ---------- Student posters ----------
  {
    type: "poster", year: 2026, month: 11, relevance: 5,
    title: "Revisiting the renewal effect in contextual fear conditioning",
    authors: "Miyashiro F., Maroun C., Adawi A., Flores V.S., Carrillo F., Phillip E., Botros M., Ha O., Reich C.G.",
    venue: "Neuroscience 2026 (Society for Neuroscience)",
    link: "images/posters/sfn-2026-renewal-miyashiro.webp",
    image: "images/posters/sfn-2026-renewal-miyashiro.webp",
    students: true, tags: ["renewal", "fear relapse", "contextual fear conditioning", "ACEA", "CB1", "sex differences", "behavior", "SfN"]
  },
  {
    type: "poster", year: 2026, month: 11, relevance: 3,
    title: "Testing different concentrations of WIN-55,212-2 on locomotion for a conditioned place preference assay in planarian flatworms",
    authors: "Flores V.S., Reich C.G.",
    venue: "Neuroscience 2026 (Society for Neuroscience) · PSTR 077",
    link: "images/posters/sfn-2026-planaria-win55-flores.pdf",
    image: "images/posters/sfn-2026-planaria-win55-flores.jpg",
    students: false, tags: ["planaria", "flatworm", "WIN-55,212-2", "CB1", "endocannabinoids", "locomotion", "conditioned place preference", "reward learning", "SfN"]
  },
  {
    type: "poster", year: 2026, month: 4, relevance: 3,   // [CONFIRM year + venue]
    title: "Sucrose-induced conditioned place preference shifts in Dugesia dorotocephala",
    authors: "Flores V.S., Reich C.G.",
    venue: "Ramapo College · McNair Scholars Program",
    link: "images/posters/planaria-sucrose-cpp-flores.pdf",
    image: "images/posters/planaria-sucrose-cpp-flores.jpg",
    students: true, tags: ["planaria", "planarian", "flatworm", "sucrose", "endocannabinoids", "conditioned place preference", "reward learning", "McNair"]
  },
  {
    type: "poster", year: 2026, month: 4, relevance: 5,   // [CONFIRM year + venue]
    title: "Modeling contextual fear extinction in adolescent rats",
    authors: "Miyashiro F., Maroun C., Flores V., Carrillo F., Adawi A., Weeks I., Shahi S., Mercado D., Reich C.G.",
    venue: "Ramapo College · McNair Scholars Program",
    link: "images/posters/fear-extinction-miyashiro.webp",
    image: "images/posters/fear-extinction-miyashiro.webp",
    students: true, tags: ["fear extinction", "renewal", "contextual fear conditioning", "sex differences", "JZL184", "behavior"]
  },
  {
    type: "poster", year: 2025, month: 11, relevance: 5,
    title: "Sex differences in endocannabinoid-mediated synaptic plasticity in the adolescent rat hippocampus",
    authors: "Mercado D., Smith V., Petrova G., Reich C.G.",
    venue: "Neuroscience 2025 (Society for Neuroscience), San Diego, CA · PSTR260.20",
    link: "images/posters/sfn-2025-mercado-poster.webp",
    image: "images/posters/sfn-2025-mercado-poster.webp",
    students: true, tags: ["sex differences", "LTP", "CB1", "2-AG", "AEA", "estrogen", "adolescence", "SfN"]
  },
  {
    type: "poster", year: 2024, month: 10, relevance: 5,   // [CONFIRM year]
    title: "Effects of elevating 2-AG levels on hippocampal-dependent fear conditioning in male and female adolescent rats",
    authors: "Shahi S., Molina K., Ballan S., Mercado D., Petrova G., Kalaidjian P., Smith V., Calhman N., Reich C.G.",
    venue: "Society for Neuroscience Annual Meeting · PSTR1322.04",
    link: "images/posters/sfn-2agfear-shahi.webp",
    image: "images/posters/sfn-2agfear-shahi.webp",
    students: true, tags: ["2-AG", "JZL184", "fear conditioning", "estrogen", "sex differences", "adolescence", "SfN"]
  },
  {
    type: "poster", year: 2011, month: 4, relevance: 4,
    title: "Chronic stress regulation of the endocannabinoid system: effects on hippocampal synaptic physiology",
    authors: "Mihalik G. (faculty mentor: Reich C.G.)",
    venue: "Psychology Student Research Symposium, Ramapo College",
    link: "",
    students: true, tags: ["stress", "endocannabinoids", "synaptic physiology"]
  },
  {
    type: "poster", year: 2011, month: 4, relevance: 3,
    title: "Effects of chronic social defeat on hippocampal-dependent fear conditioning in adolescent rats",
    authors: "Levine W. (faculty mentor: Reich C.G.)",
    venue: "Psychology Student Research Symposium, Ramapo College",
    link: "",
    students: true, tags: ["social defeat", "fear conditioning", "adolescence"]
  },
  {
    type: "poster", year: 2011, month: 4, relevance: 2,
    title: "Investigating perceived-sixty-second accuracy in relation to temperature stress",
    authors: "Fried M. (faculty mentor: Reich C.G.)",
    venue: "Psychology Student Research Symposium, Ramapo College",
    link: "",
    students: true, tags: ["stress", "timing"]
  }
];
