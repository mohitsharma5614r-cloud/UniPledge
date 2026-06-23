const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const canadaUnis = `,
  {
    id: 'ubc-ca',
    name: 'University of British Columbia',
    country: 'Canada',
    city: 'Vancouver',
    ranking: 34,
    acceptanceRate: 52,
    tuition: 45000,
    courses: ['Computer Science', 'Data Science', 'Business', 'Engineering'],
    image: 'https://images.unsplash.com/photo-1590424558550-9d1a3c773950?auto=format&fit=crop&q=80&w=800',
    description: 'A global center for research and teaching, consistently ranked among the top 40 universities in the world. Located in Vancouver, Canada\\'s tech hub.',
    programs: [
      {
        id: 'ubc-cs',
        name: 'MSc in Computer Science',
        category: 'Computer Science',
        language: 'English',
        duration: '2 Years',
        tuition: 9500,
        detailedInfo: {
          applicationInfo: {
            portalName: 'UBC Graduate Portal',
            portalUrl: 'https://www.grad.ubc.ca/prospective-students/application-admission',
            applicationFee: '$168 CAD (International)',
            deadlines: [
              { intake: 'Fall (September)', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Find a Supervisor', description: 'Crucial for MSc! You must secure a faculty supervisor willing to fund you before you apply.', crucialTip: 'Cold-email professors starting in September. Do not send generic templates; read their recent papers and propose a specific research angle.' },
              { step: 2, title: 'Online Application', description: 'Submit via UBC Graduate Studies.' },
              { step: 3, title: 'Submit Documents', description: 'Upload transcripts, CV, and statement of intent.' }
            ]
          },
          requiredDocuments: [
            { name: 'Statement of Intent', isMandatory: true, notes: 'Max 2 pages detailing your research interest and proposed supervisor.' },
            { name: 'Three Reference Letters', isMandatory: true, notes: 'At least two must be academic.' },
            { name: 'Transcripts', isMandatory: true, notes: 'From all post-secondary institutions.' },
            { name: 'TOEFL/IELTS', isMandatory: true, notes: 'IELTS minimum 7.0 overall (no band under 6.5).' }
          ],
          scholarships: [
            { name: 'Graduate Support Initiative (GSI)', amount: 'Variable', chance: 'High', description: 'Automatically considered if admitted. Usually covers the tuition cost.', deadline: 'Automatic' },
            { name: 'International Tuition Award', amount: '$3,200/year', chance: 'Guaranteed', description: 'Automatically given to all international students in research-based master\\'s programs.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition for Year 1',
            processingTime: '8-12 weeks',
            cost: '$150 CAD + $85 Biometrics',
            steps: [
              { step: 1, title: 'Get Provincial Attestation Letter (PAL)', description: 'UBC will provide this with your admission offer.' },
              { step: 2, title: 'Gather Financials', description: 'Use a GIC (Guaranteed Investment Certificate) to prove your living expenses to the IRCC.' },
              { step: 3, title: 'Apply for Study Permit via IRCC', description: 'Create a GCKey account and submit online.' },
              { step: 4, title: 'Biometrics & Medical', description: 'Complete an upfront medical exam for faster processing.' }
            ],
            tips: [
              'The new IRCC cap rules require a PAL (Provincial Attestation Letter). Master\\'s and PhD students are exempt, but check IRCC updates frequently.',
              'Use the Student Direct Stream (SDS) if you are from eligible countries (India, Pakistan, etc.) for a 20-day processing time. Requires $20,635 CAD GIC and upfront tuition payment.'
            ],
            embassyLink: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'
          },
          postArrival: {
            housingTips: 'Vancouver is extremely expensive. Apply for UBC on-campus housing (Year Round) immediately upon receiving your offer. It has a massive waitlist.',
            insurance: 'iMED (mandatory for first 3 months) then MSP (Medical Services Plan of BC).',
            residencePermit: 'Your Study Permit will be issued at the border (Port of Entry) when you land. Make sure you have your Letter of Introduction and Offer Letter in your carry-on.'
          }
        }
      }
    ]
  },
  {
    id: 'uwaterloo-ca',
    name: 'University of Waterloo',
    country: 'Canada',
    city: 'Waterloo',
    ranking: 112,
    acceptanceRate: 53,
    tuition: 48000,
    courses: ['Computer Science', 'Software Engineering', 'Mathematics', 'AI'],
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    description: 'Renowned globally for its cooperative education (co-op) programs and its heavy focus on STEM. A major feeder to Silicon Valley.',
    programs: [
      {
        id: 'uwaterloo-mmath-cs',
        name: 'Master of Mathematics (MMath) in Computer Science',
        category: 'Computer Science',
        language: 'English',
        duration: '1-2 Years',
        tuition: 23000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Waterloo Quest',
            portalUrl: 'https://uwaterloo.ca/graduate-studies-postdoctoral-affairs/future-students/programs/computer-science-mmath-waterloo',
            applicationFee: '$125 CAD',
            deadlines: [
              { intake: 'Fall', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Find a Supervisor', description: 'Required for thesis option.' },
              { step: 2, title: 'Submit Application', description: 'Via the Ontario Universities Application Centre (OUAC).' },
              { step: 3, title: 'Quest Portal', description: 'Upload supporting documents via Waterloo\\'s Quest system.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum 78% overall standing in undergrad.' },
            { name: '3 References', isMandatory: true, notes: 'At least two academic.' },
            { name: 'Resume', isMandatory: true, notes: 'Highlight programming and research experience.' },
            { name: 'IELTS/TOEFL', isMandatory: true, notes: 'IELTS 7.5 overall (Writing 7.0, Speaking 7.0).' }
          ],
          scholarships: [
            { name: 'David R. Cheriton Graduate Scholarship', amount: '$10,000/yr', chance: 'Medium', description: 'Awarded to top incoming students.' },
            { name: 'International Master\\'s Award of Excellence', amount: '$2,500/term', chance: 'Medium', description: 'Valued at up to $12,500 over 5 terms.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD + $85 Biometrics',
            steps: [
              { step: 1, title: 'Letter of Acceptance', description: 'Download official LOA from Quest.' },
              { step: 2, title: 'GIC Account', description: 'Transfer $20,635 CAD to a Canadian bank.' },
              { step: 3, title: 'IRCC Application', description: 'Apply via SDS if eligible.' }
            ],
            tips: [
              'Waterloo\\'s co-op requires a Co-op Work Permit. Apply for your Study Permit AND Co-op Work Permit simultaneously using your LOA which states co-op is mandatory.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'mcgill-ca',
    name: 'McGill University',
    country: 'Canada',
    city: 'Montreal',
    ranking: 30,
    acceptanceRate: 46,
    tuition: 35000,
    courses: ['Medicine', 'Engineering', 'Law', 'Arts'],
    image: 'https://images.unsplash.com/photo-1581345914102-140b991b1c74?auto=format&fit=crop&q=80&w=800',
    description: 'Often called the Harvard of Canada. Located in vibrant Montreal, offering top-tier research opportunities and a diverse international student body.',
    programs: [
      {
        id: 'mcgill-msc-cs',
        name: 'MSc in Computer Science',
        category: 'Computer Science',
        language: 'English',
        duration: '2 Years',
        tuition: 21000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'uApply',
            portalUrl: 'https://www.mcgill.ca/gradapplicants/apply',
            applicationFee: '$132 CAD',
            deadlines: [
              { intake: 'Fall', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'Application', description: 'Submit the online application and fee.' },
              { step: 2, title: 'Document Upload', description: 'Upload transcripts and references.' },
              { step: 3, title: 'Supervisor', description: 'Not required before applying, but highly recommended to contact them.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum CGPA of 3.2/4.0' },
            { name: '2 Letters of Reference', isMandatory: true, notes: 'Academic references submitted via uApply.' },
            { name: 'Personal Statement', isMandatory: true, notes: 'Clearly state your research interests.' },
            { name: 'GRE', isMandatory: false, notes: 'Recommended for international students, but not mandatory.' }
          ],
          scholarships: [
            { name: 'McGill Engineering International Tuition Award', amount: 'Variable', chance: 'Medium', description: 'Reduces international tuition to domestic rate.' },
            { name: 'McCall MacBain Scholarships', amount: 'Full Ride', chance: 'Low', description: 'Highly competitive full-ride scholarship including living stipend.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD + Tuition',
            processingTime: '10-14 weeks',
            cost: '$150 CAD + CAQ Fee',
            steps: [
              { step: 1, title: 'Apply for CAQ', description: 'Crucial step! You cannot study in Quebec without a Certificat d\\'acceptation du Québec (CAQ). Apply immediately upon offer.' },
              { step: 2, title: 'Receive CAQ', description: 'Wait 3-5 weeks for the Quebec government to approve your CAQ.' },
              { step: 3, title: 'Apply for Study Permit', description: 'Use your LOA and CAQ to apply to IRCC for the Federal Study Permit.' }
            ],
            tips: [
              'Do NOT apply for the federal study permit without your CAQ approval letter. Your federal application will be rejected or severely delayed.'
            ]
          }
        }
      }
    ]
  }`;

const result = data.replace(/\];\s*$/, canadaUnis + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Canadian Universities.');
