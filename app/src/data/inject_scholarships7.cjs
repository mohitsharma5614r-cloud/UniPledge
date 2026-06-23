const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\scholarships.ts";
let content = fs.readFileSync(absPath, 'utf8');

const moreScholarships = `
  {
    id: '39', name: 'Marshall Scholarship', amount: 'Full Ride + Living Expenses', amountValue: 50000,
    description: 'Highly competitive scholarship for young Americans of high ability to study for a degree in the United Kingdom.',
    deadline: '2024-09-24', requiredDocs: ['University Endorsement', '4 LORs', 'Personal Statement'],
    previousWinners: 50, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 20,
    country: 'UK',
    eligibleUniversities: ['All UK Universities'],
    eligibleCourses: ['All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£1,136/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Travel & Books', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Unlike Rhodes which focuses on Oxford, Marshall lets you choose any UK university. The secret is "Ambassadorial Potential." You must explicitly outline how you will strengthen the special relationship between the US and the UK throughout your career. If your essay reads like a purely academic pursuit, you will lose to someone who pitches a diplomatic or cultural vision.',
    applicationSteps: [
      { step: 1, title: 'Institutional Endorsement', description: 'You cannot apply directly. Your US university must endorse you through a highly selective internal process.' },
      { step: 2, title: 'Submit Application', description: 'Includes a personal statement and a specific essay on your proposed academic programme in the UK.' },
      { step: 3, title: 'Regional Interviews', description: 'Shortlisted candidates face a grueling 30-minute interview with a panel of experts.' }
    ],
    documentChecklist: [
      { name: 'Four Letters of Recommendation', consultantTip: 'Two must be academic. At least one must specifically address your leadership and ambassadorial potential.', isMandatory: true }
    ],
    timeline: [
      { date: 'Late Spring', event: 'Internal University Deadlines' },
      { date: 'September', event: 'National Deadline' },
      { date: 'November', event: 'Interviews' }
    ],
    maintenanceRules: ['Maintain academic excellence.'],
    disbursementMethod: 'Administered by the Marshall Aid Commemoration Commission.'
  },
  {
    id: '40', name: 'ADB-JSP Scholarship', amount: 'Full Ride + Health', amountValue: 35000,
    description: 'Asian Development Bank - Japan Scholarship Program provides full scholarships for citizens of ADB\\'s developing member countries.',
    deadline: '2025-03-31 (Varies by Univ)', requiredDocs: ['Income Certificate', 'Work Experience Proof', 'Employer Endorsement'],
    previousWinners: 140, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 88,
    country: 'Japan',
    eligibleUniversities: ['University of Tokyo', 'Kyoto University', 'Keio University', 'Asian Institute of Technology (Thailand)'],
    eligibleCourses: ['Economics', 'Management', 'Science & Tech', 'Environment'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '¥144,000/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Book Allowance', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'The ADB-JSP requires at least 2 years of full-time professional work experience. More importantly, your income must be low, and you MUST secure a "Return to Employment" letter from your current employer stating they will re-hire you after your studies to contribute to your home country\\'s development.',
    applicationSteps: [
      { step: 1, title: 'Apply to Partner Institution', description: 'Apply directly to the university and request consideration for the ADB-JSP.' },
      { step: 2, title: 'Submit ADB-JSP Information Sheet', description: 'Submit the separate ADB form alongside your university application.' },
      { step: 3, title: 'University Nomination', description: 'The university evaluates your application and sends a shortlist to the ADB for final approval.' }
    ],
    documentChecklist: [
      { name: 'Income Tax Return', consultantTip: 'Must prove financial need. Both your income and your family\\'s income will be scrutinized.', isMandatory: true },
      { name: 'Employer Endorsement', consultantTip: 'Crucial document proving you will return to your home country to implement what you learned.', isMandatory: true }
    ],
    timeline: [
      { date: 'Varies by Uni', event: 'Apply 6 Months Before Intake' },
      { date: 'Varies', event: 'ADB Reviews Nominations' }
    ],
    maintenanceRules: ['Must return to your home country for at least 2 years after completion.'],
    disbursementMethod: 'Managed by the host university.'
  },
  {
    id: '41', name: 'Rotary Peace Fellowship', amount: 'Fully Funded (Tuition, Room & Board)', amountValue: 40000,
    description: 'For leaders with work experience in peace and development. Fellows earn either a master’s degree or a certificate in peace and conflict studies.',
    deadline: '2025-05-15', requiredDocs: ['Rotary Club Endorsement', 'Resume', 'Essays'],
    previousWinners: 130, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 50,
    country: 'Global (Multiple)',
    eligibleUniversities: ['Duke (USA)', 'ICU (Japan)', 'Uppsala (Sweden)', 'University of Bradford (UK)', 'University of Queensland (Australia)'],
    eligibleCourses: ['Peace and Conflict Studies', 'International Development', 'Public Policy'],
    financialBreakdown: [
      { label: 'Room & Board', amount: 'Fully Covered', type: 'upfront' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Applied Field Experience', amount: 'Funded Internship', type: 'upfront' }
    ],
    consultantSecret: 'You cannot just apply online. You MUST be endorsed by your local Rotary Club. This means you need to start networking with Rotarians in your city months in advance. Attend their meetings, present your vision for peace, and secure their nomination. Without a strong district endorsement, the global committee won\\'t even read your file.',
    applicationSteps: [
      { step: 1, title: 'Connect with a Local Rotary Club', description: 'Find a club in your area and ask them to sponsor your application.' },
      { step: 2, title: 'Submit Application', description: 'Submit the online application to the Rotary Foundation by May 15.' },
      { step: 3, title: 'District Interview', description: 'Interview with your local Rotary district for endorsement.' }
    ],
    documentChecklist: [
      { name: 'Professional Experience Proof', consultantTip: 'Requires 3 years of related work experience for the Master\\'s program, and 5 years for the certificate program.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Application Opens' },
      { date: 'May 15', event: 'Application Deadline' },
      { date: 'November', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must complete an applied field experience (internship) during the program.'],
    disbursementMethod: 'Administered by the Rotary Foundation and the host Rotary Peace Center.'
  },
  {
    id: '42', name: 'KTH Scholarship', amount: 'Full Tuition Waiver', amountValue: 30000,
    description: 'Covers the full tuition fee for a one or two-year master\\'s programme at KTH Royal Institute of Technology.',
    deadline: '2025-01-15', requiredDocs: ['University Admissions Application', 'High GPA'],
    previousWinners: 30, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 90,
    country: 'Sweden',
    eligibleUniversities: ['KTH Royal Institute of Technology'],
    eligibleCourses: ['Engineering', 'Computer Science', 'Architecture', 'Biotechnology'],
    financialBreakdown: [
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Stipend', amount: 'None', type: 'upfront' }
    ],
    consultantSecret: 'Unlike the Swedish Institute (SISGP) scholarship, the KTH Scholarship does NOT cover living expenses. However, it is purely merit-based. If your university ranking is very high (e.g., top 5% of your class at a globally recognized university), you have a massive advantage. There is no interview or separate essay.',
    applicationSteps: [
      { step: 1, title: 'Apply to KTH', description: 'Apply via UniversityAdmissions.se and rank KTH as your first priority.' },
      { step: 2, title: 'Apply for Scholarship', description: 'Submit the separate scholarship application on the KTH website.' }
    ],
    documentChecklist: [
      { name: 'Academic Transcript', consultantTip: 'Your GPA is the primary deciding factor. Make sure your university\\'s grading scale is clearly explained.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Scholarship Application Opens' },
      { date: 'January 15', event: 'Scholarship Application Closes' },
      { date: 'April', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must pass your courses to keep the tuition waiver for the second year.'],
    disbursementMethod: 'Direct deduction from the tuition fee invoice.'
  },
  {
    id: '43', name: 'Pierre Elliott Trudeau Foundation Scholarship', amount: 'CAD 40,000/yr', amountValue: 40000,
    description: 'For outstanding doctoral candidates in the humanities and social sciences who are committed to solving issues of critical importance to Canada and the world.',
    deadline: '2024-12-01', requiredDocs: ['Research Proposal', '3 LORs', 'Leadership Essay'],
    previousWinners: 15, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'Canada',
    eligibleUniversities: ['All Canadian Universities'],
    eligibleCourses: ['Humanities', 'Social Sciences (PhD only)'],
    financialBreakdown: [
      { label: 'Annual Stipend', amount: 'CAD 40,000/yr (for 3 years)', type: 'monthly' },
      { label: 'Research/Travel Allowance', amount: 'CAD 20,000/yr', type: 'upfront' }
    ],
    consultantSecret: 'This is intensely focused on "Public Intellectuals." If your PhD research is purely theoretical and will only ever be read by 5 other academics, you will fail. You must prove how your research will influence public policy, media, or community action in Canada and globally.',
    applicationSteps: [
      { step: 1, title: 'Apply Directly', description: 'Apply directly to the Foundation. You do not need university nomination initially.' },
      { step: 2, title: 'Group Interview', description: 'Shortlisted candidates attend a unique group interview where they must collaborate with other applicants to solve a problem.' },
      { step: 3, title: 'Individual Interview', description: 'Final panel interview with prominent Canadian leaders.' }
    ],
    documentChecklist: [
      { name: 'Leadership & Civic Engagement Essay', consultantTip: 'Focus on how you translate complex academic ideas into actionable change in your community.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Application Opens' },
      { date: 'December', event: 'Application Closes' },
      { date: 'February', event: 'Interviews' },
      { date: 'May', event: 'Scholars Announced' }
    ],
    maintenanceRules: ['Must actively participate in the Foundation\\'s leadership program and events.'],
    disbursementMethod: 'Administered by the university.'
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + moreScholarships + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected seventh batch of global scholarship data!');
} else {
  console.error('Could not find the end of the array');
}
