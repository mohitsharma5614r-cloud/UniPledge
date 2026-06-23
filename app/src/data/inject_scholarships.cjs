const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const globalScholarships = `
  {
    id: '9', name: 'Fulbright Foreign Student Program', amount: 'Full Ride (Tuition + Living)', amountValue: 60000,
    description: 'The most prestigious US government scholarship covering full tuition, airfare, living stipend, and health insurance.',
    deadline: '2025-05-15 (Varies by country)', requiredDocs: ['GRE/TOEFL', 'SOP', 'Personal Statement', '3 LORs'],
    previousWinners: 4000, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 25,
    country: 'USA',
    eligibleUniversities: ['All US Universities (Placed by Fulbright)'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Engineering', 'Humanities', 'Public Policy', 'Data Science'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '~$1,500 - $2,500/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Airfare & Health', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Fulbright requires a strict 2-year home-country physical presence requirement (J-1 Visa Section 212(e)). You MUST return to your home country for 2 years after graduating before you can apply for an H-1B or Green Card. Also, you do NOT apply to universities yourself; the Institute of International Education (IIE) places you based on your profile.',
    applicationSteps: [
      { step: 1, title: 'Find Country Deadline', description: 'Deadlines vary wildly depending on your home country (between Feb and Oct).' },
      { step: 2, title: 'Submit Initial Application', description: 'Requires an extensive Personal Statement detailing your leadership potential and cultural ambassador capabilities.' },
      { step: 3, title: 'Embassy Interview', description: 'Shortlisted candidates are interviewed by a panel at the US Embassy.', link: 'https://foreign.fulbrightonline.org/' }
    ],
    documentChecklist: [
      { name: 'Study Objective (SOP)', consultantTip: 'Be crystal clear about how your study will benefit your HOME country upon your mandatory return.', isMandatory: true },
      { name: 'Personal Statement', consultantTip: 'Focus on your personal narrative, leadership, and resilience.', isMandatory: true }
    ],
    timeline: [
      { date: 'March - May', event: 'Application Deadlines' },
      { date: 'August - October', event: 'Interviews at US Embassy' },
      { date: 'Next Fall', event: 'Depart for the US' }
    ],
    maintenanceRules: [
      'Maintain excellent academic standing.',
      'Must act as a cultural ambassador.'
    ],
    disbursementMethod: 'Direct deposit via IIE.'
  },
  {
    id: '10', name: 'Chevening Scholarship', amount: 'Full Ride (Tuition + Living)', amountValue: 35000,
    description: 'UK Government’s global scholarship program for outstanding emerging leaders to pursue a one-year Master’s.',
    deadline: '2024-11-05 (Reopens Aug 2025)', requiredDocs: ['Unconditional Offer', '4 Essays', '2 LORs'],
    previousWinners: 1500, acceptanceRate: 2, eligibility: 'maybe', matchPercent: 30,
    country: 'UK',
    eligibleUniversities: ['Oxford', 'Cambridge', 'Imperial College', 'UCL', 'LSE', 'All UK Universities'],
    eligibleCourses: ['All 1-Year Masters', 'Public Policy', 'Law', 'Engineering', 'Economics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '£1,300 - £1,600/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Chevening is purely about LEADERSHIP and NETWORKING. Your 4 essays (Leadership, Networking, Studying in the UK, Career Plan) make or break the application. You must prove exactly how you will lead change in your home country. Like Fulbright, there is a mandatory 2-year return requirement.',
    applicationSteps: [
      { step: 1, title: 'Apply via Chevening Portal', description: 'Submit your 4 essays. You must select 3 eligible UK Master\\'s courses.' },
      { step: 2, title: 'Apply to UK Universities', description: 'You must apply independently to your 3 chosen courses and secure an unconditional offer by July.' },
      { step: 3, title: 'Embassy Interview', description: 'If shortlisted, you will interview at the British High Commission.' }
    ],
    documentChecklist: [
      { name: '4 Core Essays', consultantTip: 'Use the STAR method (Situation, Task, Action, Result) for the Leadership and Networking essays.', isMandatory: true },
      { name: 'Unconditional Offer', consultantTip: 'Must have at least one unconditional offer from your 3 choices by the summer deadline.', isMandatory: true }
    ],
    timeline: [
      { date: 'August', event: 'Applications Open' },
      { date: 'November', event: 'Applications Close' },
      { date: 'Feb - April', event: 'Interviews' },
      { date: 'June', event: 'Final Results' }
    ],
    maintenanceRules: [
      'Pass the 1-year Master\\'s degree.',
      'Return to home country for 2 years immediately after.'
    ],
    disbursementMethod: 'Monthly direct debit to a UK bank account.'
  },
  {
    id: '11', name: 'Vanier Canada Graduate Scholarships', amount: 'CAD $50,000/yr', amountValue: 50000,
    description: 'Canada’s most prestigious PhD scholarship, designed to attract world-class doctoral students.',
    deadline: '2025-10-30', requiredDocs: ['Research Proposal', 'Leadership Statement', 'Transcripts'],
    previousWinners: 166, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 10,
    country: 'Canada',
    eligibleUniversities: ['University of Toronto', 'UBC', 'McGill', 'University of Waterloo'],
    eligibleCourses: ['PhD Programs only', 'Health Research', 'Natural Sciences', 'Engineering'],
    financialBreakdown: [
      { label: 'Stipend', amount: 'CAD $50,000/yr for 3 years', type: 'upfront' }
    ],
    consultantSecret: 'You cannot apply directly to the Vanier CGS. You must be NOMINATED by the Canadian university you are applying to. Therefore, you must contact potential supervisors 6-8 months in advance and convince them that your research profile is worthy of a Vanier nomination.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Secure support from a faculty member at a Canadian university with a Vanier quota.' },
      { step: 2, title: 'Internal Nomination', description: 'Complete the internal university application. The university selects the best to forward to the national committee.' },
      { step: 3, title: 'Final Review', description: 'The tri-agency committee reviews nominees.' }
    ],
    documentChecklist: [
      { name: 'Personal Leadership Statement', consultantTip: 'They look for "academic excellence, research potential, and leadership". Your leadership narrative must be as strong as your publications.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Maximum 2 pages detailing the exact methodology and impact of your PhD.', isMandatory: true }
    ],
    timeline: [
      { date: 'Summer', event: 'Contact Supervisors' },
      { date: 'September', event: 'Internal University Deadlines' },
      { date: 'November', event: 'National Deadline' },
      { date: 'April', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain outstanding progress in PhD research.',
      'Live in Canada for the duration of the scholarship.'
    ],
    disbursementMethod: 'Administered via the university\\'s graduate funding office.'
  },
  {
    id: '12', name: 'Swiss Government Excellence Scholarships', amount: 'CHF 1,920/mo', amountValue: 23000,
    description: 'Promotes international exchange and research cooperation between Switzerland and over 180 other countries.',
    deadline: '2025-11-30 (Varies by country)', requiredDocs: ['Research Proposal', 'Host Professor Letter', 'CV'],
    previousWinners: 350, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 40,
    country: 'Switzerland',
    eligibleUniversities: ['ETH Zurich', 'EPFL', 'University of Zurich', 'University of Geneva'],
    eligibleCourses: ['PhD', 'Postdocs', 'Research Fellowships', 'Arts Masters (specific countries)'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'CHF 1,920/mo', type: 'monthly' },
      { label: 'Health Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship is primarily for PhDs and Researchers, NOT for standard Master\\'s degrees (except for Arts students). The absolute most critical document is the "Letter of Invitation" from a Swiss professor who agrees to host and supervise your research.',
    applicationSteps: [
      { step: 1, title: 'Contact a Swiss Professor', description: 'You must secure a host professor willing to supervise your research BEFORE applying.' },
      { step: 2, title: 'Obtain Application Package', description: 'You must email the Swiss Embassy in your home country to get the official application forms.' },
      { step: 3, title: 'Submit Physical Dossier', description: 'Applications must often be submitted physically in duplicate to the Swiss Embassy.' }
    ],
    documentChecklist: [
      { name: 'Invitation Letter from Host Professor', consultantTip: 'Must be on official university letterhead stating they will provide lab space and supervision.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Must use the official FCS proposal form (max 5 pages).', isMandatory: true }
    ],
    timeline: [
      { date: 'August', event: 'Call for Proposals opens' },
      { date: 'Oct - Dec', event: 'Submission Deadlines at Embassies' },
      { date: 'May', event: 'Final Selection by FCS' }
    ],
    maintenanceRules: [
      'Research progress must be satisfactory.',
      'Must reside in Switzerland.'
    ],
    disbursementMethod: 'Paid monthly into a Swiss bank account.'
  },
  {
    id: '13', name: 'Australia Awards Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 45000,
    description: 'Funded by the Australian Government to contribute to the development needs of partner countries.',
    deadline: '2025-04-30', requiredDocs: ['OAS Application', 'Birth Certificate', 'English Score'],
    previousWinners: 1000, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 35,
    country: 'Australia',
    eligibleUniversities: ['University of Melbourne', 'UNSW', 'University of Sydney', 'Monash University'],
    eligibleCourses: ['Masters', 'Bachelors (some countries)', 'Agriculture', 'Public Health', 'Education'],
    financialBreakdown: [
      { label: 'CLE (Contribution to Living Exp)', amount: 'AUD $30,000/yr', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Like Fulbright and Chevening, the Australia Awards mandate a 2-year return home policy. The key to winning is aligning your proposed study explicitly with the bilateral development goals between Australia and your home country (e.g., climate change, gender equality, health).',
    applicationSteps: [
      { step: 1, title: 'Check Country Eligibility', description: 'Available mostly to developing nations in the Indo-Pacific, Africa, and Middle East.' },
      { step: 2, title: 'Apply via OASIS', description: 'Submit via the Online Australia Scholarships Information System.' },
      { step: 3, title: 'Interview', description: 'Shortlisted candidates attend an interview and writing test.' }
    ],
    documentChecklist: [
      { name: 'Development Impact Plan', consultantTip: 'Must clearly outline how you will use the skills to develop your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1', event: 'Applications Open' },
      { date: 'April 30', event: 'Applications Close' },
      { date: 'June - July', event: 'Interviews' },
      { date: 'August', event: 'Results' }
    ],
    maintenanceRules: [
      'Maintain satisfactory academic progress.',
      'Return home for 2 years post-graduation.'
    ],
    disbursementMethod: 'Fortnightly direct deposit.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + globalScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
