export interface ExchangeProgram {
  id: string;
  name: string;
  provider: string;
  country: string;
  duration: string;
  funding: string;
  stipend: string;
  deadline: string;
  eligibility: string[];
  description: string;
  consultantSecret: string;
  applicationSteps: { step: number; title: string; description: string }[];
}

export const exchangePrograms: ExchangeProgram[] = [
  {
    id: "global-ugrad",
    name: "Global UGRAD Program",
    provider: "U.S. Department of State",
    country: "USA",
    duration: "1 Semester",
    funding: "Fully Funded",
    stipend: "Monthly stipend + Health Insurance + Travel",
    deadline: "December 15",
    eligibility: ["Undergraduate students", "18-24 years old", "1 semester remaining after return"],
    description: "The Global Undergraduate Exchange Program provides a scholarship for one semester of non-degree academic study at a U.S. college or university.",
    consultantSecret: "The selection committee looks heavily for community service. If you don't have volunteer experience, start now. They want cultural ambassadors, not just 4.0 GPA students. Emphasize how you will share your culture in the US and what you will bring back.",
    applicationSteps: [
      { step: 1, title: "Online Application", description: "Submit transcripts, 2 LORs, and personal essay." },
      { step: 2, title: "Interview", description: "In-person or virtual interview with the US Embassy." },
      { step: 3, title: "TOEFL Exam", description: "If selected as a finalist, the program pays for your TOEFL." }
    ]
  },
  {
    id: "erasmus-mundus-exchange",
    name: "Erasmus+ Short-Term Mobility",
    provider: "European Union",
    country: "Europe (Multiple)",
    duration: "3-12 Months",
    funding: "Fully Funded",
    stipend: "€800 - €1,200/month + Travel grant",
    deadline: "Varies by Home University",
    eligibility: ["Enrolled in a partner university", "Good academic standing"],
    description: "Allows students to study at a partner university in Europe. Credits earned are transferred back to the home university.",
    consultantSecret: "To get selected, you must prove that the host university offers specific courses that your home university doesn't. Write your motivation letter explaining how their specific lab/professor aligns with your thesis.",
    applicationSteps: [
      { step: 1, title: "Internal Nomination", description: "Apply through your home university's international office." },
      { step: 2, title: "Host Application", description: "Submit Learning Agreement and motivation letter to host." },
      { step: 3, title: "Grant Agreement", description: "Sign the Erasmus grant agreement before departure." }
    ]
  },
  {
    id: "susi",
    name: "Study of the U.S. Institutes (SUSI)",
    provider: "U.S. Department of State",
    country: "USA",
    duration: "5-6 Weeks",
    funding: "Fully Funded",
    stipend: "All costs covered + Small incidentals stipend",
    deadline: "January",
    eligibility: ["Undergraduate", "18-25 years old", "Demonstrated leadership"],
    description: "Intensive short-term academic programs whose purpose is to provide undergraduate student leaders with a deeper understanding of the United States.",
    consultantSecret: "SUSI is entirely about leadership and niche topics (e.g., Women's Leadership, Civic Engagement). Your essays must tell a story of a specific problem in your community that you want to solve using the knowledge gained from this program.",
    applicationSteps: [
      { step: 1, title: "Embassy Application", description: "Apply directly through the US Embassy in your country." },
      { step: 2, title: "Interview", description: "Panel interview focusing on your leadership potential." },
      { step: 3, title: "Placement", description: "Placed at a specific US university based on your institute theme." }
    ]
  },
  {
    id: "daad-rise",
    name: "DAAD RISE Worldwide",
    provider: "DAAD Germany",
    country: "Germany",
    duration: "1.5 to 3 Months (Summer)",
    funding: "Fully Funded",
    stipend: "€934/month + Health Insurance + Travel allowance",
    deadline: "December 15",
    eligibility: ["Undergrad in Biology, Chemistry, Physics, Earth Sciences, Engineering", "Completed 2 years of degree"],
    description: "Offers summer research internships in Germany for undergraduate students from North America, UK, and Ireland.",
    consultantSecret: "You don't need to speak German! The key is to directly email the PhD student whose project you are applying for *before* submitting the application. Express genuine interest in their specific research niche.",
    applicationSteps: [
      { step: 1, title: "Database Registration", description: "Register on the RISE portal to view internship offers." },
      { step: 2, title: "Application", description: "Submit CV, motivation letter, and university transcript." },
      { step: 3, title: "Matching", description: "PhD supervisors rank applicants, DAAD makes the final match." }
    ]
  },
  {
    id: "mitacs",
    name: "Mitacs Globalink Research Internship",
    provider: "Mitacs Canada",
    country: "Canada",
    duration: "12 Weeks (Summer)",
    funding: "Fully Funded",
    stipend: "Airfare, housing, living stipend, medical insurance",
    deadline: "September",
    eligibility: ["Undergraduate", "1-3 semesters remaining", "Specific partner countries (e.g., India, Brazil, China)"],
    description: "A competitive initiative for international undergraduates to participate in a 12-week research internship under the supervision of Canadian university faculty members.",
    consultantSecret: "Reach out to the Canadian professor before the deadline. If they know your name when evaluating the Mitacs pile, your chances go up by 80%. Highlight any coding or data analysis skills, as these are highly valued in research.",
    applicationSteps: [
      { step: 1, title: "Project Selection", description: "Select up to 7 research projects from the Mitacs database." },
      { step: 2, title: "Application Submission", description: "Submit transcripts, CV, and reference letter." },
      { step: 3, title: "Professor Interviews", description: "Shortlisted candidates are interviewed by the host professors." }
    ]
  }
];
