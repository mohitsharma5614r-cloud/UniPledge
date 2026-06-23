const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '24', name: 'Global Korea Scholarship (GKS)', amount: '₩1,000,000/mo + Flights', amountValue: 15000,
    description: 'South Korean government scholarship for international students. Covers full tuition, language training, and living expenses.',
    deadline: '2025-03-15 (Embassy Track)', requiredDocs: ['Apostilled Transcripts', 'Personal Statement', 'Study Plan'],
    previousWinners: 1300, acceptanceRate: 12, eligibility: 'eligible', matchPercent: 86,
    country: 'South Korea',
    eligibleUniversities: ['Seoul National University', 'KAIST', 'Korea University', 'Yonsei University', 'Many regional universities'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Undergraduate'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: '₩1,000,000/mo', type: 'monthly' },
      { label: 'Language Training', amount: 'Fully Covered (1 Year)', type: 'waiver' },
      { label: 'Airfare', amount: 'Round-trip covered', type: 'upfront' }
    ],
    consultantSecret: 'GKS has two tracks: Embassy and University. The Embassy track lets you pick 3 universities, but is brutally competitive. The University track forces you to pick ONE university, but if you choose a regional (non-Seoul) university, your chances of winning skyrocket because the government is actively trying to populate regional tech hubs.',
    applicationSteps: [
      { step: 1, title: 'Choose Track', description: 'Decide between Embassy Track (March) or University Track (April).' },
      { step: 2, title: 'Apostille Documents', description: 'Every single academic document must be apostilled or consular legalized. No exceptions.' },
      { step: 3, title: 'Submit Application', description: 'Submit physical hard copies to the Embassy or directly to the Korean university.' }
    ],
    documentChecklist: [
      { name: 'Study Plan', consultantTip: 'Koreans value extreme detail. Your study plan must outline your exact academic goals, month by month, and your post-graduation career path.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Guidelines Released' },
      { date: 'March', event: 'Embassy Track Deadline' },
      { date: 'April', event: 'University Track Deadline' }
    ],
    maintenanceRules: ['Must pass TOPIK Level 3 after 1 year of language training to begin your actual degree.'],
    disbursementMethod: 'Paid monthly to a Korean bank account (e.g., Woori, Hana).'
  },
  {
    id: '25', name: 'SINGA (Singapore Intl. Graduate Award)', amount: 'S$2,200/mo', amountValue: 20000,
    description: 'Fully funded PhD scholarship for international students doing research in Science and Engineering in Singapore.',
    deadline: '2024-12-01 (Reopens June 2025)', requiredDocs: ['2 LORs', 'Transcripts', 'GRE (Optional but recommended)'],
    previousWinners: 240, acceptanceRate: 8, eligibility: 'eligible', matchPercent: 82,
    country: 'Singapore',
    eligibleUniversities: ['A*STAR', 'NUS', 'NTU', 'SUTD', 'SMU'],
    eligibleCourses: ['Biomedical Sciences', 'Computing', 'Engineering', 'Physical Sciences'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'S$2,200 (S$2,700 after passing qualifier)', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Subsidy (4 Years)', type: 'waiver' },
      { label: 'Settling-in Allowance', amount: 'S$1,000', type: 'upfront' }
    ],
    consultantSecret: 'While GRE is "optional", almost all Indian/Chinese successful applicants have a 320+ GRE score. The real secret is A*STAR. If you align your research proposal precisely with an A*STAR Research Institute\\'s ongoing projects and mention specific A*STAR supervisors, your application gets fast-tracked.',
    applicationSteps: [
      { step: 1, title: 'Browse A*STAR Supervisors', description: 'Find a supervisor whose research perfectly matches yours.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the SINGA portal.' },
      { step: 3, title: 'Interview', description: 'Technical and panel interviews are notoriously rigorous. Prepare to defend every line of your research proposal.' }
    ],
    documentChecklist: [
      { name: 'Bachelor/Master Transcripts', consultantTip: 'Must be officially translated to English.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'January Intake Application Opens' },
      { date: 'December', event: 'August Intake Application Opens' },
      { date: '2 Months After', event: 'Shortlisting & Interviews' }
    ],
    maintenanceRules: ['Must pass the PhD Qualifying Exam (QE) within 18 months to keep the scholarship and increase the stipend.'],
    disbursementMethod: 'Paid monthly.'
  },
  {
    id: '26', name: 'Gates Cambridge Scholarship', amount: 'Full Ride (Tuition + £20,000/yr)', amountValue: 65000,
    description: 'Bill & Melinda Gates Foundation scholarship for outstanding applicants outside the UK to pursue a postgraduate degree at Cambridge.',
    deadline: '2024-12-05 (Reopens Sept 2025)', requiredDocs: ['Cambridge Admission App', 'Gates Statement', 'Reference Letter'],
    previousWinners: 80, acceptanceRate: 1, eligibility: 'maybe', matchPercent: 40,
    country: 'UK',
    eligibleUniversities: ['University of Cambridge'],
    eligibleCourses: ['All PhDs', 'Most Masters (excluding MBAs)'],
    financialBreakdown: [
      { label: 'Maintenance Allowance', amount: '£20,000/yr', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Family Allowance', amount: 'Up to £15,612 for 2+ children', type: 'monthly' }
    ],
    consultantSecret: 'Gates Cambridge does NOT care about your academic brilliance alone—they expect that as a baseline. The ONLY thing that separates winners from losers is the "Commitment to Improving the Lives of Others". Your Gates Statement must read like a philanthropic manifesto, not an academic resume.',
    applicationSteps: [
      { step: 1, title: 'Apply to Cambridge', description: 'Apply via the University\\'s Graduate Application Portal.' },
      { step: 2, title: 'Complete Gates Section', description: 'Check the box to be considered for Gates and upload the 3000-character statement.' },
      { step: 3, title: 'Department Nomination', description: 'Your academic department must rank you #1 or #2 and nominate you to the Gates Trust.' }
    ],
    documentChecklist: [
      { name: 'Gates Reference', consultantTip: 'This is NOT an academic reference. It must be from someone who can speak exclusively to your leadership and commitment to helping others.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Applications Open' },
      { date: 'October (USA) / Dec (Rest of World)', event: 'Deadlines' },
      { date: 'March', event: 'Interviews' }
    ],
    maintenanceRules: ['Maintain academic excellence.'],
    disbursementMethod: 'Paid quarterly.'
  },
  {
    id: '27', name: 'McCall MacBain Scholarships', amount: 'Full Ride (Tuition + CAD 2,000/mo)', amountValue: 45000,
    description: 'Canada\\'s first comprehensive leadership-driven scholarship for Master\\'s and professional degrees at McGill University.',
    deadline: '2024-08-21 (Reopens June 2025)', requiredDocs: ['Comprehensive Application', '4 References', 'CV'],
    previousWinners: 30, acceptanceRate: 2, eligibility: 'eligible', matchPercent: 75,
    country: 'Canada',
    eligibleUniversities: ['McGill University'],
    eligibleCourses: ['All Masters', 'Law (BCL/JD)', 'Medicine (MDCM)'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: 'CAD 2,000/mo', type: 'monthly' },
      { label: 'Tuition', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Relocation Grant', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'This is the "Rhodes Scholarship of Canada". They care heavily about sustained, grinding community service. A 2-week volunteering trip to Africa won\\'t cut it. They want to see 3-4 years of continuous leadership in a local, unglamorous community project.',
    applicationSteps: [
      { step: 1, title: 'Apply for the Scholarship First', description: 'Unlike most scholarships, you apply for the McCall MacBain before you even apply to McGill.' },
      { step: 2, title: 'Regional Interviews', description: 'Shortlisted candidates go through blind regional interviews.' },
      { step: 3, title: 'Final Interviews in Montreal', description: 'Top 90 finalists are flown to Montreal for an intense final interview weekend.' }
    ],
    documentChecklist: [
      { name: '4 Reference Letters', consultantTip: '2 Academic, 1 Community Service, 1 Professional. Do not use generic academic letters for the community service one.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Application Opens' },
      { date: 'August', event: 'Deadline for International Students' },
      { date: 'March', event: 'Final Interviews' }
    ],
    maintenanceRules: ['Mandatory participation in the McCall MacBain leadership program.'],
    disbursementMethod: 'Direct deposit.'
  },
  {
    id: '28', name: 'EIT InnoEnergy Master\\'s School', amount: 'Up to €15,000/yr', amountValue: 15000,
    description: 'Funded by the EU, this program focuses on sustainable energy. Students study in two different European universities.',
    deadline: '2025-03-01', requiredDocs: ['Motivation Letter', 'Transcripts', 'English Score'],
    previousWinners: 400, acceptanceRate: 25, eligibility: 'eligible', matchPercent: 90,
    country: 'Europe (Multiple)',
    eligibleUniversities: ['KTH', 'UPC Barcelona', 'Grenoble INP', 'KU Leuven', 'IST Lisbon'],
    eligibleCourses: ['Renewable Energy', 'Smart Cities', 'Nuclear Energy', 'Energy Transition'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: 'Partial to Full', type: 'waiver' },
      { label: 'Living Stipend (Top Tier)', amount: '€750/mo', type: 'monthly' }
    ],
    consultantSecret: 'EIT InnoEnergy is heavily entrepreneurial. Your motivation letter should read like a startup pitch. Talk about how you want to invent a clean-tech product or launch a sustainable energy startup. Pure academics often get rejected here in favor of business-minded engineers.',
    applicationSteps: [
      { step: 1, title: 'Choose Programs', description: 'Select 2 energy master\\'s programs.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the centralized EIT portal.' },
      { step: 3, title: 'Challenge Assessment', description: 'Sometimes involves completing an online cognitive or engineering challenge.' }
    ],
    documentChecklist: [
      { name: 'Entrepreneurial Essay', consultantTip: 'Pitch a solution to the European energy crisis.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Round 1 Opens' },
      { date: 'March', event: 'Final Round Closes' },
      { date: 'May', event: 'Final Results' }
    ],
    maintenanceRules: ['Must complete innovation and entrepreneurship modules.'],
    disbursementMethod: 'Direct deposit to a European bank account.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected fourth batch of global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
