const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '29', name: 'Clarendon Fund Scholarships', amount: 'Full Tuition + £18,622/yr', amountValue: 50000,
    description: 'Oxford University\\'s most prestigious graduate scholarship, awarded purely on academic excellence and potential.',
    deadline: '2024-12-01 / 2025-01-05 (Course Dependent)', requiredDocs: ['Oxford Grad Application', 'Outstanding Transcripts'],
    previousWinners: 200, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 15,
    country: 'UK',
    eligibleUniversities: ['University of Oxford'],
    eligibleCourses: ['All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£18,622/yr', type: 'monthly' },
      { label: 'Tuition & College Fees', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'There is NO separate application for Clarendon. If you apply for your Oxford course by the January deadline, you are automatically considered. However, the secret is your departmental ranking. Your specific academic department at Oxford must rank you in the top 1-2% of their applicant pool to nominate you to the Clarendon committee.',
    applicationSteps: [
      { step: 1, title: 'Apply to Oxford', description: 'Submit your graduate application before the December or January deadline.' },
      { step: 2, title: 'Department Evaluation', description: 'Your department evaluates and scores your application.' },
      { step: 3, title: 'Clarendon Panel', description: 'The central university panel reviews departmental nominees and makes final offers in April.' }
    ],
    documentChecklist: [
      { name: 'Research Proposal/SOP', consultantTip: 'Must be absolutely flawless academically. Clarendon does not care as much about extracurriculars or leadership compared to Chevening or Gates; they want pure academic titans.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Oxford Application Deadline' },
      { date: 'Feb - March', event: 'Departmental Nominations' },
      { date: 'Late April', event: 'Offers Sent Out' }
    ],
    maintenanceRules: ['Maintain exceptional academic progress.'],
    disbursementMethod: 'Managed directly by your Oxford College.'
  },
  {
    id: '30', name: 'Schwarzman Scholars', amount: 'Full Ride at Tsinghua', amountValue: 40000,
    description: 'Designed to build a global community of future leaders who will serve to deepen understanding between China and the rest of the world.',
    deadline: '2024-09-12 (Reopens April 2025)', requiredDocs: ['Leadership Essay', 'Current Affairs Essay', '3 LORs', 'Video'],
    previousWinners: 150, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 45,
    country: 'China',
    eligibleUniversities: ['Tsinghua University'],
    eligibleCourses: ['Master of Global Affairs'],
    financialBreakdown: [
      { label: 'Tuition & Room', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Personal Stipend', amount: '$4,000', type: 'upfront' },
      { label: 'Travel & Laptop', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'This is the "Rhodes Scholarship of the 21st Century". They want extremely charismatic leaders. Your essays must tackle a massive global issue and explain how understanding China is the key to solving it. If your profile is just "I am good at math," you will be rejected immediately.',
    applicationSteps: [
      { step: 1, title: 'Submit Application', description: 'Includes a Resume, 2 Essays, 3 Letters of Rec, and a short intro video.' },
      { step: 2, title: 'Regional Interviews', description: 'Shortlisted candidates attend a highly intense interview panel in London, Beijing, or NYC.' }
    ],
    documentChecklist: [
      { name: 'Current Affairs Essay', consultantTip: 'You must analyze a complex global issue, take a strong stance, and offer a viable solution. Do not sit on the fence.', isMandatory: true }
    ],
    timeline: [
      { date: 'April', event: 'Applications Open' },
      { date: 'September', event: 'Applications Close' },
      { date: 'Oct - Nov', event: 'Interview Panels' }
    ],
    maintenanceRules: ['Mandatory participation in deep-dive study tours across China.'],
    disbursementMethod: 'Provided directly by Schwarzman College.'
  },
  {
    id: '31', name: 'Australian Government RTP', amount: 'AUD 32,192/yr', amountValue: 32000,
    description: 'Research Training Program provides block grants to higher education providers to support both domestic and overseas students undertaking Research Doctorate and Research Masters degrees.',
    deadline: '2025-08-31 (Varies by Univ)', requiredDocs: ['Research Proposal', 'Supervisor Acceptance', 'Publications'],
    previousWinners: 1000, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 88,
    country: 'Australia',
    eligibleUniversities: ['Group of Eight (Go8)', 'All Australian Universities'],
    eligibleCourses: ['Research Masters', 'PhDs'],
    financialBreakdown: [
      { label: 'Base Stipend', amount: 'AUD 32,192/yr', type: 'monthly' },
      { label: 'Tuition Fee Offset', amount: 'Full Waiver', type: 'waiver' },
      { label: 'OSHC Allowance', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'To win an RTP as an international student, having an Australian supervisor explicitly "champion" your application is the absolute key. If they want you in their lab, they will push the university committee to allocate an RTP slot to you. Prior publications (even one) boost your score by 50%.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Reach out to Australian academics with a customized research pitch.' },
      { step: 2, title: 'Expression of Interest (EOI)', description: 'Many unis require you to pass an EOI phase before formally applying.' },
      { step: 3, title: 'Formal Application', description: 'Apply for admission and the RTP scholarship simultaneously.' }
    ],
    documentChecklist: [
      { name: 'Evidence of Publications', consultantTip: 'Include DOIs of any published papers, even if you are just a co-author.', isMandatory: true }
    ],
    timeline: [
      { date: 'July - August', event: 'Main Scholarship Round for International Students' },
      { date: 'October', event: 'Offers Released' }
    ],
    maintenanceRules: ['Must pass annual progress reviews.'],
    disbursementMethod: 'Fortnightly payments to an Australian bank account.'
  },
  {
    id: '32', name: 'Holland Scholarship (NL Scholarship)', amount: '€5,000', amountValue: 5000,
    description: 'Financed by the Dutch Ministry of Education for international students from outside the EEA who want to do their bachelor\\'s or master\\'s in the Netherlands.',
    deadline: '2025-02-01 / 2025-05-01', requiredDocs: ['University Application', 'Motivation Letter'],
    previousWinners: 800, acceptanceRate: 40, eligibility: 'eligible', matchPercent: 95,
    country: 'Netherlands',
    eligibleUniversities: ['TU Delft', 'University of Amsterdam', 'Erasmus University', 'Leiden University', 'Utrecht University'],
    eligibleCourses: ['All Bachelors', 'All Masters'],
    financialBreakdown: [
      { label: 'One-time Grant', amount: '€5,000', type: 'upfront' }
    ],
    consultantSecret: 'This is NOT a full-ride scholarship, but it is one of the easiest "top-up" grants to win if you have decent grades. The secret is that you can stack this with university-specific scholarships (like the Amsterdam Merit Scholarship) to effectively create your own full ride.',
    applicationSteps: [
      { step: 1, title: 'Check University Participation', description: 'Not every Dutch university participates. Verify on StudyInNL.org.' },
      { step: 2, title: 'Apply to University', description: 'Submit your regular degree application via Studielink.' },
      { step: 3, title: 'Apply for Scholarship', description: 'Follow your specific university\\'s internal procedure for the NL Scholarship.' }
    ],
    documentChecklist: [
      { name: 'Motivation Letter', consultantTip: 'Highlight why the Dutch approach to education (Problem-Based Learning) fits your style.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1', event: 'Early Deadline' },
      { date: 'May 1', event: 'Late Deadline' },
      { date: 'June', event: 'Decisions' }
    ],
    maintenanceRules: ['None. It is a one-time payment for your first year.'],
    disbursementMethod: 'Paid into your Dutch bank account after you arrive and open one.'
  },
  {
    id: '33', name: 'GOI-IES (Government of Ireland)', amount: '€10,000 + Full Tuition', amountValue: 25000,
    description: 'Prestigious national scholarship to study for one year in Ireland at Bachelor, Master, or PhD level.',
    deadline: '2025-03-13', requiredDocs: ['University Offer', '2 Reference Letters', 'Personal Statement'],
    previousWinners: 60, acceptanceRate: 5, eligibility: 'eligible', matchPercent: 80,
    country: 'Ireland',
    eligibleUniversities: ['Trinity College Dublin', 'UCD', 'University of Galway', 'UCC'],
    eligibleCourses: ['All 1-Year Masters', 'Final Year of Bachelor', '1 Year of PhD'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '€10,000', type: 'upfront' },
      { label: 'Tuition Fee', amount: 'Full Waiver for 1 Year', type: 'waiver' }
    ],
    consultantSecret: 'You MUST have an offer (conditional or unconditional) from an Irish university before applying. The judging panel deeply cares about your "Extracurricular" profile. You need to prove how you will act as a cultural ambassador connecting Ireland to your home country. This is almost more important than your GPA.',
    applicationSteps: [
      { step: 1, title: 'Secure an Offer', description: 'Apply to an Irish university early (Nov-Jan) to get your offer letter.' },
      { step: 2, title: 'Submit HEA Portal Application', description: 'Fill out the Higher Education Authority online application.' }
    ],
    documentChecklist: [
      { name: 'Personal Statement', consultantTip: 'Must dedicate a significant portion to explaining how you will promote links with Ireland post-graduation.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Call Opens' },
      { date: 'March 13', event: 'Application Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must act as an International Ambassador for Ireland.'],
    disbursementMethod: '€10,000 paid directly to you through the Higher Education Institution in two installments.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected fifth batch of global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
