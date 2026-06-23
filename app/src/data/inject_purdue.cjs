const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, 'e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts');
// Actually better to use absolute path provided directly
const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts";

let content = fs.readFileSync(absPath, 'utf8');

const purdueObject = `
  {
    id: 'purdue', name: 'Purdue University', country: 'USA', city: 'West Lafayette, IN',
    ranking: 43, acceptanceRate: 53, tuition: 31000,
    courses: ['Engineering', 'Computer Science', 'Business', 'Aviation', 'Agriculture', 'Science'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80', // generic uni image
    description: 'A prestigious Big Ten public research university known worldwide for its elite STEM programs, particularly Engineering and Computer Science.',
    hasScholarship: true, rating: 4.8,
    programs: [
      // --- ENGINEERING ---
      {
        id: 'pur-eng-1', name: 'M.S. Mechanical Engineering', category: 'Engineering', tuition: 31500, duration: '1.5 - 2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Purdue Grad School Portal',
            portalUrl: 'https://gradapply.purdue.edu/',
            applicationFee: '$75',
            deadlines: [
              { intake: 'Fall', date: 'December 15 (for funding) / May 1 (final)' },
              { intake: 'Spring', date: 'September 15' }
            ],
            steps: [
              { step: 1, title: 'Create Application', description: 'Start your application on the Purdue Graduate School portal.' },
              { step: 2, title: 'Upload Documents', description: 'Upload unofficial transcripts, SOP, Resume, and enter recommender details.', crucialTip: 'Purdue ME is highly competitive. Your SOP must clearly state your research interests and align with specific faculty members.' },
              { step: 3, title: 'Submit Official Scores', description: 'Send official GRE and TOEFL/IELTS scores via ETS to Purdue (Code: 1631).' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Minimum GPA of 3.2/4.0 expected', isMandatory: true },
            { name: 'GRE Scores', notes: 'Highly recommended for MS. Quant 160+ preferred.', isMandatory: false },
            { name: 'English Certificate', notes: 'TOEFL iBT 80+ or IELTS 6.5+', isMandatory: true },
            { name: '3 Letters of Recommendation', notes: 'Academic preferred', isMandatory: true },
            { name: 'Statement of Purpose', notes: '500-1000 words focusing on research goals', isMandatory: true }
          ],
          scholarships: [
            { name: 'Graduate Research Assistantship (GRA)', amount: 'Full Tuition + Stipend', deadline: 'December 15', chance: 'Very Competitive', description: 'Requires reaching out to professors directly with your research portfolio.' },
            { name: 'Teaching Assistantship (TA)', amount: 'Full Tuition + Stipend', deadline: 'December 15', chance: 'Competitive', description: 'Requires strong English speaking skills (often tested via a separate oral exam).' }
          ],
          visaProcess: {
            cost: '$185 (Visa Fee) + $350 (SEVIS Fee)',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '~$52,000 (Tuition + Living for 1 year)',
            steps: [
              { step: 1, title: 'Receive I-20', description: 'After admission, submit financial documents via the myISS portal to get your I-20.' },
              { step: 2, title: 'Pay SEVIS I-901 Fee', description: 'Pay the $350 fee online at FMJfee.com.' },
              { step: 3, title: 'Submit DS-160', description: 'Fill the non-immigrant visa application.' },
              { step: 4, title: 'Book OFC & Consular Interview', description: 'Book biometrics and interview at the US Embassy/Consulate.' }
            ],
            tips: [
              'US Visa officers look for "Non-Immigrant Intent". You must prove strong ties to your home country.',
              'Purdue is a highly respected STEM school, which drastically lowers the chance of visa rejection compared to lower-tier universities.',
              'Have your financial sponsor details crystal clear. If parents are funding, have their ITRs and liquid funds ready.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'On-campus grad housing (Hawkins Hall) fills up instantly. Look off-campus in West Lafayette along the CityBus routes.',
            insurance: 'Purdue Student Health Insurance Plan (PUSH) is mandatory unless you have an approved waiver.',
            residencePermit: 'Report to ISS (International Students and Scholars) with your passport, visa, and I-20 within 3 days of arrival.'
          }
        }
      },
      // --- COMPUTER SCIENCE ---
      {
        id: 'pur-cs-1', name: 'M.S. Computer Science', category: 'Science', tuition: 32000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Purdue Grad School Portal',
            portalUrl: 'https://gradapply.purdue.edu/',
            applicationFee: '$75',
            deadlines: [
              { intake: 'Fall', date: 'December 20' }
            ],
            steps: [
              { step: 1, title: 'Pre-requisite Check', description: 'Ensure you have a strong CS background (Data Structures, Algorithms, OS, Compilers).' },
              { step: 2, title: 'Application Submission', description: 'Submit via the portal.', crucialTip: 'Purdue CS receives thousands of applications. Focus heavily on published research or top-tier tech internships to stand out.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'High GPA expected (3.5+)', isMandatory: true },
            { name: 'GRE Scores', notes: 'Optional but strongly encouraged (Quant 165+)', isMandatory: false },
            { name: 'TOEFL/IELTS', notes: 'TOEFL 80 or IELTS 6.5 minimum', isMandatory: true },
            { name: 'SOP & 3 LORs', notes: 'Research focused', isMandatory: true }
          ],
          scholarships: [
            { name: 'Assistantships (TA/RA)', amount: 'Full Tuition + $2,500/mo Stipend', deadline: 'December 20', chance: 'Competitive', description: 'Covers all tuition and provides a living stipend.' }
          ],
          visaProcess: {
            cost: '$535 (SEVIS + Visa)',
            processingTime: '2 - 6 weeks',
            financialProofRequired: '~$55,000 for I-20',
            steps: [
              { step: 1, title: 'I-20 Issuance', description: 'Show $55k in liquid funds.' },
              { step: 2, title: 'DS-160 & Fees', description: 'Complete forms and pay fees.' },
              { step: 3, title: 'F-1 Visa Interview', description: 'Be ready to explain why Purdue CS over others.' }
            ],
            tips: ['If your research involves AI, Cryptography, or Cybersecurity, be prepared for administrative processing (221g). Carry your advisor\\'s letter and detailed resume.']
          },
          postArrival: {
            housingTips: 'Look at apartments near Chauncey Village or Wabash Landing.',
            insurance: 'Purdue Health Plan required.',
            residencePermit: 'F-1 check-in required upon arrival.'
          }
        }
      },
      // --- BUSINESS ---
      {
        id: 'pur-bus-1', name: 'MBA (Daniels School of Business)', category: 'Business', tuition: 48000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Daniels Application Portal',
            portalUrl: 'https://business.purdue.edu/',
            applicationFee: '$75',
            deadlines: [
              { intake: 'Round 1', date: 'November 15' },
              { intake: 'Round 2', date: 'January 15' },
              { intake: 'Round 3', date: 'March 1' }
            ],
            steps: [
              { step: 1, title: 'Submit Application', description: 'Includes essays, video interview (Kira Talent), and resume.' },
              { step: 2, title: 'Interview Invitation', description: 'If shortlisted, you will be invited for an official admissions interview.', crucialTip: 'The Kira Talent video assessment is just as important as the essays. Practice speaking clearly to a webcam under a time limit.' }
            ]
          },
          requiredDocuments: [
            { name: 'GMAT / GRE', notes: 'GMAT preferred. Average is ~640.', isMandatory: true },
            { name: 'Resume', notes: '2-5 years of work experience expected.', isMandatory: true },
            { name: 'Essays', notes: '2 required essays on leadership and career goals.', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL 93+ or IELTS 7.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Merit Scholarships', amount: 'Partial to Full Tuition', deadline: 'Round 1/2', chance: 'High', description: 'Automatically considered based on GMAT and interview performance.' },
            { name: 'Graduate Assistantships', amount: 'Partial Tuition + Stipend', deadline: 'Varies', chance: 'Medium', description: 'Work 10-20 hours a week in an administrative or research capacity.' }
          ],
          visaProcess: {
            cost: '$535 total',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '~$75,000 for I-20',
            steps: [
              { step: 1, title: 'Show Funds for I-20', description: 'MBA is expensive; you need to show substantial liquid funds or an approved loan letter (e.g. Prodigy/MPOWER).' },
              { step: 2, title: 'DS-160 & Interview', description: 'Book and attend the F-1 interview.' }
            ],
            tips: ['MBA students are heavily scrutinized for their post-MBA plans. Make sure you clearly articulate why this MBA will help you achieve a higher position *in your home country* to satisfy the non-immigrant intent.']
          },
          postArrival: {
            housingTips: 'Most MBA students prefer slightly quieter off-campus housing like Provenance or apartments in Lafayette.',
            insurance: 'Mandatory university health insurance.',
            residencePermit: 'Mandatory ISS F-1 check-in.'
          }
        }
      },
      // --- UNDERGRADUATE ---
      {
        id: 'pur-ug-1', name: 'B.S. Engineering (First-Year)', category: 'Engineering', tuition: 31000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Common App',
            portalUrl: 'https://www.commonapp.org/',
            applicationFee: '$60',
            deadlines: [
              { intake: 'Early Action', date: 'November 1 (Crucial for Engineering & CS)' },
              { intake: 'Regular Decision', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'Common App', description: 'Fill out the Common App and select Purdue.', crucialTip: 'If you want Engineering, CS, or Nursing, you MUST apply by the November 1 Early Action deadline. These programs fill up completely in Early Action.' },
              { step: 2, title: 'Purdue Questions', description: 'Answer the Purdue specific supplemental essays.' },
              { step: 3, title: 'Submit Test Scores', description: 'Purdue is currently TEST EXPECTED. You must submit SAT or ACT scores.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: 'Must include 9-12 grades', isMandatory: true },
            { name: 'SAT or ACT Score', notes: 'Mandatory', isMandatory: true },
            { name: 'English Proficiency', notes: 'TOEFL 80+ or IELTS 6.5+', isMandatory: true },
            { name: 'Common App Essay', notes: 'Personal statement', isMandatory: true }
          ],
          scholarships: [
            { name: 'Purdue Merit Scholarships', amount: 'Varies', deadline: 'Nov 1', chance: 'Very Low', description: 'Purdue offers extremely limited financial aid to international undergraduate students. Expect to pay full out-of-state tuition.' }
          ],
          visaProcess: {
            cost: '$535',
            processingTime: '2-4 weeks',
            financialProofRequired: '~$50,000 for 1st year',
            steps: [
              { step: 1, title: 'Get I-20', description: 'Upload financial proofs to the portal.' },
              { step: 2, title: 'Interview', description: 'Attend the F-1 visa interview.' }
            ],
            tips: ['Undergraduates must show that their parents have enough stable income to support 4 years of education, not just the first year.']
          },
          postArrival: {
            housingTips: 'Freshmen usually live on campus in dorms (Cary Quad, Earhart, etc.). Apply for housing the moment you accept your offer.',
            insurance: 'PUSH Insurance mandatory.',
            residencePermit: 'F-1 check-in required.'
          }
        }
      }
    ]
  }
`;

// Insert the object before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + purdueObject + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected Purdue University data!');
} else {
  console.error('Could not find the end of the array');
}
