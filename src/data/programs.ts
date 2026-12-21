// One source of truth for every program. The program pages and the compare page both read from here.
// Every fact should come from an official page listed in `sources`. Use `null` when a fact is unknown;
// the site shows it as "Not published — ask the program office" instead of guessing.

export interface Source {
  label: string;
  url: string;
}

export interface Program {
  slug: string;
  name: string;
  shortName: string;
  kind: "Joint degree" | "Master's degree" | "Undergraduate initiative";
  runBy: string;
  tagline: string;
  /** Facts shown on the compare page, one per row. */
  facts: {
    award: string;
    length: string;
    whoFor: string;
    eligibility: string;
    csFit: string;
    howToApply: string;
    deadlines: string | null;
    tests: string | null;
    cost: string | null;
    structure: string;
    contact: string | null;
  };
  /** Longer notes for the program's own page. */
  details: { heading: string; items: string[] }[];
  caveats: string[];
  sources: Source[];
  isDraft?: boolean;
}

export const programs: Program[] = [
  {
    slug: "mba-ms",
    name: "MBA/MS in Computer Science",
    shortName: "MBA/MS",
    kind: "Joint degree",
    runBy: "Yale SOM with the Yale School of Engineering & Applied Science (SEAS)",
    tagline:
      "Earn an MBA and an MS in Computer Science together in two years, the same time as the MBA alone.",
    facts: {
      award: "MBA (Yale SOM) and MS (Yale Graduate School of Arts & Sciences, through SEAS)",
      length: "2 years, the same as the MBA alone",
      whoFor:
        "People who want to combine advanced technical expertise with management and leadership skills, for careers where technology and business meet.",
      eligibility:
        "Admission to both programs, separately. For Computer Science, admitted students typically have an undergraduate degree in CS or equivalent.",
      csFit:
        "Computer Science is one of six MS fields (with Applied Physics, Biomedical, Chemical & Environmental, Electrical & Computer, and Mechanical Engineering).",
      howToApply:
        "Apply to the SOM MBA and to the MS (through the Graduate School of Arts & Sciences), noting the joint program in the application. Apply to both at once, or to the MS during your first MBA year.",
      deadlines: null,
      tests: "GRE score required for the MS application",
      cost: null,
      structure:
        "Year 1: the full first year of the MBA, including the core curriculum. Year 2: the MS requirements. Both degrees are awarded at the end of year 2.",
      contact: "Yale School of Management, Edward P. Evans Hall, 165 Whitney Avenue, New Haven, CT 06511",
    },
    details: [
      {
        heading: "How the two years work",
        items: [
          "Complete the first year of the MBA program, including the MBA core curriculum.",
          "Complete the MS requirements during the second year.",
          "Both degrees are awarded together at the end of the two years.",
        ],
      },
      {
        heading: "Admissions",
        items: [
          "You must apply to and be admitted by both programs independently, and indicate in your applications that you are applying to the joint program.",
          "You can apply to both programs at the same time, or apply to the MS during your first year in the SOM MBA.",
          "The MS application goes through the Yale Graduate School of Arts & Sciences and requires a GRE score.",
          "Applicants typically hold an undergraduate degree that prepares them for graduate-level coursework. For Computer Science, that usually means a CS degree or equivalent.",
        ],
      },
    ],
    caveats: [
      "The program page does not list deadlines, tuition or funding. See the MBA and GSAS admissions pages.",
      "The page does not say whether current Yale College students can apply directly.",
    ],
    sources: [
      {
        label: "MBA/MS through SEAS (Yale SOM)",
        url: "https://som.yale.edu/programs/joint-degrees/mbams-through-yale-school-engineering-and-applied-science",
      },
      { label: "MBA admissions (Yale SOM)", url: "https://som.yale.edu/programs/mba/admissions" },
      {
        label: "MS application process (Yale GSAS)",
        url: "https://gsas.yale.edu/admissions/phdmasters-application-process",
      },
    ],
  },
  {
    slug: "technology-management",
    name: "Master's in Technology Management",
    shortName: "Tech Management",
    kind: "Master's degree",
    runBy: "Yale SOM",
    tagline:
      "A one-year master's at Yale SOM built for Yale College engineering students who want management, entrepreneurship and product skills.",
    facts: {
      award: "Master of Management Studies (MMS) in Technology Management, Yale SOM",
      length: "1 academic year, after a required summer internship",
      whoFor:
        "Students who want skills and knowledge in innovation, entrepreneurship and technology, grounded in both engineering and management.",
      eligibility:
        "Yale College engineering students, and other Yale College students with enough preparation for advanced engineering courses, who are graduating this year or graduated in the previous three years.",
      csFit:
        "The program pages do not mention Computer Science majors specifically. CS students should confirm eligibility with the admissions office.",
      howToApply:
        "Online application with transcripts, two recommendations (one academic from Yale, one professional), a one-page résumé and four short essays (100 words or less each).",
      deadlines: "2026–27 cycle: Round 1 by December 21, 2026; Round 2 by March 31, 2027",
      tests: "GMAT or GRE optional",
      cost: "Tuition and fees $91,400 for 2026–27; estimated total budget $128,976 including living costs",
      structure:
        "36 units (a full-semester course is 4 units): 14 units of required courses, 14 units of pre-approved SOM electives, and 8 units (two courses) of graduate SEAS electives.",
      contact: "techms@yale.edu",
    },
    details: [
      {
        heading: "Curriculum",
        items: [
          "A required internship in the summer before the academic year.",
          "Required courses (14 units): MGT 820 Innovator, MGT 502 Foundations of Accounting and Valuation, MGT 505 Introduction to Marketing, and a new SEAS course on advanced theories and application of design.",
          "Pre-approved SOM electives (14 units) in four areas: Entrepreneurship, Managerial Skills, Innovation and Technology. You can petition the program director to count other electives.",
          "Two graduate-level SEAS courses (8 units).",
          "The program director approves each student's course selection.",
        ],
      },
      {
        heading: "Admissions (2026–27 cycle)",
        items: [
          "Round 1: apply by December 21, 2026; decision by February 1, 2027; enrollment deadline March 1, 2027.",
          "Round 2: apply by March 31, 2027; decision by April 30, 2027; enrollment deadline May 30, 2027.",
          "Transcripts from all programs (unofficial ones are fine for the application).",
          "Two recommenders: one academic recommender from Yale, one professional. Letters must come from professional email addresses.",
          "A one-page résumé and four required essays of 100 words or less.",
          "The GMAT or GRE is optional.",
        ],
      },
      {
        heading: "About the program",
        items: ["Launched in Fall 2024.", "Cohorts of fewer than 10 students.", "Program director: Kyle Jensen."],
      },
    ],
    caveats: [
      "The program pages say dates are subject to change.",
      "Whether Computer Science majors count as engineering students is not stated. Ask techms@yale.edu.",
    ],
    sources: [
      { label: "Master's in Technology Management (Yale SOM)", url: "https://som.yale.edu/programs/masters-technology-management" },
      {
        label: "Curriculum",
        url: "https://som.yale.edu/programs/masters-technology-management/curriculum",
      },
      { label: "Admissions", url: "https://som.yale.edu/programs/masters-technology-management/admissions" },
      {
        label: "Cost information",
        url: "https://som.yale.edu/programs/masters-technology-management/affording-your-mms/mms-cost-information",
      },
      { label: "Contact", url: "https://som.yale.edu/programs/masters-technology-management/contact" },
    ],
  },
  {
    slug: "senior-projects",
    name: "Alumni-Mentored CS Senior Projects",
    shortName: "Senior Projects",
    kind: "Undergraduate initiative",
    runBy: "Yale Computer Science (TODO: confirm who runs the initiative)",
    tagline:
      "CS seniors work on a project shaped and guided by Yale alumni from industry, alongside their faculty advisor.",
    isDraft: true,
    facts: {
      award: "Counts as the CS senior project (TODO: confirm, e.g. CPSC 4900)",
      length: "TODO: one semester or the full senior year?",
      whoFor: "TODO: CS majors in their senior year who want a project with real-world scope and an industry mentor.",
      eligibility: "TODO: who can join (CS majors only? joint majors? Yale SOM students on the team?)",
      csFit: "Built for Computer Science majors.",
      howToApply: "TODO: how students sign up and how they are matched with alumni mentors.",
      deadlines: "TODO: key dates for students and mentors",
      tests: "None",
      cost: "None beyond regular tuition",
      structure:
        "TODO: describe the format. The CS senior project's official advisor must be Yale CS faculty, so alumni act as mentors alongside a faculty advisor.",
      contact: "TODO: who to contact",
    },
    details: [],
    caveats: [
      "This initiative's details are still being written. Everything marked TODO needs to be filled in.",
    ],
    sources: [{ label: "CPSC 4900 Senior Project rules (Yale CS)", url: "https://dus.cs.yale.edu/490.html" }],
  },
];

export const getProgram = (slug: string) => {
  const p = programs.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown program: ${slug}`);
  return p;
};
