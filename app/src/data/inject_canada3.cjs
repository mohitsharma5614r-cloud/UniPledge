const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const canadaUnis = `,
  {
    id: 'uottawa-ca',
    name: 'University of Ottawa',
    country: 'Canada',
    city: 'Ottawa',
    ranking: 203,
    acceptanceRate: 42,
    tuition: 36000,
    courses: ['Computer Science', 'Public Policy', 'Engineering', 'Law'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    description: 'The largest bilingual (English-French) university in the world, located in Canada\\'s capital. Unbeatable for government co-ops and tech jobs in "Silicon Valley North" (Kanata).',
    programs: [
      {
        id: 'uottawa-mcs',
        name: 'Master of Computer Science (MCS)',
        category: 'Computer Science',
        language: 'English',
        duration: '2 Years',
        tuition: 26000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'uoZone',
            portalUrl: 'https://www.uottawa.ca/graduate-studies/programs-admission/apply',
            applicationFee: '$110 CAD',
            deadlines: [
              { intake: 'Fall', date: 'January 31' }
            ],
            steps: [
              { step: 1, title: 'Check OCICS', description: 'uOttawa and Carleton University share a joint institute (OCICS) for Computer Science. You can take courses at both.' },
              { step: 2, title: 'Submit via OUAC', description: 'Apply through the Ontario Universities Application Centre.' },
              { step: 3, title: 'uoZone Upload', description: 'Receive your uoZone credentials within 10 days to upload documents.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Must be officially translated if not in English or French.' },
            { name: '2 Academic References', isMandatory: true, notes: 'Submitted digitally via uoZone.' },
            { name: 'Resume', isMandatory: true, notes: 'Highlight technical projects.' }
          ],
          scholarships: [
            { name: 'International Admission Scholarship', amount: 'Variable', chance: 'High', description: 'Automatically awarded to international students studying in French or in specific programs.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'PAL Issuance', description: 'Request your Provincial Attestation Letter from uOttawa.' },
              { step: 2, title: 'IRCC Application', description: 'Apply for the Study Permit.' }
            ],
            tips: [
              'Ottawa is in Ontario, meaning it falls under the same PAL quota system as Toronto. Apply for your visa immediately to secure your PAL spot.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'queens-ca',
    name: 'Queen\\'s University',
    country: 'Canada',
    city: 'Kingston',
    ranking: 209,
    acceptanceRate: 42,
    tuition: 38000,
    courses: ['Business (Smith)', 'Engineering', 'Health Sciences'],
    image: 'https://images.unsplash.com/photo-1590424558550-9d1a3c773950?auto=format&fit=crop&q=80&w=800',
    description: 'A prestigious, historic university with a fiercely loyal alumni network. The Smith School of Business is one of the top business schools in North America.',
    programs: [
      {
        id: 'queens-mib',
        name: 'Master of International Business',
        category: 'Business',
        language: 'English',
        duration: '1 Year',
        tuition: 42000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Smith Portal',
            portalUrl: 'https://smith.queensu.ca/grad_studies/mib/index.php',
            applicationFee: '$100 CAD',
            deadlines: [
              { intake: 'Fall', date: 'Rolling admissions, but international students must apply by March 1' }
            ],
            steps: [
              { step: 1, title: 'Initial Assessment', description: 'Submit an online profile for review by an admissions advisor.' },
              { step: 2, title: 'Formal Application', description: 'Complete the application and submit the required essays.' },
              { step: 3, title: 'Video Assessment', description: 'Kira Talent video interview (behavioral and impromptu questions).' }
            ]
          },
          requiredDocuments: [
            { name: 'Video Interview', isMandatory: true, notes: 'Done via Kira Talent platform.' },
            { name: 'References', isMandatory: true, notes: '2 professional or academic.' },
            { name: 'Resume', isMandatory: true, notes: 'Undergraduate degree in business preferred.' }
          ],
          scholarships: [
            { name: 'Smith Scholarships', amount: 'Up to $10,000', chance: 'Medium', description: 'Merit-based, assessed upon admission.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'Accept Offer', description: 'Pay the non-refundable deposit.' },
              { step: 2, title: 'Study Permit', description: 'Submit via IRCC.' }
            ],
            tips: [
              'Business programs at Queen\\'s are extremely fast-paced. Secure housing in Kingston (which has a very low vacancy rate) before your visa even arrives.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'dalhousie-ca',
    name: 'Dalhousie University',
    country: 'Canada',
    city: 'Halifax',
    ranking: 298,
    acceptanceRate: 60,
    tuition: 28000,
    courses: ['Marine Biology', 'Computer Science', 'Engineering', 'Medicine'],
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800',
    description: 'The premier research university of Atlantic Canada. Located in the beautiful coastal city of Halifax, it\\'s famous for ocean research and a growing tech sector.',
    programs: [
      {
        id: 'dal-macs',
        name: 'Master of Applied Computer Science (MACS)',
        category: 'Computer Science',
        language: 'English',
        duration: '16 Months',
        tuition: 26000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Dal Online',
            portalUrl: 'https://www.dal.ca/admissions/graduate/apply.html',
            applicationFee: '$115 CAD',
            deadlines: [
              { intake: 'Fall', date: 'April 1' },
              { intake: 'Winter', date: 'August 31' }
            ],
            steps: [
              { step: 1, title: 'Online App', description: 'Submit via the Dalhousie application portal.' },
              { step: 2, title: 'Document Upload', description: 'Upload all supporting materials.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Must be translated if not in English.' },
            { name: '2 References', isMandatory: true, notes: 'At least one academic.' },
            { name: 'CV/Resume', isMandatory: true, notes: 'Focus on technical/applied skills since MACS is non-thesis.' },
            { name: 'IELTS/TOEFL', isMandatory: true, notes: 'IELTS 7.0 minimum.' }
          ],
          scholarships: [
            { name: 'Nova Scotia Graduate Scholarships', amount: 'Up to $10,000', chance: 'Low', description: 'Highly competitive provincial scholarship.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'Acceptance', description: 'Pay the $200 CAD admission deposit.' },
              { step: 2, title: 'Apply for Study Permit', description: 'Use the official LOA from Dal.' }
            ],
            tips: [
              'Nova Scotia is heavily promoting immigration through the Atlantic Immigration Program (AIP). Studying in Halifax gives you a massive advantage for PR later.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'uvic-ca',
    name: 'University of Victoria',
    country: 'Canada',
    city: 'Victoria',
    ranking: 322,
    acceptanceRate: 63,
    tuition: 29000,
    courses: ['Engineering', 'Computer Science', 'Earth Sciences', 'Business'],
    image: 'https://images.unsplash.com/photo-1519452336696-24ba04cb31ec?auto=format&fit=crop&q=80&w=800',
    description: 'Located on Vancouver Island, UVic boasts one of the mildest climates in Canada. Known for an extremely robust mandatory Co-op program across engineering and CS.',
    programs: [
      {
        id: 'uvic-meng',
        name: 'Master of Engineering in Telecommunications',
        category: 'Engineering',
        language: 'English',
        duration: '2 Years',
        tuition: 19000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'My UVic App',
            portalUrl: 'https://www.uvic.ca/graduate/admissions/how-to-apply/index.php',
            applicationFee: '$169 CAD',
            deadlines: [
              { intake: 'Fall', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Application', description: 'Submit via the UVic online portal.' },
              { step: 2, title: 'Assessment', description: 'Wait for departmental assessment. MEng is course-based, so no supervisor is needed.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum B average over last two years.' },
            { name: '2 References', isMandatory: true, notes: 'Academic or professional.' },
            { name: 'English Test', isMandatory: true, notes: 'IELTS 6.5 minimum (no band under 6.0).' }
          ],
          scholarships: [
            { name: 'UVic Graduate Award', amount: 'Variable', chance: 'Medium', description: 'Awarded to students with a GPA over 7.0/9.0.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'Accept Offer', description: 'Download your LOA.' },
              { step: 2, title: 'Study & Work Permit', description: 'Apply for BOTH a Study Permit and Co-op Work Permit simultaneously.' }
            ],
            tips: [
              'UVic requires a Co-op. Your LOA will explicitly state that a co-op is a mandatory part of the degree. You must upload this LOA in the Co-op Work Permit slot on the IRCC portal to avoid massive delays later.'
            ]
          }
        }
      }
    ]
  }`;

const result = data.replace(/\];\s*$/, canadaUnis + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Canada part 3.');
