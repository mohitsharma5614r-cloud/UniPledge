const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts";
let content = fs.readFileSync(absPath, 'utf8');

const swissObjects = `
  {
    id: 'eth-zurich', name: 'ETH Zurich', country: 'Switzerland', city: 'Zurich',
    ranking: 7, acceptanceRate: 27, tuition: 1500,
    courses: ['Computer Science', 'Data Science', 'Robotics', 'Mechanical Engineering', 'Architecture', 'Physics'],
    image: 'https://images.unsplash.com/photo-1590400185973-5f048d0ab47c?w=800&q=80',
    description: 'One of the top universities in the world, renowned for cutting-edge STEM research, famously associated with Albert Einstein. Offers incredibly low tuition with elite education.',
    hasScholarship: true, rating: 4.9,
    programs: [
      {
        id: 'eth-cs-1', name: 'M.Sc. Computer Science', category: 'Science', tuition: 1460, duration: '1.5 - 2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'eApply (ETH Zurich)',
            portalUrl: 'https://eapply.ethz.ch/',
            applicationFee: 'CHF 150',
            deadlines: [
              { intake: 'Autumn (International)', date: 'November 1 - December 15' }
            ],
            steps: [
              { step: 1, title: 'Check Profile Requirements', description: 'ETH requires an exact match of ECTS credits from your Bachelor degree to theirs.', crucialTip: 'If your Bachelor did not cover advanced Mathematics and Theoretical Computer Science heavily, you will be rejected or given extensive pre-requisite courses.' },
              { step: 2, title: 'eApply Submission', description: 'Upload all documents on eApply. No physical documents required initially.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Top 5% of class expected', isMandatory: true },
            { name: 'Course Description / Syllabus', notes: 'CRITICAL for credit mapping', isMandatory: true },
            { name: 'GRE', notes: 'Required for students whose Bachelor is not from a Bologna-system university', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 7.0 or TOEFL 100+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Excellence Scholarship & Opportunity Programme (ESOP)', amount: 'CHF 12,000/sem + Tuition Waiver', deadline: 'December 15', chance: 'Extremely Competitive', description: 'Requires a pre-proposal for your Master thesis.' }
          ],
          visaProcess: {
            cost: '€80 (Swiss Embassy)',
            processingTime: '8 - 12 weeks',
            financialProofRequired: 'CHF 21,000',
            steps: [
              { step: 1, title: 'Accept Offer & Pay Deposit', description: 'Pay the mandatory semester fee to get the enrollment letter.' },
              { step: 2, title: 'Submit Visa Type D', description: 'Apply at the Swiss Consulate/VFS.' }
            ],
            tips: [
              'Swiss visa processing takes famously long (cantonal migration offices review it). Apply the DAY you receive your admission.',
              'Funds MUST be shown in a bank account under your own name, and the bank must be recognized internationally.'
            ],
            embassyLink: 'https://www.eda.admin.ch/eda/en/fdfa.html'
          },
          postArrival: {
            housingTips: 'Zurich has a severe housing crisis. Register on WOKO and Juwo the exact moment you get admission.',
            insurance: 'Swiss health insurance is mandatory and expensive (~CHF 80-100/month with student exemptions like Swisscare).',
            residencePermit: 'Register at the Kreisbüro (city district office) within 14 days.'
          }
        }
      },
      {
        id: 'eth-rob-1', name: 'M.Sc. Robotics, Systems and Control', category: 'Engineering', tuition: 1460, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'eApply',
            portalUrl: 'https://eapply.ethz.ch/',
            applicationFee: 'CHF 150',
            deadlines: [
              { intake: 'Autumn', date: 'November 1 - December 15' }
            ],
            steps: [
              { step: 1, title: 'Submit Application', description: 'Upload all specific course mapping for Mechanical/EE equivalents.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'Excellent GPA', isMandatory: true },
            { name: 'GRE', notes: 'Required for non-European degrees', isMandatory: true },
            { name: 'IELTS 7.0', notes: 'English proficiency', isMandatory: true }
          ],
          scholarships: [
            { name: 'ESOP', amount: 'Full funding', deadline: 'Dec 15', chance: 'Low', description: 'Top 1% of applicants.' }
          ],
          visaProcess: {
            cost: 'CHF 88',
            processingTime: '2-3 Months',
            financialProofRequired: 'CHF 21,000 in your personal account',
            steps: [
              { step: 1, title: 'National Visa D', description: 'Apply at Swiss Embassy.' }
            ],
            tips: ['Cantonal approval in Zurich can take 10 weeks. Do not delay.']
          },
          postArrival: {
            housingTips: 'Apply for WOKO student housing immediately.',
            insurance: 'Swisscare for international students.',
            residencePermit: 'B-Permit application within 14 days.'
          }
        }
      }
    ]
  },
  {
    id: 'epfl', name: 'EPFL (École Polytechnique Fédérale de Lausanne)', country: 'Switzerland', city: 'Lausanne',
    ranking: 14, acceptanceRate: 20, tuition: 1560,
    courses: ['Data Science', 'Life Sciences', 'Microengineering', 'Physics', 'Computer Science'],
    image: 'https://images.unsplash.com/photo-1596423735880-5c6fa71abf4d?w=800&q=80',
    description: 'The French-speaking counterpart to ETH Zurich, EPFL is situated by Lake Geneva and is a global leader in technology, AI, and Life Sciences.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'epfl-ds-1', name: 'M.Sc. Data Science', category: 'Computer Science', tuition: 1560, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'EPFL Online Application',
            portalUrl: 'https://www.epfl.ch/education/admission/',
            applicationFee: 'CHF 150',
            deadlines: [
              { intake: 'Autumn (Intl)', date: 'Mid-November - Mid-December' },
              { intake: 'Spring (Intl)', date: 'Mid-March - Mid-April' }
            ],
            steps: [
              { step: 1, title: 'Fill Form', description: 'Enter details and three references.' },
              { step: 2, title: 'Recommendation Letters', description: 'Referees must upload their letters directly to the portal.', crucialTip: 'EPFL places massive weight on the reputation of your referees and your specific research experience.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'Must show rank in class if possible', isMandatory: true },
            { name: '3 Recommendation Letters', notes: 'Academic preferred', isMandatory: true },
            { name: 'SOP', notes: 'Max 2 pages', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 7.0 recommended, not strictly mandatory if degree was in English', isMandatory: false }
          ],
          scholarships: [
            { name: 'Excellence Fellowship', amount: 'CHF 10,000/sem', deadline: 'With application', chance: 'Competitive', description: 'Automatic consideration for top applicants.' }
          ],
          visaProcess: {
            cost: 'CHF 88',
            processingTime: '8-12 weeks',
            financialProofRequired: 'CHF 24,000 (Vaud Canton is slightly stricter)',
            steps: [
              { step: 1, title: 'Submit Visa D', description: 'Through local Swiss embassy.' },
              { step: 2, title: 'Cantonal Approval', description: 'Sent to Canton of Vaud for authorization.' }
            ],
            tips: ['Lausanne (Canton of Vaud) requires strict proof of funds. Avoid showing loans; liquid cash in your own name is highly preferred.'],
            embassyLink: 'https://www.eda.admin.ch/'
          },
          postArrival: {
            housingTips: 'FMEL is the official student housing network in Lausanne. Getting a room is a lottery, register as soon as possible.',
            insurance: 'Exemption via Swisscare is possible.',
            residencePermit: 'Register at the Commune (Contrôle des habitants) within 8 days.'
          }
        }
      }
    ]
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + swissObjects + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected Swiss University data!');
} else {
  console.error('Could not find the end of the array');
}
