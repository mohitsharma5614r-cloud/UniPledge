const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '19', name: 'DAAD Helmut-Schmidt-Programme', amount: '€934/mo + Flights', amountValue: 12000,
    description: 'German scholarship for future leaders in Public Policy and Good Governance. Covers full master\\'s degrees.',
    deadline: '2025-07-31', requiredDocs: ['DAAD Form', 'Motivation Letter', 'Work Certificate'],
    previousWinners: 800, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 88,
    country: 'Germany',
    eligibleUniversities: ['Hertie School', 'University of Passau', 'University of Duisburg-Essen', 'Osnabrück University'],
    eligibleCourses: ['Public Policy', 'Development Studies', 'Governance', 'Economics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '€934/mo', type: 'monthly' },
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Travel & Health', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'You do not need to apply to the university separately! The application for the Helmut-Schmidt-Programme IS the university application. You can apply to a maximum of TWO universities from the list, and you must rank them clearly in your DAAD form.',
    applicationSteps: [
      { step: 1, title: 'Select Courses', description: 'Choose up to 2 master\\'s courses from the official DAAD Helmut-Schmidt list.' },
      { step: 2, title: 'Prepare Documents', description: 'Write a single motivation letter explaining your course choices and how they tie to good governance.' },
      { step: 3, title: 'Submit to Universities', description: 'Send your complete DAAD application directly to the two universities, not to DAAD itself.' }
    ],
    documentChecklist: [
      { name: 'Single Motivation Letter', consultantTip: 'If you apply to two courses, do NOT write two letters. Write ONE letter explaining why Course 1 is your first priority and Course 2 is your backup.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Applications Open' },
      { date: 'July 31', event: 'Application Deadline' },
      { date: 'December', event: 'Interviews & Results' }
    ],
    maintenanceRules: ['Must attend a mandatory 6-month German language course before the master\\'s starts.'],
    disbursementMethod: 'Monthly transfer to a German bank account.'
  },
  {
    id: '20', name: 'Manaaki New Zealand Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 40000,
    description: 'Fully funded by the New Zealand government to build leaders in developing nations.',
    deadline: '2025-02-28', requiredDocs: ['Academic Records', 'Proof of Citizenship', 'English Score'],
    previousWinners: 1200, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 45,
    country: 'New Zealand',
    eligibleUniversities: ['University of Auckland', 'Massey University', 'University of Otago', 'Victoria University of Wellington'],
    eligibleCourses: ['Climate Change', 'Agriculture', 'Renewable Energy', 'Disaster Risk Management'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: 'NZ$531/week', type: 'monthly' },
      { label: 'Establishment Allowance', amount: 'NZ$3,000', type: 'upfront' },
      { label: 'Tuition', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Similar to Australia Awards, Manaaki heavily favors applicants who have at least 1-2 years of work experience in sectors relevant to their home country\\'s developmental needs (like agriculture or renewable energy). Pure IT or Business applications are rarely selected unless tied to national development.',
    applicationSteps: [
      { step: 1, title: 'Eligibility Test', description: 'Complete the online portal questionnaire to confirm your country is eligible.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the MFAT portal. No need for a university offer letter at this stage.' },
      { step: 3, title: 'Psychometric Testing', description: 'Shortlisted candidates must pass an online cognitive and personality test.' }
    ],
    documentChecklist: [
      { name: 'Development Essays', consultantTip: 'Focus intensely on the "Reintegration Plan" - how you will use the degree back home.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Portal Opens & Closes' },
      { date: 'April', event: 'Psychometric Tests' },
      { date: 'June', event: 'Interviews' }
    ],
    maintenanceRules: ['Strict 2-year return home requirement post-graduation.'],
    disbursementMethod: 'Fortnightly living allowance.'
  },
  {
    id: '21', name: 'GREAT Scholarships', amount: '£10,000 Minimum', amountValue: 10000,
    description: 'Co-funded by the UK government and UK universities to offer significant tuition discounts for Master\\'s students.',
    deadline: '2025-05-31 (Varies by Univ)', requiredDocs: ['University Offer Letter', 'GREAT Scholarship Essay'],
    previousWinners: 300, acceptanceRate: 35, eligibility: 'eligible', matchPercent: 92,
    country: 'UK',
    eligibleUniversities: ['University of Edinburgh', 'University of Manchester', 'Aston University', 'University of York'],
    eligibleCourses: ['All 1-Year Masters', 'Business', 'Law', 'Engineering', 'Arts'],
    financialBreakdown: [
      { label: 'Tuition Discount', amount: '£10,000', type: 'waiver' }
    ],
    consultantSecret: 'Unlike Chevening, GREAT Scholarships are specific to participating universities and countries. For example, the "GREAT Scholarship India" at the University of York will only have 2-3 spots. You MUST hold an offer of admission from the specific university before you can apply for their GREAT scholarship.',
    applicationSteps: [
      { step: 1, title: 'Find Participating Universities', description: 'Check the British Council website for the list of universities offering GREAT scholarships for your nationality.' },
      { step: 2, title: 'Get Admission', description: 'Apply to the university and receive a conditional/unconditional offer.' },
      { step: 3, title: 'Apply to the University Funding Portal', description: 'Submit the specific GREAT scholarship essay via the university\\'s internal portal.' }
    ],
    documentChecklist: [
      { name: 'GREAT Essay', consultantTip: 'You must explain how you will act as an ambassador for the UK and your home country. Emphasize cultural exchange.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'University Applications' },
      { date: 'April - May', event: 'GREAT Scholarship Deadlines' },
      { date: 'June', event: 'Decisions Released' }
    ],
    maintenanceRules: ['Act as an alumni ambassador for the British Council.'],
    disbursementMethod: 'Direct deduction from the total tuition fee invoice.'
  },
  {
    id: '22', name: 'Bocconi Merit and International Awards', amount: 'Full Tuition Waiver', amountValue: 16500,
    description: 'Merit-based scholarships for outstanding international students enrolling in Bachelor\\'s or Master\\'s programs at Bocconi.',
    deadline: '2025-01-25 (Early Session)', requiredDocs: ['GMAT/GRE/Bocconi Test', 'GPA', 'CV'],
    previousWinners: 500, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 60,
    country: 'Italy',
    eligibleUniversities: ['Bocconi University'],
    eligibleCourses: ['Finance', 'Economics', 'Management', 'Data Science'],
    financialBreakdown: [
      { label: 'Merit Award', amount: '100% Tuition Waiver', type: 'waiver' },
      { label: 'International Award', amount: '50% Tuition Waiver', type: 'waiver' }
    ],
    consultantSecret: 'You do NOT submit a separate application for Bocconi Merit Awards! You are automatically evaluated when you apply for admission. The absolute biggest factor is your GMAT/GRE score (or the online Bocconi test). A stellar GMAT (700+) almost guarantees an award regardless of extracurriculars.',
    applicationSteps: [
      { step: 1, title: 'Take Standardized Tests', description: 'Crush the GMAT, GRE, or the proprietary Bocconi online test.' },
      { step: 2, title: 'Submit Admission App', description: 'Apply during the Early, Winter, or Spring sessions.' },
      { step: 3, title: 'Automatic Consideration', description: 'Wait for the admission result, which will include the scholarship offer if selected.' }
    ],
    documentChecklist: [
      { name: 'GMAT/GRE Score', consultantTip: 'This is a strict numbers game. High test score + High GPA = Merit Award.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Early Session Deadline' },
      { date: 'January', event: 'Winter Session Deadline' },
      { date: 'April', event: 'Spring Session Deadline' }
    ],
    maintenanceRules: ['Must maintain a specified minimum GPA and credit threshold each academic year to renew the waiver.'],
    disbursementMethod: 'Applied automatically to your tuition invoice.'
  },
  {
    id: '23', name: 'AAUW International Fellowships', amount: '$20,000 - $50,000', amountValue: 30000,
    description: 'For women pursuing full-time graduate or postdoctoral study in the US who are not US citizens or permanent residents.',
    deadline: '2024-11-15 (Reopens Aug 2025)', requiredDocs: ['Transcripts', 'Proof of Degree', 'Recommendations'],
    previousWinners: 250, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 85,
    country: 'USA',
    eligibleUniversities: ['All US Universities'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Postdoctoral Research'],
    financialBreakdown: [
      { label: 'Master\\'s/First Professional', amount: '$20,000', type: 'upfront' },
      { label: 'Doctoral', amount: '$25,000', type: 'upfront' },
      { label: 'Postdoctoral', amount: '$50,000', type: 'upfront' }
    ],
    consultantSecret: 'The AAUW fellowship places a massive premium on your commitment to the empowerment of women and girls. If your SOP does not explicitly detail how your degree will help you advance women\\'s issues in your home country, you will not win, even with a 4.0 GPA.',
    applicationSteps: [
      { step: 1, title: 'Pass Eligibility Quiz', description: 'Must be a non-US citizen woman intending to return to her home country.' },
      { step: 2, title: 'Submit Application', description: 'Complete the AAUW portal application before applying to US universities.' }
    ],
    documentChecklist: [
      { name: 'Empowerment Essay', consultantTip: 'Demonstrate past actions. What have you ALREADY done to support women in your community?', isMandatory: true }
    ],
    timeline: [
      { date: 'August 1', event: 'Application Opens' },
      { date: 'November 15', event: 'Application Deadline' },
      { date: 'April', event: 'Notifications Sent' }
    ],
    maintenanceRules: ['Return to home country to pursue a professional career.'],
    disbursementMethod: 'Lump sum or divided payments sent directly to the student.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected third batch of global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
