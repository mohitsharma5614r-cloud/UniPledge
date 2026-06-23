const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const canadaUnis = `,
  {
    id: 'ualberta-ca',
    name: 'University of Alberta',
    country: 'Canada',
    city: 'Edmonton',
    ranking: 111,
    acceptanceRate: 58,
    tuition: 30000,
    courses: ['Engineering', 'Computer Science', 'Business', 'Nursing'],
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800',
    description: 'A top 5 Canadian university known for its massive research output, especially in Artificial Intelligence, Energy, and Health Sciences. Located in the capital of Alberta.',
    programs: [
      {
        id: 'ualberta-meng-me',
        name: 'Master of Engineering (MEng) in Mechanical Engineering',
        category: 'Engineering',
        language: 'English',
        duration: '1-2 Years',
        tuition: 28000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'GSMS Portal',
            portalUrl: 'https://www.ualberta.ca/graduate-studies/prospective-students/apply.html',
            applicationFee: '$135 CAD',
            deadlines: [
              { intake: 'Fall', date: 'March 1' },
              { intake: 'Winter', date: 'July 1' }
            ],
            steps: [
              { step: 1, title: 'Check Requirements', description: 'Ensure your CGPA meets the minimum 3.0/4.0 on the most recent two years of full-time study.' },
              { step: 2, title: 'Submit Online', description: 'Upload all documents to the GSMS portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Upload unofficial first; official only needed upon admission.' },
            { name: '3 Reference Letters', isMandatory: true, notes: 'Must be from academic or professional supervisors.' },
            { name: 'CV/Resume', isMandatory: true, notes: 'Include all publications and work experience.' },
            { name: 'English Proficiency', isMandatory: true, notes: 'IELTS 6.5 (no band < 6.0) or TOEFL 90.' }
          ],
          scholarships: [
            { name: 'UAlberta Master\\'s Entrance Scholarship', amount: '$17,500', chance: 'Medium', description: 'Stipend for incoming students with excellent academic records.' },
            { name: 'Graduate Fellowship', amount: 'Variable', chance: 'Medium', description: 'Departmental funding often allocated automatically upon admission.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD + $85 Biometrics',
            steps: [
              { step: 1, title: 'Letter of Acceptance', description: 'Use your official UAlberta LOA.' },
              { step: 2, title: 'Provincial Attestation Letter', description: 'Request PAL through the UAlberta Bear Tracks portal if your program is not exempt.' },
              { step: 3, title: 'IRCC Application', description: 'Submit via the IRCC portal.' }
            ],
            tips: [
              'Alberta has a lower cost of living than BC or Ontario, making financial proof slightly easier to manage once you arrive, but IRCC still requires the flat $20,635 CAD upfront.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'ucalgary-ca',
    name: 'University of Calgary',
    country: 'Canada',
    city: 'Calgary',
    ranking: 182,
    acceptanceRate: 20,
    tuition: 26000,
    courses: ['Engineering', 'Business', 'Kinesiology', 'Data Science'],
    image: 'https://images.unsplash.com/photo-1519452336696-24ba04cb31ec?auto=format&fit=crop&q=80&w=800',
    description: 'Located in Canada\\'s energy capital, UCalgary is a young, dynamic university with incredibly strong ties to industry and a high graduate employment rate.',
    programs: [
      {
        id: 'ucalgary-mds',
        name: 'Master of Data Science and Analytics',
        category: 'Data Science',
        language: 'English',
        duration: '16 Months',
        tuition: 32000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'UCalgary Student Centre',
            portalUrl: 'https://grad.ucalgary.ca/future-students/how-to-apply',
            applicationFee: '$145 CAD',
            deadlines: [
              { intake: 'Fall', date: 'March 15' }
            ],
            steps: [
              { step: 1, title: 'Online Application', description: 'Fill out the initial application and pay the fee.' },
              { step: 2, title: 'eID Creation', description: 'Create your IT account to access the Student Centre.' },
              { step: 3, title: 'Document Upload', description: 'Upload all supporting materials.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree Certificates', isMandatory: true, notes: 'Must show degree conferred.' },
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum 3.0 GPA over last two years.' },
            { name: 'Statement of Interest', isMandatory: true, notes: 'Explain why data science and why Calgary.' },
            { name: 'English Test', isMandatory: true, notes: 'IELTS 6.5 or equivalent.' }
          ],
          scholarships: [
            { name: 'Eyes High International Doctoral/Master\\'s Scholarship', amount: 'Up to $12,000', chance: 'Low', description: 'Highly competitive, for top-tier research students.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD + $85 Biometrics',
            steps: [
              { step: 1, title: 'Accept Offer & Pay Deposit', description: 'Most professional programs require a $500-$1000 deposit to secure your seat and trigger the LOA.' },
              { step: 2, title: 'Apply to IRCC', description: 'Submit study permit application.' }
            ],
            tips: [
              'Make sure your deposit payment receipt is included with your visa application as proof of financial commitment.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'western-ca',
    name: 'Western University',
    country: 'Canada',
    city: 'London',
    ranking: 114,
    acceptanceRate: 58,
    tuition: 38000,
    courses: ['Business (Ivey)', 'Medicine', 'Engineering', 'Social Sciences'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    description: 'Renowned for its beautiful campus and the elite Ivey Business School. Offers a massive, vibrant student community in London, Ontario.',
    programs: [
      {
        id: 'ivey-mba',
        name: 'Ivey MBA',
        category: 'Business',
        language: 'English',
        duration: '1 Year',
        tuition: 126500,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Ivey Portal',
            portalUrl: 'https://www.ivey.uwo.ca/mba/admissions/',
            applicationFee: '$150 CAD',
            deadlines: [
              { intake: 'March', date: 'September / November / January rounds' }
            ],
            steps: [
              { step: 1, title: 'Pre-Assessment', description: 'Submit your resume for a free profile evaluation before applying.' },
              { step: 2, title: 'Full Application', description: 'Essays, GMAT, and References.' },
              { step: 3, title: 'Interview', description: 'By invitation only. Highly behavioral.' }
            ]
          },
          requiredDocuments: [
            { name: 'GMAT/GRE', isMandatory: true, notes: 'Competitive GMAT score (usually 660+).' },
            { name: 'Resume', isMandatory: true, notes: 'Minimum 2 years full-time work experience required.' },
            { name: 'Essays', isMandatory: true, notes: 'Leadership and impact focused.' }
          ],
          scholarships: [
            { name: 'Ivey MBA Scholarships', amount: '$10k - $65k', chance: 'Medium', description: 'Merit-based, automatically assessed during admission.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + $126,500 (Tuition)',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'Proving Funds', description: 'MBA programs are expensive. You must clearly demonstrate access to liquid funds or sanctioned education loans.' },
              { step: 2, title: 'IRCC Portal', description: 'Apply for the Study Permit.' }
            ],
            tips: [
              'Because of the high tuition, IRCC scrutinizes financial capacity heavily for MBA candidates. Ensure loan sanction letters are explicitly clear.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'sfu-ca',
    name: 'Simon Fraser University',
    country: 'Canada',
    city: 'Burnaby',
    ranking: 318,
    acceptanceRate: 59,
    tuition: 32000,
    courses: ['Computer Science', 'Business', 'Interactive Arts', 'Criminology'],
    image: 'https://images.unsplash.com/photo-1590424558550-9d1a3c773950?auto=format&fit=crop&q=80&w=800',
    description: 'Consistently ranked as Canada\\'s top comprehensive university. Known for its strong co-op programs and stunning campus atop Burnaby Mountain.',
    programs: [
      {
        id: 'sfu-msc-cs',
        name: 'MSc in Computing Science',
        category: 'Computer Science',
        language: 'English',
        duration: '2 Years',
        tuition: 11000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'SFU Grad Application',
            portalUrl: 'https://www.sfu.ca/gradstudies/apply.html',
            applicationFee: '$125 CAD',
            deadlines: [
              { intake: 'Fall', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'Supervisor Selection', description: 'Identify at least one faculty member whose research aligns with yours.' },
              { step: 2, title: 'Apply', description: 'Submit via SFU goSFU portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum 3.0 CGPA (B average).' },
            { name: 'Statement of Purpose', isMandatory: true, notes: 'Specify research intent and supervisor alignment.' }
          ],
          scholarships: [
            { name: 'Graduate Dean\\'s Entrance Scholarship', amount: '$21,000/yr', chance: 'Low', description: 'For exceptionally highly qualified incoming students.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'PAL Request', description: 'SFU will coordinate the Provincial Attestation Letter if applicable.' },
              { step: 2, title: 'IRCC Application', description: 'Standard study permit process.' }
            ],
            tips: [
              'BC is actively managing PAL allocations. Keep close communication with SFU\\'s International Services for Students (ISS) regarding your PAL status.'
            ]
          }
        }
      }
    ]
  }`;

const result = data.replace(/\];\s*$/, canadaUnis + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Canada part 2.');
