const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '14', name: 'Eiffel Excellence Scholarship', amount: '€1,181/mo + Flights', amountValue: 14172,
    description: 'Prestigious French government scholarship to attract top foreign students for Master\\'s and PhD programs.',
    deadline: '2025-01-10', requiredDocs: ['Academic Excellence Proof', 'Motivation Letter', 'Language Certificate'],
    previousWinners: 350, acceptanceRate: 6, eligibility: 'maybe', matchPercent: 40,
    country: 'France',
    eligibleUniversities: ['Sciences Po', 'Sorbonne', 'Ecole Polytechnique', 'All French Universities'],
    eligibleCourses: ['Engineering', 'Management', 'Law', 'Political Science'],
    financialBreakdown: [
      { label: 'Monthly Allowance', amount: '€1,181/mo', type: 'monthly' },
      { label: 'International Return Flight', amount: 'Covered', type: 'upfront' },
      { label: 'Health Insurance', amount: 'Campus France Coverage', type: 'waiver' }
    ],
    consultantSecret: 'You CANNOT apply for the Eiffel Scholarship directly. Your chosen French university must nominate you. If you apply to two different French universities and they BOTH nominate you for the Eiffel Scholarship, you will be instantly disqualified! Pick one university to back you.',
    applicationSteps: [
      { step: 1, title: 'Apply to a French University', description: 'Apply early (Oct/Nov) and explicitly tell the admissions office you want to be nominated for Eiffel.' },
      { step: 2, title: 'University Nomination', description: 'The university reviews your profile and submits the application to Campus France on your behalf.' },
      { step: 3, title: 'Campus France Evaluation', description: 'Jury evaluates based purely on academic excellence (top 10% of class minimum).' }
    ],
    documentChecklist: [
      { name: 'Transcripts & Ranking', consultantTip: 'If your university does not provide a ranking, get a signed letter from the Dean stating you are in the top X% of your cohort. This is crucial for Eiffel.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Contact French universities for nomination' },
      { date: 'January 10', event: 'Campus France Deadline' },
      { date: 'April', event: 'Results published' }
    ],
    maintenanceRules: ['Must maintain full-time enrollment.'],
    disbursementMethod: 'Managed by Campus France via a French bank account.'
  },
  {
    id: '15', name: 'Knight-Hennessy Scholars', amount: 'Full Ride to Stanford', amountValue: 90000,
    description: 'A fully endowed graduate fellowship at Stanford University aiming to develop a multidisciplinary community of global leaders.',
    deadline: '2024-10-09 (Reopens Summer 2025)', requiredDocs: ['Stanford Grad Application', 'KHS Application', 'Video Story'],
    previousWinners: 90, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'USA',
    eligibleUniversities: ['Stanford University'],
    eligibleCourses: ['All Graduate Degrees (JD, MA, MBA, MD, MFA, MS, PhD)'],
    financialBreakdown: [
      { label: 'Tuition & Fees', amount: 'Full Coverage', type: 'waiver' },
      { label: 'Living & Academic Stipend', amount: '~$40,000/yr', type: 'upfront' },
      { label: 'Travel Ticket', amount: '1 Annual Trip Home', type: 'upfront' }
    ],
    consultantSecret: 'You must submit TWO separate applications: one to the specific Stanford degree program, and one to Knight-Hennessy. If Stanford rejects your degree application, your KHS application is automatically dead. The KHS "Video Story" (where you teach the committee something in 2 minutes) is where most applicants fail by being too academic instead of showing personality.',
    applicationSteps: [
      { step: 1, title: 'Apply to KHS', description: 'Submit the separate Knight-Hennessy application by October.' },
      { step: 2, title: 'Apply to Stanford Degree', description: 'Submit the standard graduate application to your chosen department.' },
      { step: 3, title: 'Immersion Weekend', description: 'Finalists are invited to Stanford for an intense weekend of interviews and group activities.' }
    ],
    documentChecklist: [
      { name: 'Connect the Dots Essay', consultantTip: 'They want to know exactly how your past experiences connect to your future goals of driving global change.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'KHS Deadline' },
      { date: 'January', event: 'Finalist Notifications' },
      { date: 'March', event: 'Immersion Weekend' }
    ],
    maintenanceRules: ['Must remain in good academic standing and participate in KHS leadership programming.'],
    disbursementMethod: 'Administered by Stanford University Financial Aid Office.'
  },
  {
    id: '16', name: 'MEXT Scholarship (Monbukagakusho)', amount: '¥144,000/mo + Flights', amountValue: 12000,
    description: 'Funded by the Japanese Government for international students. Covers everything and requires no prior Japanese language skills.',
    deadline: '2025-05-30 (Embassy Track)', requiredDocs: ['Research Proposal', 'Medical Certificate', 'Field of Study form'],
    previousWinners: 5000, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 35,
    country: 'Japan',
    eligibleUniversities: ['University of Tokyo', 'Kyoto University', 'Osaka University', 'Tohoku University'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Undergraduate (Separate Track)'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '¥144,000/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Airfare', amount: 'Round-trip covered', type: 'upfront' }
    ],
    consultantSecret: 'The "Embassy Track" requires you to pass written exams at the Japanese Embassy in your home country (English and sometimes Japanese/Math). If you pass, you get a "Preliminary Certificate" and MUST contact Japanese professors to secure a Letter of Provisional Acceptance. Do NOT mass email professors before passing the embassy stage.',
    applicationSteps: [
      { step: 1, title: 'Embassy Application', description: 'Submit hard copies of documents to your local Japanese embassy.' },
      { step: 2, title: 'Written Exams & Interview', description: 'Take exams at the embassy. Past papers are available online.' },
      { step: 3, title: 'Contact Universities', description: 'If you pass, contact professors to get maximum 2 Letters of Provisional Acceptance.' }
    ],
    documentChecklist: [
      { name: 'Placement Preference Form', consultantTip: 'You must list 3 universities. Pick at least one lower-ranked National University to maximize chances.', isMandatory: true },
      { name: 'Research Plan', consultantTip: 'Japanese professors love highly detailed methodology. Do not be vague.', isMandatory: true }
    ],
    timeline: [
      { date: 'May', event: 'Application opens at Embassy' },
      { date: 'June/July', event: 'Exams and Interviews' },
      { date: 'August', event: 'Contact Japanese Universities' },
      { date: 'April or October (Next Year)', event: 'Arrival in Japan' }
    ],
    maintenanceRules: ['Must pass a mandatory 6-month Japanese language preparatory course upon arrival.'],
    disbursementMethod: 'Paid monthly via Japan Post Bank (Yucho).'
  },
  {
    id: '17', name: 'Commonwealth Master’s Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 30000,
    description: 'For candidates from eligible lower and upper middle income Commonwealth countries to study in the UK.',
    deadline: '2024-10-15 (Reopens Sept 2025)', requiredDocs: ['Nominating Agency Proof', 'References', 'Transcripts'],
    previousWinners: 800, acceptanceRate: 4, eligibility: 'maybe', matchPercent: 20,
    country: 'UK',
    eligibleUniversities: ['All UK Universities participating in the scheme'],
    eligibleCourses: ['Science & Tech', 'Health Systems', 'Global Prosperity', 'Peace & Governance'],
    financialBreakdown: [
      { label: 'Stipend', amount: '£1,347/mo (£1,652 in London)', type: 'monthly' },
      { label: 'Tuition', amount: 'Full Waiver', type: 'waiver' },
      { label: 'Warm Clothing Allowance', amount: 'Once upon arrival', type: 'upfront' }
    ],
    consultantSecret: 'You must apply through a Nominating Agency in your home country (e.g., the Ministry of Education) OR selected NGOs. They act as gatekeepers. If your country\\'s agency doesn\\'t nominate you, the UK commission won\\'t even see your application.',
    applicationSteps: [
      { step: 1, title: 'Check Agency Deadlines', description: 'Your national nominating agency may have a deadline WEEKS before the official UK portal deadline.' },
      { step: 2, title: 'Apply to UK Portal', description: 'Submit the application on the CSC system.' },
      { step: 3, title: 'Apply to Universities', description: 'Secure admission to UK universities simultaneously.' }
    ],
    documentChecklist: [
      { name: 'Development Impact Essay', consultantTip: 'You must map your study strictly to the UN Sustainable Development Goals (SDGs).', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Portal Opens' },
      { date: 'October', event: 'Portal Closes' },
      { date: 'March', event: 'Nominations Sent to UK' }
    ],
    maintenanceRules: ['Must return to your home country immediately after the scholarship ends.'],
    disbursementMethod: 'Directly to a UK bank account.'
  },
  {
    id: '18', name: 'Swedish Institute Scholarships (SISGP)', amount: 'SEK 12,000/mo', amountValue: 15000,
    description: 'Aimed at global professionals to pursue a Master\\'s in Sweden and become future leaders.',
    deadline: '2025-02-28', requiredDocs: ['Proof of Work Experience', 'CV', 'Motivation Letter'],
    previousWinners: 300, acceptanceRate: 6, eligibility: 'maybe', matchPercent: 45,
    country: 'Sweden',
    eligibleUniversities: ['KTH', 'Chalmers', 'Lund', 'Uppsala', 'Karolinska'],
    eligibleCourses: ['Engineering', 'Sustainability', 'Public Health', 'IT'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'SEK 12,000/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship requires exactly 3,000 hours of documented work experience prior to the application deadline. Internships count, but you MUST use the strict Swedish Institute Work Experience Form signed and stamped by your employer. Custom letters are instantly rejected.',
    applicationSteps: [
      { step: 1, title: 'Apply via UniversityAdmissions.se', description: 'Submit your master application and pay the application fee by mid-January.' },
      { step: 2, title: 'Apply to SISGP', description: 'Apply for the scholarship in February using your university application number.' }
    ],
    documentChecklist: [
      { name: 'SI Work Experience Form', consultantTip: 'Mandatory template. Get HR to stamp and sign it physically.', isMandatory: true },
      { name: 'SI Reference Form', consultantTip: 'Must use the official template. One academic, one professional.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 15', event: 'University Application Deadline' },
      { date: 'February', event: 'SI Scholarship Portal Open' },
      { date: 'April', event: 'Admissions & Scholarship Results' }
    ],
    maintenanceRules: ['Maintain academic progress.'],
    disbursementMethod: 'Paid into a Swedish bank account via the university.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected additional global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
