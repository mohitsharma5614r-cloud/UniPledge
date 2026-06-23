const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const dubaiUnis = `,
  {
    id: 'uowd-ae',
    name: 'University of Wollongong in Dubai (UOWD)',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 162,
    acceptanceRate: 75,
    tuition: 18000,
    courses: ['Business', 'Computer Science', 'Engineering', 'Nursing'],
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800',
    description: 'The first international Australian university in the UAE. Located in Dubai Knowledge Park, offering incredibly strong ties to the local business and tech ecosystems.',
    programs: [
      {
        id: 'uowd-mit',
        name: 'Master of Information Technology (MIT)',
        category: 'Computer Science',
        language: 'English',
        duration: '1.5 - 2 Years',
        tuition: 22000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'UOWD Admissions Portal',
            portalUrl: 'https://www.uowdubai.ac.ae/apply',
            applicationFee: 'Free online application',
            deadlines: [
              { intake: 'Autumn', date: 'August' },
              { intake: 'Spring', date: 'January' },
              { intake: 'Summer', date: 'May' }
            ],
            steps: [
              { step: 1, title: 'Submit Online', description: 'Create an account and submit your academic documents.' },
              { step: 2, title: 'English Test Exemption', description: 'If your bachelor\\'s was taught entirely in English, you might be exempt from IELTS.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree Certificate', isMandatory: true, notes: 'Must be attested by the UAE Embassy in your home country AND the UAE MOFA.' },
            { name: 'Transcripts', isMandatory: true, notes: 'Full transcripts required.' },
            { name: 'Passport Copy', isMandatory: true, notes: 'Must have at least 6 months validity.' }
          ],
          scholarships: [
            { name: 'Academic Excellence Scholarship', amount: '15% - 50% Tuition', chance: 'High', description: 'Awarded automatically based on your bachelor\\'s GPA. Very generous.' }
          ],
          visaProcess: {
            financialProofRequired: 'None (University sponsors you)',
            processingTime: '2-4 weeks',
            cost: '~$800 USD (Includes Emirates ID & Medical)',
            steps: [
              { step: 1, title: 'Accept Offer & Pay Deposit', description: 'Pay the tuition deposit to initiate the visa process.' },
              { step: 2, title: 'University Applies for Visa', description: 'UOWD acts as your sponsor. You do not apply through an embassy.' },
              { step: 3, title: 'Entry Permit (Pink Visa)', description: 'Receive your e-visa via email to enter the UAE.' },
              { step: 4, title: 'Medical & Emirates ID', description: 'Complete a blood test and chest X-ray in Dubai to finalize your residency.' }
            ],
            tips: [
              'Unlike the US/Canada/UK, the UAE does NOT require you to show massive bank balances. The university acts as your direct sponsor, making the visa approval rate near 100%.',
              'Do NOT get your degree attested by random third parties. Use official channels (VFS Global or the UAE Embassy) as MOFA will reject fake attestations.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'heriot-watt-ae',
    name: 'Heriot-Watt University Dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 235,
    acceptanceRate: 80,
    tuition: 20000,
    courses: ['Engineering', 'Data Science', 'Business', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?auto=format&fit=crop&q=80&w=800',
    description: 'A prestigious UK university with a massive, state-of-the-art campus in Dubai Knowledge Park. Known globally for its engineering and energy programs.',
    programs: [
      {
        id: 'hw-msc-data',
        name: 'MSc Data Science',
        category: 'Data Science',
        language: 'English',
        duration: '1 Year',
        tuition: 23500,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Heriot-Watt Portal',
            portalUrl: 'https://www.hw.ac.uk/dubai/study/apply.htm',
            applicationFee: 'None',
            deadlines: [
              { intake: 'September', date: 'August 15' },
              { intake: 'January', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Apply via Portal', description: 'Submit documents.' },
              { step: 2, title: 'Unconditional Offer', description: 'Meet conditions (like English scores) to get the unconditional offer required for visa processing.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts & Degree', isMandatory: true, notes: 'Attestation is mandatory before classes begin.' },
            { name: 'IELTS/PTE', isMandatory: true, notes: 'IELTS 6.5 minimum.' },
            { name: 'CV', isMandatory: true, notes: 'Required for postgraduate programs.' }
          ],
          scholarships: [
            { name: 'Vice-Chancellor\\'s Scholarship', amount: 'Up to 50%', chance: 'Medium', description: 'For outstanding academic merit.' },
            { name: 'Early Bird Grant', amount: '~$1,500 USD', chance: 'Guaranteed', description: 'If you pay your deposit before a specific early deadline.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$850 USD',
            steps: [
              { step: 1, title: 'Visa Initiation', description: 'Heriot-Watt\\'s visa team takes over once you pay the 25% tuition deposit.' },
              { step: 2, title: 'E-Visa', description: 'Sent to you within 2 weeks.' }
            ],
            tips: [
              'The Dubai student visa allows you to work part-time. However, you must get a NOC (No Objection Certificate) from Heriot-Watt before legally taking up an internship or job.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'middlesex-ae',
    name: 'Middlesex University Dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 601,
    acceptanceRate: 85,
    tuition: 16000,
    courses: ['Business', 'Law', 'Psychology', 'Graphic Design'],
    image: 'https://images.unsplash.com/photo-1512453979436-5a50ce8c8d20?auto=format&fit=crop&q=80&w=800',
    description: 'The first overseas campus of Middlesex University London. Highly popular for its affordable tuition, vibrant student life, and generous grants.',
    programs: [
      {
        id: 'mdx-mba',
        name: 'MBA (Master of Business Administration)',
        category: 'Business',
        language: 'English',
        duration: '1 Year',
        tuition: 28000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'MDX Portal',
            portalUrl: 'https://www.mdx.ac.ae/admissions',
            applicationFee: 'None',
            deadlines: [
              { intake: 'September', date: 'Rolling' },
              { intake: 'January', date: 'Rolling' }
            ],
            steps: [
              { step: 1, title: 'Submit Details', description: 'Fill out the initial inquiry/application form.' },
              { step: 2, title: 'Interview', description: 'Short interview with the MBA program director.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree and Transcripts', isMandatory: true, notes: 'Must be officially translated if not in English.' },
            { name: 'Work Experience', isMandatory: true, notes: 'Minimum 2 years of managerial/professional experience required.' },
            { name: 'References', isMandatory: true, notes: 'One academic and one professional.' }
          ],
          scholarships: [
            { name: 'Academic Excellence Grant', amount: '15-20%', chance: 'High', description: 'Based on undergraduate degree classification.' },
            { name: 'Corporate Study Grant', amount: '10-20%', chance: 'Medium', description: 'If your employer has a partnership with MDX.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$800 USD',
            steps: [
              { step: 1, title: 'Visa Deposit', description: 'MDX handles your visa entirely once you pay the visa processing fee and tuition deposit.' }
            ],
            tips: [
              'Dubai offers a 1-year freelance visa (GoFreelance) and a Golden Visa for exceptional students. MDX graduates with high GPAs can sometimes qualify for a 5-year Golden Visa.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'aud-ae',
    name: 'American University in Dubai (AUD)',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 551,
    acceptanceRate: 65,
    tuition: 25000,
    courses: ['Business', 'Engineering', 'Media & Communications', 'Architecture'],
    image: 'https://images.unsplash.com/photo-1582672060624-cbab9401395c?auto=format&fit=crop&q=80&w=800',
    description: 'A premium, fully US-accredited university located in the heart of Dubai Media City. Known for producing elite graduates connected to high-level UAE industries.',
    programs: [
      {
        id: 'aud-msme',
        name: 'Master of Science in Mechanical Engineering',
        category: 'Engineering',
        language: 'English',
        duration: '1.5 Years',
        tuition: 30000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'AUD Admissions',
            portalUrl: 'https://www.aud.edu/admissions/',
            applicationFee: '300 AED',
            deadlines: [
              { intake: 'Fall', date: 'July 15' },
              { intake: 'Spring', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Application', description: 'Submit the application and non-refundable fee.' },
              { step: 2, title: 'Equivalency', description: 'If your degree is from outside the UAE, you must apply for a Certificate of Equivalency from the UAE Ministry of Education.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'CGPA of 3.0/4.0 minimum.' },
            { name: 'UAE MOE Equivalency', isMandatory: true, notes: 'Mandatory for AUD. This is a separate process from simple attestation.' },
            { name: 'TOEFL/IELTS', isMandatory: true, notes: 'TOEFL 79 or IELTS 6.5.' }
          ],
          scholarships: [
            { name: 'Mohammed Bin Rashid School of Communication Scholarship', amount: 'Full Tuition', chance: 'Low', description: 'Extremely competitive, restricted to specific nationalities and programs.' },
            { name: 'Merit Scholarship', amount: 'Up to 25%', chance: 'Medium', description: 'Based on academic standing.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-4 weeks',
            cost: '~$900 USD',
            steps: [
              { step: 1, title: 'Security Clearance', description: 'The UAE government will run a security check before issuing the entry permit.' },
              { step: 2, title: 'Medical Fitness Test', description: 'Conducted at a DHA (Dubai Health Authority) center upon arrival.' }
            ],
            tips: [
              'The MOE Equivalency process can take weeks and requires your high school diploma as well as your bachelor\\'s degree. Start this process the moment you decide to apply to AUD.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'ubirmingham-ae',
    name: 'University of Birmingham Dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 84,
    acceptanceRate: 60,
    tuition: 30000,
    courses: ['Computer Science', 'Business', 'Education', 'Law'],
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800',
    description: 'A global top 100 Russell Group university offering the exact same elite UK degree in their stunning, massive smart-campus in Dubai International Academic City.',
    programs: [
      {
        id: 'ubirm-msc-ai',
        name: 'MSc Artificial Intelligence and Machine Learning',
        category: 'Computer Science',
        language: 'English',
        duration: '1 Year',
        tuition: 34000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'UoB Application Portal',
            portalUrl: 'https://www.birmingham.ac.uk/dubai/study/apply/index.aspx',
            applicationFee: 'None',
            deadlines: [
              { intake: 'September', date: 'August 1' }
            ],
            steps: [
              { step: 1, title: 'Course Search', description: 'Find the specific Dubai campus iteration of the course.' },
              { step: 2, title: 'Direct Application', description: 'Apply directly via the course page.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Requires a UK 2:1 Honours degree equivalent (usually around 65-70% from Indian/Asian universities).' },
            { name: 'Personal Statement', isMandatory: true, notes: 'Explain your math and programming background.' },
            { name: 'References', isMandatory: true, notes: '2 academic references.' }
          ],
          scholarships: [
            { name: 'Provost\\'s Academic Scholarship', amount: 'Up to 50%', chance: 'Low', description: 'Awarded to the top cohort of applicants.' },
            { name: 'STEM Scholarship', amount: 'Up to 30%', chance: 'Medium', description: 'For students enrolling in Computer Science or Engineering.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$850 USD',
            steps: [
              { step: 1, title: 'Student Visa Application', description: 'UoB Dubai\\'s dedicated visa team will initiate the application with the Dubai Development Authority (DDA).' },
              { step: 2, title: 'Health Insurance', description: 'Mandatory health insurance is usually bundled with the visa cost by the university.' }
            ],
            tips: [
              'Because UoB is in Academic City, your visa sponsor is technically the DDA (Dubai Development Authority). It is a highly streamlined, VIP process compared to standard work visas.'
            ]
          }
        }
      }
    ]
  }`;

const result = data.replace(/\];\s*$/, dubaiUnis + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Dubai Universities.');
