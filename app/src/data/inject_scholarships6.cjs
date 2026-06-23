const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '34', name: 'Rhodes Scholarship', amount: 'Full Ride to Oxford', amountValue: 70000,
    description: 'The oldest and perhaps most prestigious international scholarship program in the world, enabling outstanding young people from around the world to study at the University of Oxford.',
    deadline: '2024-08-01 (Varies by region)', requiredDocs: ['Personal Statement', 'Academic Statement', '5-8 LORs', 'CV'],
    previousWinners: 100, acceptanceRate: 0.7, eligibility: 'not-eligible', matchPercent: 5,
    country: 'UK',
    eligibleUniversities: ['University of Oxford'],
    eligibleCourses: ['Any full-time postgraduate degree at Oxford'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£19,092/yr', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flights & Visa', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Rhodes requires 5 to 8 letters of recommendation. Let that sink in. Your academic brilliance is assumed. They are strictly looking for "truth, courage, devotion to duty, sympathy for and protection of the weak." You must have a demonstrable track record of fighting for a cause.',
    applicationSteps: [
      { step: 1, title: 'Check Constituency', description: 'You must apply through your specific country\\'s Rhodes constituency (e.g., Rhodes India, Rhodes USA).' },
      { step: 2, title: 'Institutional Endorsement', description: 'Your undergraduate university must officially endorse you.' },
      { step: 3, title: 'Final Interview', description: 'An infamous dinner/cocktail party followed by a gruelling panel interview the next day.' }
    ],
    documentChecklist: [
      { name: 'Personal Statement (1000 words)', consultantTip: 'You must write this entirely on your own without editing help from anyone else. It must weave your academic goals with your moral compass.', isMandatory: true },
      { name: 'Academic Statement of Study', consultantTip: 'Details exactly why Oxford is the ONLY place you can achieve your academic goals.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Applications Open' },
      { date: 'August - October', event: 'Constituency Deadlines' },
      { date: 'November', event: 'Final Interviews' }
    ],
    maintenanceRules: ['Must remain in good academic and disciplinary standing at Oxford.'],
    disbursementMethod: 'Managed by the Rhodes Trust.'
  },
  {
    id: '35', name: 'ETH Zurich Excellence Scholarship', amount: 'CHF 12,000/semester', amountValue: 25000,
    description: 'Supports outstanding students who wish to pursue a Master\\'s degree at ETH Zurich.',
    deadline: '2024-12-15', requiredDocs: ['Pre-Proposal for Master Thesis', '2 LORs', 'Outstanding Transcript'],
    previousWinners: 60, acceptanceRate: 2, eligibility: 'maybe', matchPercent: 35,
    country: 'Switzerland',
    eligibleUniversities: ['ETH Zurich'],
    eligibleCourses: ['All Masters at ETH Zurich'],
    financialBreakdown: [
      { label: 'Living & Study Grant', amount: 'CHF 12,000/semester', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'ETH Zurich is ruthlessly academic. The ESOP requires you to submit a "Pre-Proposal for your Master\\'s Thesis" BEFORE you even start the degree. You must pitch a novel research idea that aligns perfectly with a specific ETH lab.',
    applicationSteps: [
      { step: 1, title: 'Apply to ETH Master', description: 'Submit your regular master\\'s application via eApply.' },
      { step: 2, title: 'Submit ESOP Documents', description: 'Upload the scholarship application form and your thesis pre-proposal.' }
    ],
    documentChecklist: [
      { name: 'Master Thesis Pre-Proposal', consultantTip: 'Must be highly technical. Use LaTeX, cite recent papers from ETH professors, and propose a viable methodology.', isMandatory: true },
      { name: 'Top 10% Proof', consultantTip: 'You must have a Bachelor\\'s grade placing you in the top 10% of your class.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Application Opens' },
      { date: 'December 15', event: 'Application Deadline' },
      { date: 'March', event: 'Decisions Communicated' }
    ],
    maintenanceRules: ['Must remain in the top tier of students during the Master\\'s program.'],
    disbursementMethod: 'Paid per semester directly to your Swiss bank account.'
  },
  {
    id: '36', name: 'Danish Government Scholarships', amount: 'Full Tuition + Stipend', amountValue: 22000,
    description: 'For highly qualified non-EU/EEA students to study Master\\'s degrees at Danish universities.',
    deadline: '2025-01-15 / 2025-09-01 (Varies)', requiredDocs: ['University Application', 'High GPA'],
    previousWinners: 200, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 85,
    country: 'Denmark',
    eligibleUniversities: ['University of Copenhagen', 'Aarhus University', 'DTU', 'Aalborg University'],
    eligibleCourses: ['Engineering', 'IT', 'Life Sciences', 'Business'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Grant', amount: 'DKK 6,000 - 8,000/mo (Varies by Uni)', type: 'monthly' }
    ],
    consultantSecret: 'You do not apply for this scholarship directly! Every single non-EU applicant who applies for a Master\\'s degree in Denmark is automatically considered. The university selects the absolute best applicants and offers them the scholarship alongside their admission letter.',
    applicationSteps: [
      { step: 1, title: 'Apply for Admission', description: 'Apply early via the Danish national admissions portal or university portals.' },
      { step: 2, title: 'Wait for Evaluation', description: 'The admissions committee ranks all non-EU applicants based purely on academic merit.' }
    ],
    documentChecklist: [
      { name: 'Flawless Academic Transcript', consultantTip: 'Since there is no separate essay or interview, your GPA and the prestige of your undergraduate university are the ONLY things that matter.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Deadline for Autumn Intake' },
      { date: 'March - April', event: 'Scholarship Offers Released' }
    ],
    maintenanceRules: ['Must pass all 30 ECTS credits each semester.'],
    disbursementMethod: 'Living grant paid monthly via a Danish NemKonto.'
  },
  {
    id: '37', name: 'Boustany Foundation MBA Scholarship', amount: '$102,200', amountValue: 102200,
    description: 'Granted once every two years for an outstanding student to attend the Harvard Business School MBA.',
    deadline: '2025-05-31', requiredDocs: ['Harvard Admission Offer', 'CV', 'Photo', 'GMAT Score'],
    previousWinners: 1, acceptanceRate: 0.1, eligibility: 'not-eligible', matchPercent: 2,
    country: 'USA',
    eligibleUniversities: ['Harvard University (HBS)'],
    eligibleCourses: ['MBA'],
    financialBreakdown: [
      { label: 'Tuition Grant', amount: '$102,200 ($51,100/yr)', type: 'upfront' },
      { label: 'Travel & Accommodation', amount: 'Covered for Internship', type: 'upfront' }
    ],
    consultantSecret: 'You MUST secure admission to the Harvard MBA first. The Boustany Foundation looks for individuals who want to make a profound impact on humanity, not just make money on Wall Street. The catch? You must complete a 2-month unpaid internship with the Foundation in Monaco.',
    applicationSteps: [
      { step: 1, title: 'Get into Harvard Business School', description: 'Apply in Round 1 or Round 2 and secure an offer of admission.' },
      { step: 2, title: 'Send Dossier to Boustany', description: 'Email your CV, HBS acceptance letter, and GMAT scores to the Foundation.' },
      { step: 3, title: 'Foundation Interview', description: 'Finalists are invited to an interview with the Foundation board.' }
    ],
    documentChecklist: [
      { name: 'HBS Admission Letter', consultantTip: 'Cannot apply without it.', isMandatory: true },
      { name: 'GMAT Score', consultantTip: 'Usually expecting 740+ for serious consideration.', isMandatory: true }
    ],
    timeline: [
      { date: 'Sep / Jan', event: 'HBS Admission Rounds' },
      { date: 'May 31', event: 'Scholarship Deadline' },
      { date: 'June', event: 'Interview and Selection' }
    ],
    maintenanceRules: ['Must complete a 2-month unpaid internship with the Foundation.'],
    disbursementMethod: 'Paid directly to Harvard University.'
  },
  {
    id: '38', name: 'VLIR-UOS Scholarship Program', amount: 'Full Tuition + €1,400/mo', amountValue: 25000,
    description: 'Belgian government scholarship for students from 29 eligible countries in Africa, Asia, and Latin America to pursue training or Master\\'s programs in Flanders.',
    deadline: '2025-02-01 (Varies by Course)', requiredDocs: ['Motivation', 'Proof of Citizenship', 'Professional Exp'],
    previousWinners: 130, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 88,
    country: 'Belgium',
    eligibleUniversities: ['KU Leuven', 'Ghent University', 'University of Antwerp', 'VUB', 'Hasselt University'],
    eligibleCourses: ['Water Resources', 'Rural Development', 'Epidemiology', 'Marine Science'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: '€1,400/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flights & Insurance', amount: 'Fully Covered', type: 'upfront' }
    ],
    consultantSecret: 'This scholarship is strictly for DEVELOPMENT impact. If you apply for a standard Data Science degree to get a job at Google, you will be rejected. You must apply for the specific "ICP" (International Course Programmes) that solve global south challenges, like Water Management or Epidemiology.',
    applicationSteps: [
      { step: 1, title: 'Check Eligible Master Programmes (ICPs)', description: 'Find the list of 15 approved ICP master\\'s degrees on the VLIR-UOS website.' },
      { step: 2, title: 'Apply via University', description: 'Apply to the specific Belgian university for the ICP course. Explicitly state you are applying for VLIR-UOS.' },
      { step: 3, title: 'University Selection', description: 'The university selects the top candidates and forwards them to VLIR-UOS for final approval.' }
    ],
    documentChecklist: [
      { name: 'Professional Experience Evidence', consultantTip: 'Preference is given to candidates employed in academic, government, or NGO sectors in their home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Applications Open at Universities' },
      { date: 'Feb - March', event: 'University Deadlines' },
      { date: 'June', event: 'Final Selection by VLIR-UOS' }
    ],
    maintenanceRules: ['Must return to home country and implement development projects.'],
    disbursementMethod: 'Paid monthly by the host university.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected sixth batch of global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
