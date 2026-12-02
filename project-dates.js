// Latest documented project-specific release, revision, or presentation.
// The linked source identifies what changed. Dates are intentionally month-only.
(() => {
  const update = (month, label, url) => ({month, label, url});
  const updates = {
    "air": update("2026-11", "Munich airport and German mobility benchmarks completed", "https://github.com/jtzach/air-passenger-LLM-PDM-study/commit/d132e1ce1c90f4fee7aa231001515e33a8a41fe6"),
    "api": update("2024-12", "Revised thesis preprint, version 2", "https://arxiv.org/abs/2412.13233v2"),
    "arcadi": update("2026-07", "My DIMVA conference photographs and paper", "https://www.linkedin.com/posts/ioannis-tzachristas-83a00522a_dimva2026-cybersecurity-llmsecurity-activity-7485122095681761280-JAUZ"),
    "bikeshare": update("2026-11", "Reference generation and data provenance documented", "https://github.com/jtzach/BikeshareGPT/commit/56daea52a8bbfc39792dfa02820680ea2bbc29f3"),
    "certified-geometry": update("2026-07", "ACL workshop paper published", "https://aclanthology.org/2026.bigpicture-main.1/"),
    "combinatorics": update("2026-06", "Interactive combinatorics exhibits published", "https://github.com/jtzach/Colourful-Combinatorics/commit/c27970325a6465be34b2beaf1413622e11f3738e"),
    "condroute": update("2026-06", "Routing benchmark supplement uploaded", "https://github.com/jtzach/CondRoute/commit/e4f26b1f4d3a00c7eb94fa18595a57f00c88da9a"),
    "discovery": update("2026-07", "ACL workshop paper published", "https://aclanthology.org/2026.bigpicture-main.2/"),
    "guided-surveys": update("2025-06", "hEART symposium presentation and paper", "https://transp-or.epfl.ch/heart/2025.php"),
    "management": update("2026-11", "Narrated management case study released", "https://github.com/jtzach/iatriko-athinon-management/commit/1b0b35fe8f1909805740fdc7bb22a3b94ee1acbd"),
    "mapf": update("2026-11", "My original MAPF project walkthrough published", "https://www.youtube.com/watch?v=pbYvVkHYmPo"),
    "math": update("2026-09", "Capacity-one preprint released", "https://arxiv.org/abs/2609.06050"),
    "math-blog": update("2018-06", "GeoGebra geometry constructions published", "https://mathjt.blogspot.com/2018/06/blog-post.html"),
    "matsim": update("2026-03", "Revised benchmark manuscript uploaded", "https://github.com/jtzach/MATSim-vs-GPT-Pro/commit/d79e381473600357836da13a9d2b6d9abd46d600"),
    "micom": update("2026-06", "MICOM talk recording published", "https://www.youtube.com/watch?v=Xp275fKjzlQ"),
    "mines": update("2022-11", "Java coursework documentation added", "https://github.com/jtzach/Minesweeper_Tzachristas_Ioannis_2022/commit/f829ad65e2db1888c4782da57eb0645e6cf14a56"),
    "mobility": update("2026-03", "Mobility journal article published", "https://doi.org/10.26599/COMMTR.2026.9640004"),
    "noem": update("2026-07", "SELVA workshop presentation at ACL", "https://selva-workshop.github.io/"),
    "optimization": update("2026-11", "FDSA and SPSA teaching lab released", "https://github.com/jtzach/FDSA-SPSA/commit/6517533ec806b66c952b39f138a177c716b0daf9"),
    "perses": update("2025-08", "AsiaCCS proceedings paper published", "https://doi.org/10.1145/3708821.3736189"),
    "probability": update("2026-11", "Standalone probability lab published", "https://github.com/jtzach/Probability-Lab/commit/f3332b4982e828ed4e72575845654521c2dc667d"),
    "puzzle": update("2026-06", "Olympiad practice application released", "https://github.com/jtzach/Puzzle-Arena-IMC-2026/commit/0e2dc15a15e25e2579cec4a2abccfd6a28b40103"),
    "retrofit": update("2026-06", "Aina Vila Pons’s original thesis defense recording", "https://www.youtube.com/watch?v=ERQTxU3a7ac"),
    "rhyme": update("2026-10", "Matched model evaluation and offline replay added", "https://github.com/jtzach/greek-rhyme-eval/commit/e9351c27d0a6eb7e4b67d2a1d929ac07f11d024a"),
    "sensor": update("2026-10", "HASCA workshop and SHL Challenge presentation", "https://hasca2026.hasc.jp/program/"),
    "sixt": update("2026-11", "My SIXT benchmark challenge brief", "https://github.com/preranaprakashnaik-alt/sixt-hackathon-2026/blob/095e8413f44ea26e87bf25fc99844cb98485dabb/Project_5/README.md"),
    "sparse": update("2026-08", "IEEE registered the proceedings paper’s DOI", "https://api.crossref.org/works/10.1109/ISIT62367.2026.11653946"),
    "trisection": update("2025-10", "Original geometry paper archived on Zenodo", "https://zenodo.org/records/17444603"),
    "virtue": update("2026-06", "VirtueMap study materials updated", "https://github.com/jtzach/Aristotle-Virtue-Map/commit/8a9539f434fa0ad74d4a2e4be9638a1f3bd52b20")
  };
  const formatter = new Intl.DateTimeFormat("en-GB", {month:"long", year:"numeric", timeZone:"UTC"});
  window.PROJECT_UPDATES = updates;
  window.projectUpdateLabel = id => {
    const record = updates[id];
    if (!record) return "";
    return "Latest update · " + formatter.format(new Date(record.month + "-01T00:00:00Z"));
  };
})();
