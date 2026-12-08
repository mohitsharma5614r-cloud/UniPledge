import type { University } from '@/types';

export const universities: University[] = [
  {
    id: '1', name: 'University of Padua', country: 'Italy', city: 'Padua',
    ranking: 1, acceptanceRate: 45, tuition: 2500,
    courses: ['Computer Science', 'Engineering', 'Medicine', 'Business', 'Humanities', 'Science'],
    image: '/images/palazzo-bo.webp',
    photoCredit: {
      author: 'Didier Descouens',
      source: 'https://commons.wikimedia.org/wiki/File:Palazzo_Bo_(Padua).jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'One of the oldest universities in the world, founded in 1222. Excellent for STEM, Medicine, and Humanities with over 70 English-taught programs.',
    hasScholarship: true, rating: 4.5,
    programs: [
      // --- ENGINEERING ---
      {
        id: 'pd-eng-1', name: 'M.Sc. Computer Engineering', category: 'Engineering', tuition: 2600, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'November 2 - February 2' },
              { intake: 'Second Call (Non-EU)', date: 'March 2 - May 2' }
            ],
            steps: [
              { step: 1, title: 'Credit Evaluation', description: 'Padua strictly requires specific European Credit Transfer (ECTS) equivalents for Masters programs.', crucialTip: 'You must map your home university credits to Italian sectors (e.g. MAT/05, INF/01) in your syllabus document.' },
              { step: 2, title: 'Submit Application', description: 'Upload all documents on Apply@Unipd and pay the €30 fee.', link: 'https://apply.unipd.it/' },
              { step: 3, title: 'Universitaly Pre-enrollment', description: 'Once accepted, you MUST register on the Italian Government portal to get clearance for your visa.', link: 'https://www.universitaly.it/' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Must include grading scale', isMandatory: true },
            { name: 'Detailed Course Syllabus', notes: 'Crucial for credit evaluation', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ / Medium of Instruction letter', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Max 2 pages explaining your interest in Padua', isMandatory: true },
            { name: 'GRE/GMAT', notes: 'Not required, but boosts chances', isMandatory: false }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Tuition Waiver', deadline: 'Automatic with Application', chance: 'Highly Competitive', description: 'Awarded to the top 50 international applicants across the university.', link: 'https://www.unipd.it/en/scholarships' },
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000 + Free Meals', deadline: 'Late August / September', chance: 'High (Income-based)', description: 'Based purely on family income (ISEE Parificato). Crucial for students needing financial aid.', link: 'https://www.esu.pd.it/en/' }
          ],
          visaProcess: {
            cost: '€50 (Visa Fee) + VFS Charges',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year (in bank account)',
            steps: [
              { step: 1, title: 'Get Universitaly Summary', description: 'Download the validated summary from the portal.' },
              { step: 2, title: 'Obtain DOV or CIMEA', description: 'A document proving your Bachelor degree is equivalent to an Italian one.' },
              { step: 3, title: 'Book VFS Appointment', description: 'Book a National Visa (Type D) appointment at your local Italian consulate.' }
            ],
            tips: [
              'DO NOT wait until summer to start your CIMEA/DOV. Start the process the day you graduate.',
              'Show the financial proof (€6000+) in your own name or a direct parent\'s name with an affidavit of support.',
              'The consulate will verify the source of funds.'
            ],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Padua has a massive housing crisis. Book a temporary Airbnb for 1 month and search for a room in person. Do NOT send money via Facebook groups (high scam risk).',
            insurance: 'Purchase WAI Italy or Poste Italiane health insurance (€150/year) before applying for the residence permit.',
            residencePermit: 'Within 8 days of arriving in Italy, you must go to a Post Office and send the "Kit Giallo" to apply for the Permesso di Soggiorno.'
          }
        }
      },
      {
        id: 'pd-eng-2', name: 'B.Sc. Information Engineering', category: 'Engineering', tuition: 2600, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'January 7 - March 7' }
            ],
            steps: [
              { step: 1, title: 'Take the English TOLC-I Test', description: 'This is a mandatory online entrance exam administered by CISIA covering Math, Logic, and Sciences.', crucialTip: 'Admission is STRICTLY based on your TOLC-I score ranking. Aim for a high score in Math to secure a spot.' },
              { step: 2, title: 'Submit Application', description: 'Upload your TOLC-I score and high school transcripts on the Padua portal.', link: 'https://apply.unipd.it/' },
              { step: 3, title: 'Check the Rankings', description: 'Wait for the official ranking list to be published to see if you made the cut.' },
              { step: 4, title: 'Universitaly Pre-enrollment', description: 'Mandatory step for non-EU students for visa clearance.', link: 'https://www.universitaly.it/' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: 'Must prove 12 years of schooling', isMandatory: true },
            { name: 'English TOLC-I Certificate', notes: 'Mandatory entrance exam score', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ or equivalent', isMandatory: true },
            { name: 'Passport', notes: 'Valid for at least 6 months', isMandatory: true }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Tuition Waiver', deadline: 'Automatic with Application', chance: 'Highly Competitive', description: 'Awarded to the top international applicants based on TOLC-I score.', link: 'https://www.unipd.it/en/scholarships' },
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000 + Free Meals', deadline: 'Late August / September', chance: 'High (Income-based)', description: 'Based purely on family income (ISEE Parificato).', link: 'https://www.esu.pd.it/en/' }
          ],
          visaProcess: {
            cost: '€50 (Visa Fee) + VFS Charges',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year (in bank account)',
            steps: [
              { step: 1, title: 'Get Universitaly Summary', description: 'Download the validated summary.' },
              { step: 2, title: 'Obtain DOV or CIMEA', description: 'Crucial for Bachelors: A document proving your High School diploma meets the 12-year Italian requirement.' },
              { step: 3, title: 'Book VFS Appointment', description: 'Book a National Visa (Type D) appointment.' }
            ],
            tips: [
              'If your country only has 11 years of schooling, you MUST have completed 1 year of university in your home country to apply.',
              'Start the Declaration of Value (DOV) for your high school diploma immediately. It can take months.'
            ],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Padua has a massive housing crisis. Book a temporary Airbnb for 1 month. Avoid Facebook scams.',
            insurance: 'Purchase WAI Italy or Poste Italiane health insurance (€150/year).',
            residencePermit: 'Apply for the Permesso di Soggiorno within 8 days of arriving at a local Post Office.'
          }
        }
      },
      {
        id: 'pd-eng-3', name: 'M.Sc. Environmental Engineering', category: 'Engineering', tuition: 2600, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'November 2 - February 2' },
              { intake: 'Second Call (Non-EU)', date: 'March 2 - May 2' }
            ],
            steps: [
              { step: 1, title: 'Check Entry Requirements', description: 'Ensure your Bachelor degree is strictly in Civil, Environmental, or related Engineering.', crucialTip: 'Padua strictly checks your Bachelor\'s ECTS credits. If your background is too generic, you will be rejected. Detail your syllabus thoroughly.' },
              { step: 2, title: 'Submit Application', description: 'Upload transcripts, syllabus, and English certificate to the portal.', link: 'https://apply.unipd.it/' },
              { step: 3, title: 'Universitaly Pre-enrollment', description: 'Once accepted, register on the Universitaly portal for visa clearance.', link: 'https://www.universitaly.it/' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Must include grading scale', isMandatory: true },
            { name: 'Detailed Course Syllabus', notes: 'Crucial for credit evaluation', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ / Medium of Instruction letter', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Highlight your interest in Environmental Engineering', isMandatory: true }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Tuition Waiver', deadline: 'Automatic with Application', chance: 'Highly Competitive', description: 'Awarded to the top 50 international applicants across the university.', link: 'https://www.unipd.it/en/scholarships' },
            { name: 'Departmental Scholarships', amount: 'Tuition Fee Waiver', deadline: 'Varies', chance: 'Medium', description: 'Merit-based waivers for top candidates within the Department of ICEA.' }
          ],
          visaProcess: {
            cost: '€50 (Visa Fee) + VFS Charges',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year (in bank account)',
            steps: [
              { step: 1, title: 'Get Universitaly Summary', description: 'Download the validated summary from the portal.' },
              { step: 2, title: 'Obtain DOV or CIMEA', description: 'A document proving your Bachelor degree is equivalent to an Italian one.' },
              { step: 3, title: 'Book VFS Appointment', description: 'Book a National Visa (Type D) appointment at your local Italian consulate.' }
            ],
            tips: [
              'Provide a strong motivation letter if the consulate asks why you chose Italy for Environmental Engineering.',
              'DO NOT wait until summer to start your CIMEA/DOV. Start the process the day you graduate.'
            ],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Padua has a massive housing crisis. Book a temporary Airbnb for 1 month and search for a room in person.',
            insurance: 'Purchase WAI Italy or Poste Italiane health insurance (€150/year) before applying for the residence permit.',
            residencePermit: 'Within 8 days of arriving in Italy, you must go to a Post Office and send the "Kit Giallo" to apply for the Permesso di Soggiorno.'
          }
        }
      },
      
      // --- BUSINESS ---
      {
        id: 'pd-bus-1', name: 'B.Sc. Business Administration', category: 'Business', tuition: 2500, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'January 7 - March 7' }
            ],
            steps: [
              { step: 1, title: 'Take the English TOLC-E test', description: 'Mandatory online entrance exam by CISIA (Logic, Reading Comprehension, Math).', crucialTip: 'Like Engineering, admission is strictly based on the TOLC ranking. Math score carries heavy weight.' },
              { step: 2, title: 'Submit Score', description: 'Apply with your high school diploma and TOLC-E score on the Padua portal.' },
              { step: 3, title: 'Pre-enrollment on Universitaly', description: 'Once admitted, request visa clearance on Universitaly.', link: 'https://www.universitaly.it/' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: 'Must prove 12 years of schooling', isMandatory: true },
            { name: 'TOLC-E Certificate', notes: 'Required for admission ranking', isMandatory: true },
            { name: 'Passport', notes: 'Valid for 6 months', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ or B2 equivalent', isMandatory: true }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Tuition Waiver', deadline: 'Automatic', chance: 'Highly Competitive', description: 'Awarded to top candidates based on TOLC score.' },
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000 + Free Meals', deadline: 'September', chance: 'High (Income based)', description: 'Based on family income (ISEE).' }
          ],
          visaProcess: {
            cost: '€50 + VFS Charges',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Download validated summary.' },
              { step: 2, title: 'Book VFS appointment', description: 'Book a student visa slot.' },
              { step: 3, title: 'Submit DOV/CIMEA', description: 'Crucial document proving your 12 years of schooling.' }
            ],
            tips: ['DOV can take months in countries like India/Pakistan. Use CIMEA Statement of Comparability instead if permitted by your consulate.', 'Show funds in parent\'s account with an affidavit.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Padua has a massive housing crisis. Book a temporary Airbnb for 1 month.',
            insurance: 'Purchase WAI Italy or Poste Italiane health insurance (€150/year).',
            residencePermit: 'Apply for the Permesso di Soggiorno within 8 days.'
          }
        }
      },
      {
        id: 'pd-bus-2', name: 'M.Sc. Economics and Finance', category: 'Business', tuition: 2600, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'November 2 - February 2' },
              { intake: 'Second Call (Non-EU)', date: 'March 2 - May 2' }
            ],
            steps: [
              { step: 1, title: 'Portal Application', description: 'Submit academic documents, transcripts, and syllabus for review.' },
              { step: 2, title: 'GMAT/GRE Submission', description: 'Submit GMAT/GRE scores to boost your profile (highly recommended).', crucialTip: 'While optional, a strong GMAT/GRE drastically improves your chances for the Padua Excellence Scholarship.' },
              { step: 3, title: 'Universitaly Registration', description: 'Required for non-EU visa clearance.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Requires strong quantitative/economics background', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Max 2 pages each', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+ required', isMandatory: true },
            { name: 'GMAT/GRE', notes: 'Optional but recommended', isMandatory: false }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Tuition Waiver', deadline: 'Automatic', chance: 'Highly Competitive', description: 'Top candidates.' },
            { name: 'Department of Economics (dSEA) Waiver', amount: 'Tuition Fee Waiver', deadline: 'Automatic', chance: 'Medium', description: 'Departmental fee waivers.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Get the summary.' },
              { step: 2, title: 'VFS appointment', description: 'Book interview.' },
              { step: 3, title: 'Visa interview', description: 'Attend interview with financials.' }
            ],
            tips: ['Show financial statements covering at least €6,000 for the academic year. Ensure the sponsor\'s income is consistent with the savings.']
          },
          postArrival: {
            housingTips: 'Start looking for private rooms in July/August on Subito.it or Idealista, but never send money before viewing.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File Kit Giallo within 8 days.'
          }
        }
      },
      {
        id: 'pd-bus-3', name: 'M.Sc. Entrepreneurship and Innovation', category: 'Business', tuition: 2600, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd Portal',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'November 2 - February 2' }
            ],
            steps: [
              { step: 1, title: 'Submit Portfolio', description: 'Highlight any startup experience, internships, or business ideas.' },
              { step: 2, title: 'Interview', description: 'An online interview assessing your entrepreneurial mindset and soft skills.', crucialTip: 'Prepare to discuss real-world business cases and why you specifically chose Padua\'s innovation ecosystem.' },
              { step: 3, title: 'Universitaly Registration', description: 'Mandatory step.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Accepts various backgrounds if interest in business is proven', isMandatory: true },
            { name: 'CV & Portfolio', notes: 'Extracurriculars are key', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Explain your startup/business vision', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ / B2 English', isMandatory: true }
          ],
          scholarships: [
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000', deadline: 'Late August', chance: 'High (Income based)', description: 'Based on ISEE.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Portal clearance.' },
              { step: 2, title: 'VFS appointment', description: 'Submit docs.' },
              { step: 3, title: 'Visa interview', description: 'Explain your business ideas and how the degree helps.' }
            ],
            tips: ['Provide bank statements showing steady deposits, avoiding sudden huge lump sums just before the visa application.']
          },
          postArrival: {
            housingTips: 'Book an Airbnb for 1 month.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- SCIENCE ---
      {
        id: 'pd-sci-1', name: 'M.Sc. Physics of Data', category: 'Science', tuition: 2600, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call', date: 'November - February' }
            ],
            steps: [
              { step: 1, title: 'Academic Review', description: 'Submit transcripts showing strong quantitative background (Physics/Math/CS).', crucialTip: 'This is a highly rigorous program. You must have substantial ECTS in advanced mathematics and physics.' },
              { step: 2, title: 'Admission Decision', description: 'Receive acceptance.' },
              { step: 3, title: 'Universitaly', description: 'Complete the pre-enrollment.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Must include grading scale', isMandatory: true },
            { name: 'Detailed Syllabus', notes: 'To prove Math/Physics background', isMandatory: true },
            { name: 'CV', notes: 'Highlight coding/data projects', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Padua International Excellence', amount: '€8,000 + Waiver', deadline: 'Automatic', chance: 'Highly Competitive', description: 'Full tuition fee waiver plus €8,000 scholarship.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4-8 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory' },
              { step: 2, title: 'VFS appointment', description: 'Book slot' },
              { step: 3, title: 'Visa interview', description: 'If called' }
            ],
            tips: ['Book flights and accommodation strictly *after* getting the visa, or use fully refundable options.']
          },
          postArrival: {
            housingTips: 'Use ESU housing portals early.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'pd-sci-2', name: 'B.Sc. Biology of Human and Environmental Health', category: 'Science', tuition: 2600, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Spring Call', date: 'March' }
            ],
            steps: [
              { step: 1, title: 'Take TOLC-F', description: 'Take the required entrance exam (Biology, Chemistry, Math, Physics, Logic).' },
              { step: 2, title: 'Wait for Ranking', description: 'Admissions based on test score.' },
              { step: 3, title: 'Universitaly Pre-enrollment', description: 'Mandatory for visa.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years schooling', isMandatory: true },
            { name: 'TOLC-F Score', notes: 'CISIA test', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000', deadline: 'August', chance: 'High (Income based)', description: 'Free meals, accommodation, and stipend based on ISEE.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4-8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly', description: 'Pre-enroll' },
              { step: 2, title: 'Book VFS', description: 'Appointment' },
              { step: 3, title: 'Submit DOV/CIMEA', description: 'Required for High School' }
            ],
            tips: ['Start DOV procedures early.']
          },
          postArrival: {
            housingTips: 'Temporary Airbnb recommended.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- MEDICINE ---
      {
        id: 'pd-med-1', name: 'M.D. Medicine and Surgery', category: 'Medicine', tuition: 2900, duration: '6 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Universitaly (IMAT)',
            portalUrl: 'https://www.universitaly.it/',
            applicationFee: '€130 (IMAT Fee)',
            deadlines: [
              { intake: 'IMAT Registration', date: 'July (Dates vary yearly)' }
            ],
            steps: [
              { step: 1, title: 'Universitaly IMAT Registration', description: 'Register for the IMAT exam in July and select Padua as your first choice.', crucialTip: 'You MUST select Padua as your 1st choice. If you pass the cut-off, you will only be admitted to your top preference.' },
              { step: 2, title: 'Take IMAT Exam', description: 'Take the International Medical Admissions Test (IMAT) in September at an approved center.' },
              { step: 3, title: 'Check Rankings', description: 'Scrollings happen weekly starting October. Accept your spot immediately if ranked.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required with Science background', isMandatory: true },
            { name: 'IMAT Registration Receipt', notes: 'Required for exam entry', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'Sometimes waived for IMAT, but good to have', isMandatory: false }
          ],
          scholarships: [
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000/yr for 6 years', deadline: 'August', chance: 'High (Income based)', description: 'Crucial for 6-year medical studies. Covers housing and meals.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: 'Very Urgent (2-4 weeks)',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly IMAT pre-enrollment', description: 'Submit pre-enrollment concurrently with exam registration.' },
              { step: 2, title: 'Visa for exam', description: 'If you must travel to Italy to take the IMAT.' },
              { step: 3, title: 'Final Study Visa', description: 'Convert/apply for study visa once results are out.' }
            ],
            tips: ['IMAT results come out late (October). Be prepared to apply for your visa with very tight deadlines. Have all financial and DOV documents ready BEFORE the exam results!']
          },
          postArrival: {
            housingTips: 'Medical students should look for housing near the Hospital/Medical campus in Padua.',
            insurance: 'Poste Italiane (€150) or Tessera Sanitaria (Italian NHS) registration is highly recommended for medical students.',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- HUMANITIES / ARTS ---
      {
        id: 'pd-hum-1', name: 'B.A. Italian Medieval and Renaissance Studies', category: 'Arts', tuition: 2500, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Spring', date: 'January - March' }
            ],
            steps: [
              { step: 1, title: 'Submit Portfolio/Essay', description: 'Submit an essay demonstrating interest in Italian history and culture.' },
              { step: 2, title: 'Interview', description: 'Short online interview with faculty to assess motivation.', crucialTip: 'Be prepared to discuss specific historical periods or art pieces you are passionate about.' },
              { step: 3, title: 'Universitaly', description: 'Pre-enrollment.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'Motivation Essay', notes: 'Crucial for admission', isMandatory: true },
            { name: 'CV', notes: 'List relevant hobbies/reading', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Galilean School of Higher Education', amount: 'Full Ride + Housing', deadline: 'May', chance: 'Very Competitive', description: 'Elite honors program providing free housing, meals, and academic enrichment.' },
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000', deadline: 'August', chance: 'High (Income based)', description: 'Based on ISEE.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4-8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Universitaly' },
              { step: 2, title: 'Book VFS', description: 'Appointment' },
              { step: 3, title: 'DOV/CIMEA', description: 'Submit high school equivalence' }
            ],
            tips: ['Demonstrate a genuine passion for Italy during your visa interview to show strong ties to the study destination.']
          },
          postArrival: {
            housingTips: 'Look in the historic center (Centro Storico) if budget permits.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'pd-hum-2', name: 'M.A. English Studies', category: 'Arts', tuition: 2500, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@Unipd',
            portalUrl: 'https://apply.unipd.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Call 1', date: 'November - February' }
            ],
            steps: [
              { step: 1, title: 'Academic Review', description: 'Submit documents for evaluation. Requires BA in English/Linguistics/Literature.' },
              { step: 2, title: 'Universitaly Registration', description: 'Pre-enrollment.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'In Humanities', isMandatory: true },
            { name: 'English Certificate', notes: 'C1 Level (IELTS 7.0+)', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Academic interests', isMandatory: true }
          ],
          scholarships: [
            { name: 'Regional Scholarship (ESU)', amount: 'Up to €7,000', deadline: 'August', chance: 'High (Income based)', description: 'Based on ISEE.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4-8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Portal' },
              { step: 2, title: 'VFS appointment', description: 'Slot booking' },
              { step: 3, title: 'Submit documents', description: 'Visa packet' }
            ],
            tips: ['Avoid using fake travel itineraries; use legitimate, refundable flight bookings.']
          },
          postArrival: {
            housingTips: 'Temporary Airbnb for 1 month.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      }
    ]
  },
  {
    id: '2', name: 'Politecnico di Torino', country: 'Italy', city: 'Turin',
    ranking: 2, acceptanceRate: 55, tuition: 2800,
    courses: ['Engineering', 'Architecture', 'Data Science', 'Design'],
    image: '/images/universities/politecnico-di-torino.webp',
    photoCredit: {
      author: 'Gabridelca',
      source: 'https://commons.wikimedia.org/wiki/File:Politecnico_Torino.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'Italy\'s top technical university. Extremely strong industry connections (e.g., Fiat/Stellantis) and top-tier research output in engineering and architecture.',
    hasScholarship: true, rating: 4.6,
    programs: [
      // --- ENGINEERING ---
      {
        id: 'pto-eng-1', name: 'B.Sc. Mechanical Engineering', category: 'Engineering', tuition: 2800, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€50',
            deadlines: [
              { intake: 'TIL-I Exam Dates', date: 'March to July (Various Sessions)' }
            ],
            steps: [
              { step: 1, title: 'Register on Apply@PoliTo', description: 'Create an account on the PoliTo applicant portal and select your intended Bachelor programs.' },
              { step: 2, title: 'Take the TIL-I Test', description: 'Mandatory engineering admission test. Topics: Math (18 Qs), Reading/Logic (6 Qs), Physics (12 Qs), Basic Technical Knowledge (6 Qs).', crucialTip: 'PoliTo admissions are STRICTLY based on your TIL-I score. Math and Physics carry the heaviest weight. You can take the test online.' },
              { step: 3, title: 'Wait for Ranking', description: 'After the test, check the national ranking list published in August/September.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: 'Grades 10, 11, 12', isMandatory: true },
            { name: 'TIL-I Score Certificate', notes: 'Generated after your exam', isMandatory: true },
            { name: 'Passport', notes: 'Valid for travel', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ or B2 equivalent', isMandatory: true }
          ],
          scholarships: [
            { name: 'EDISU Piemonte', amount: 'Up to €7,200 + Free Meals', deadline: 'Late August', chance: 'High (Income based)', description: 'Regional scholarship covering meals, housing, and stipend based on ISEE calculation.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Request approval after admission.' },
              { step: 2, title: 'Submit DOV/CIMEA', description: 'Prove your 12 years of schooling.' },
              { step: 3, title: 'Submit to Consulate', description: 'Attend visa interview if required.' }
            ],
            tips: ['PoliTo strictly requires the CIMEA Statement of Comparability or a DOV. The CIMEA process can take 60 days, apply in early Spring!', 'Turin consulates expect a clean financial history without sudden large deposits.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Turin is cheaper than Milan. Look for rooms in the San Paolo or Crocetta districts near the main campus.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply for Kit Giallo within 8 days of arriving at Turin Caselle airport.'
          }
        }
      },
      {
        id: 'pto-eng-2', name: 'M.Sc. Automotive Engineering', category: 'Engineering', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€20 (Evaluation Fee)',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'December - February' },
              { intake: 'Second Call (Non-EU)', date: 'March - April' }
            ],
            steps: [
              { step: 1, title: 'Apply@PoliTo Submission', description: 'Submit your bachelor syllabus, transcripts, and CV for evaluation.' },
              { step: 2, title: 'Academic Review', description: 'Faculty evaluates if your background matches the strict PoliTo criteria.', crucialTip: 'PoliTo is famously strict on ECTS credit matching. You MUST have extensive credits in Thermodynamics, Mechanics, and Math to be considered for Automotive.' },
              { step: 3, title: 'Accept Offer & Universitaly', description: 'Accept the offer and complete pre-enrollment for the visa.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'With exact credit hours', isMandatory: true },
            { name: 'Detailed Course Syllabus', notes: 'Must be official from your university', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Highlight automotive projects', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ (6.0+ recommended)', isMandatory: true }
          ],
          scholarships: [
            { name: 'TOPoliTO Scholarship', amount: '€8,000 per year', deadline: 'Automatic', chance: 'Competitive', description: 'Merit-based grant for top international students.' },
            { name: 'EDISU Piemonte', amount: 'Up to €7,200', deadline: 'Late August', chance: 'High (Income based)', description: 'Regional scholarship.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Get the summary validated.' },
              { step: 2, title: 'Book VFS appointment', description: 'Secure a date.' },
              { step: 3, title: 'Submit financial proof', description: 'Bank statements & ITRs.' }
            ],
            tips: ['Turin is Europe\'s automotive hub (home to Stellantis/Fiat). Mentioning your career goals in the automotive sector and ties to Turin during the visa interview is a massive plus.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look around the Mirafiori or Lingotto area if your classes are at the automotive campus.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'pto-eng-3', name: 'M.Sc. Aerospace Engineering', category: 'Engineering', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€20',
            deadlines: [
              { intake: 'Call 1 (Non-EU)', date: 'December - February' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Upload all required documents on the Apply@PoliTo portal.' },
              { step: 2, title: 'Wait for Evaluation', description: 'The committee will review your credit equivalents.', crucialTip: 'Requires heavy background in fluid dynamics, solid mechanics, and advanced math.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Aerospace/Mechanical only', isMandatory: true },
            { name: 'Course Syllabus', notes: 'Detailed course descriptions', isMandatory: true },
            { name: 'CV & Cover Letter', notes: 'Max 2 pages', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'TOPoliTO Scholarship', amount: '€8,000 per year', deadline: 'Automatic', chance: 'Competitive', description: 'Merit-based grant.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Universitaly portal.' },
              { step: 2, title: 'VFS appointment', description: 'Submit paperwork.' },
              { step: 3, title: 'Visa Interview', description: 'If called.' }
            ],
            tips: ['Always carry original degree documents and the DOV/CIMEA to the VFS appointment.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Book an Airbnb for the first 2-3 weeks to apartment hunt in person.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File Kit Giallo.'
          }
        }
      },
      {
        id: 'pto-eng-4', name: 'B.Sc. Computer Engineering', category: 'Engineering', tuition: 2800, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€50',
            deadlines: [
              { intake: 'TIL-I Exam Dates', date: 'March to July' }
            ],
            steps: [
              { step: 1, title: 'Take the TIL-I Test', description: 'Online or in-person admission test for Engineering.' },
              { step: 2, title: 'Rankings Publication', description: 'Check if your score met the minimum threshold.', crucialTip: 'For Computer Engineering, the cut-off score is usually higher than other engineering branches. Aim for at least 60/100 on the TIL-I.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years schooling', isMandatory: true },
            { name: 'TIL-I Certificate', notes: 'Exam results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'EDISU Piemonte', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Benefits based on ISEE calculation.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Required' },
              { step: 2, title: 'VFS appointment', description: 'Book slot' },
              { step: 3, title: 'Consulate interview', description: 'Submit docs' }
            ],
            tips: ['Ensure your sponsor (parents) can show stable, regular income through ITRs (Income Tax Returns) for the last 3 years.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look around the Cenisia district.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- ARCHITECTURE & DESIGN ---
      {
        id: 'pto-arch-1', name: 'B.Sc. Architecture', category: 'Architecture', tuition: 2800, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Universitaly & PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€50',
            deadlines: [
              { intake: 'TIL-A Exam', date: 'July (Test date usually late July)' }
            ],
            steps: [
              { step: 1, title: 'Register for TIL-A Test', description: 'National admission test for Architecture in Italy (Test di Architettura).' },
              { step: 2, title: 'National Ranking', description: 'Your score is ranked nationally against all architecture applicants.', crucialTip: 'The TIL-A tests history of art, logic, drawing representation, and math/physics. You must study Italian architectural history specifically.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: '12 years required', isMandatory: true },
            { name: 'TIL-A Score', notes: 'National test results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'EDISU Piemonte', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Full coverage of basic living expenses.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: 'Very Urgent (August)',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Wait for test results first.' },
              { step: 2, title: 'VFS appointment', description: 'Book immediately.' },
              { step: 3, title: 'DOV Submission', description: 'Crucial for bachelor applicants.' }
            ],
            tips: ['Because the TIL-A is in late July, you will only have August to do your visa. Apply for your DOV/CIMEA immediately after graduating high school in May/June so it\'s ready!'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Architecture classes are at the Valentino Castle campus. Look for housing nearby (San Salvario area).',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'pto-arch-2', name: 'M.Sc. Architecture Construction City', category: 'Architecture', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€20',
            deadlines: [
              { intake: 'Call 1', date: 'December - February' }
            ],
            steps: [
              { step: 1, title: 'Submit Portfolio', description: 'A strong architectural portfolio is required.' },
              { step: 2, title: 'Academic Review', description: 'Evaluation of your portfolio and bachelor degree.', crucialTip: 'Your portfolio should highlight urban integration, structural logic, and high-quality renders. Keep it under 20MB.' }
            ]
          },
          requiredDocuments: [
            { name: 'Architecture Portfolio', notes: 'PDF format, max 20 pages', isMandatory: true },
            { name: 'Bachelor Transcripts', notes: 'Architecture BA required', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Explain your design philosophy', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'TOPoliTO Scholarship', amount: '€8,000 per year', deadline: 'Automatic', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly', description: 'Pre-enroll' },
              { step: 2, title: 'VFS', description: 'Book slot' },
              { step: 3, title: 'Submit docs', description: 'Financials & LOA' }
            ],
            tips: ['Keep your portfolio accessible on your phone/tablet in case the visa officer asks to see your work during the interview.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'San Salvario is close to the Valentino campus.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- DATA SCIENCE / ICT ---
      {
        id: 'pto-ds-1', name: 'M.Sc. Data Science and Engineering', category: 'Data Science', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€20',
            deadlines: [
              { intake: 'Call 1', date: 'December - February' }
            ],
            steps: [
              { step: 1, title: 'Apply@PoliTo', description: 'Submit your bachelor syllabus and transcripts.' },
              { step: 2, title: 'Background Check', description: 'Strict requirement for Math and CS credits.', crucialTip: 'If your bachelor degree is in IT rather than CS/Engineering, make sure your syllabus clearly highlights heavy programming and statistics modules.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'CS/Math/Engineering', isMandatory: true },
            { name: 'Course Syllabus', notes: 'Crucial for evaluation', isMandatory: true },
            { name: 'CV', notes: 'List tech stacks (Python, R, SQL)', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'EDISU Piemonte', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Regional scholarship.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Clearance.' },
              { step: 2, title: 'Book VFS appointment', description: 'Slot booking.' },
              { step: 3, title: 'Visa interview', description: 'Submit financials.' }
            ],
            tips: ['Show proof of temporary accommodation in Turin (like a 1-month Airbnb booking) to strengthen your visa application.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Book temporary housing early.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File Kit Giallo.'
          }
        }
      },
      {
        id: 'pto-ds-2', name: 'M.Sc. Nanotechnologies for ICTs', category: 'Data Science', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@PoliTo',
            portalUrl: 'https://apply.polito.it/',
            applicationFee: '€20',
            deadlines: [
              { intake: 'Call 1', date: 'December - February' }
            ],
            steps: [
              { step: 1, title: 'Document Submission', description: 'Submit via Apply@PoliTo.' },
              { step: 2, title: 'Evaluation', description: 'Wait 4-6 weeks for the outcome.', crucialTip: 'Requires a strong background in Physics, Electronics, or Materials Science.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'ECE or Physics preferred', isMandatory: true },
            { name: 'Syllabus', notes: 'Detailed course outlines', isMandatory: true },
            { name: 'CV & Cover Letter', notes: 'Research interests', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'TOPoliTO Scholarship', amount: '€8,000', deadline: 'Automatic', chance: 'Competitive', description: 'Merit-based grant.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Get validated.' },
              { step: 2, title: 'VFS appointment', description: 'Book slot.' },
              { step: 3, title: 'Visa Interview', description: 'If requested.' }
            ],
            tips: ['Start preparing financial documents (sponsor bank statements) 6 months in advance so the account shows maturity.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Turin is relatively affordable. A single room costs around €350-500/month.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply within 8 days.'
          }
        }
      }
    ]
  },
  {
    id: '3', name: 'University of Milan', country: 'Italy', city: 'Milan',
    ranking: 3, acceptanceRate: 50, tuition: 3500,
    courses: ['Medicine', 'Science', 'Humanities', 'Politics'],
    image: '/images/universities/university-of-milan.webp',
    photoCredit: {
      author: 'Goldmund100',
      source: 'https://commons.wikimedia.org/wiki/File:Festa_del_Perdono_Facciata_Milano.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    },
    description: 'La Statale (University of Milan) is a leading public teaching and research university. Highly prestigious for Medicine (IMS), Law, and Political Sciences.',
    hasScholarship: true, rating: 4.3,
    programs: [
      // --- MEDICINE ---
      {
        id: 'mi-med-1', name: 'M.D. International Medical School (IMS)', category: 'Medicine', tuition: 3500, duration: '6 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Universitaly (IMAT)',
            portalUrl: 'https://www.universitaly.it/',
            applicationFee: '€130 (IMAT Fee)',
            deadlines: [
              { intake: 'IMAT Registration', date: 'July (Dates vary yearly)' }
            ],
            steps: [
              { step: 1, title: 'IMAT Exam Registration', description: 'Register on Universitaly for the national IMAT exam (July).', crucialTip: 'Milan IMS is often the highest-scoring medical school in Italy. You must be exceptionally prepared for the IMAT and list Milan as your first choice.' },
              { step: 2, title: 'Take the IMAT', description: 'Take the exam in September. The exam tests logic, biology, chemistry, physics, and math.' },
              { step: 3, title: 'Enrollment', description: 'Wait for the national ranking results to secure your spot. Scrollings happen weekly.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: 'Must be 12 years of education', isMandatory: true },
            { name: 'IMAT Receipt', notes: 'Proof of registration', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ (Sometimes waived but good for visa)', isMandatory: false }
          ],
          scholarships: [
            { name: 'DSU Regional Scholarship', amount: 'Up to €7,200/yr', deadline: 'Late August', chance: 'High (Income based)', description: 'Free housing, meals, and stipend up to €7,200/year based on ISEE Parificato.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: 'Urgent (2-4 weeks)',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Along with IMAT registration.' },
              { step: 2, title: 'Book VFS appointment', description: 'Wait for admission confirmation.' },
              { step: 3, title: 'Consulate interview', description: 'Milan consulates are notoriously strict.' }
            ],
            tips: ['Milan consulates are strict. Ensure your bank statements show consistent income rather than a sudden large deposit.', 'Show proof of accommodation in Milan, even if it is a temporary 30-day Airbnb.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look for housing near the LITA Segrate campus or the main hospital.',
            insurance: 'Tessera Sanitaria (Italian NHS) is €149/year and mandatory for clinical years.',
            residencePermit: 'File Kit Giallo within 8 days.'
          }
        }
      },

      // --- SCIENCE / DATA ---
      {
        id: 'mi-sci-1', name: 'M.Sc. Data Science and Economics', category: 'Science', tuition: 3500, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UNIMI Portal',
            portalUrl: 'https://www.unimi.it/en/study/bachelor-and-master-study/degree-programme-enrollment',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Non-EU Call', date: 'March - May' }
            ],
            steps: [
              { step: 1, title: 'Online Application', description: 'Submit documents via the unimi.it portal.' },
              { step: 2, title: 'Academic Committee Review', description: 'Evaluation of your quantitative background.', crucialTip: 'Requires strong ECTS credits in Advanced Math, Statistics, and Micro/Macro Economics.' },
              { step: 3, title: 'Pre-enrollment', description: 'Mandatory Universitaly registration for non-EU students.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Math/CS/Econ heavy', isMandatory: true },
            { name: 'Detailed Syllabus', notes: 'Course descriptions', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Max 2 pages each', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Excellence Scholarship', amount: '€6,000 per year', deadline: 'Automatic', chance: 'Competitive', description: 'For top international students.' },
            { name: 'DSU Regional Scholarship', amount: 'Up to €7,200', deadline: 'Late August', chance: 'High (Income based)', description: 'Benefits based on family ISEE.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Get Universitaly summary.' },
              { step: 2, title: 'Book VFS appointment', description: 'Secure slot.' },
              { step: 3, title: 'Provide financial documents', description: 'Bank statements & ITRs.' }
            ],
            tips: ['Milan is Italy\'s most expensive city. Consulates prefer to see solid financial backing (€8000+) beyond the strict minimum requirement of €6,079.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look in the Città Studi area or Lambrate.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'mi-sci-2', name: 'B.Sc. Artificial Intelligence', category: 'Science', tuition: 3500, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UNIMI Portal',
            portalUrl: 'https://www.unimi.it/en/study',
            applicationFee: '€30',
            deadlines: [
              { intake: 'TOLC-I Exam', date: 'Spring/Summer sessions' }
            ],
            steps: [
              { step: 1, title: 'TOLC-I or SAT', description: 'Take the required entrance exam (TOLC-I in English or SAT).', crucialTip: 'SAT scores above 1250 are highly competitive and can exempt you from the TOLC-I.' },
              { step: 2, title: 'Ranking', description: 'Admissions are strictly based on test scores.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-I or SAT Score', notes: 'Official test report', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'DSU Regional Scholarship', amount: 'Up to €7,200', deadline: 'Late August', chance: 'High (Income based)', description: 'Crucial for offsetting high living costs in Milan.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Wait for test results.' },
              { step: 2, title: 'VFS appointment', description: 'Book slot.' },
              { step: 3, title: 'DOV/CIMEA Submission', description: 'Prove 12 years of schooling.' }
            ],
            tips: ['Apply for the CIMEA Statement of Comparability immediately after graduation. Do not wait for August.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Bicocca or Città Studi areas are best for STEM students.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- HUMANITIES ---
      {
        id: 'mi-hum-1', name: 'B.A. Ancient Civilizations for the Contemporary World', category: 'Humanities', tuition: 3500, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UNIMI Portal',
            portalUrl: 'https://www.unimi.it/en/study',
            applicationFee: '€30',
            deadlines: [
              { intake: 'TOLC-SU Exam', date: 'Spring/Summer' }
            ],
            steps: [
              { step: 1, title: 'TOLC-SU Test', description: 'Take the TOLC-SU exam in English.' },
              { step: 2, title: 'Submit Application', description: 'Apply via the UNIMI student portal.', crucialTip: 'The entrance test evaluates reading comprehension and knowledge acquired in high school. Study the CISIA test syllabus.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-SU Certificate', notes: 'Test results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'DSU Regional Scholarship', amount: 'Up to €7,200', deadline: 'Late August', chance: 'High (Income based)', description: 'Regional support based on family income.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory.' },
              { step: 2, title: 'VFS appointment', description: 'Submit documents.' },
              { step: 3, title: 'Consulate interview', description: 'Motivation check.' }
            ],
            tips: ['Demonstrate a clear academic interest in Humanities and Italian heritage during your visa interview.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look along the Metro M1 or M3 lines for easier commutes.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- POLITICS / ECONOMICS ---
      {
        id: 'mi-pol-1', name: 'B.A. International Politics, Law and Economics (IPLE)', category: 'Politics', tuition: 3500, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UNIMI Portal',
            portalUrl: 'https://www.unimi.it/en/study',
            applicationFee: '€30',
            deadlines: [
              { intake: 'TOLC-E Exam', date: 'March - July' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-E Test', description: 'Mandatory entrance exam.' },
              { step: 2, title: 'Wait for Ranking', description: 'Highly competitive program, high test score required.', crucialTip: 'The TOLC-E places heavy emphasis on Logic and Mathematics. Do not underestimate the math section!' },
              { step: 3, title: 'Universitaly', description: 'Complete pre-enrollment.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-E Certificate', notes: 'Official results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Excellence Scholarship', amount: '€6,000', deadline: 'Automatic', chance: 'Very Competitive', description: 'Tuition waiver + grant.' },
            { name: 'DSU Regional Scholarship', amount: 'Up to €7,200', deadline: 'Late August', chance: 'High (Income based)', description: 'Based on ISEE Parificato.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Get validated.' },
              { step: 2, title: 'VFS appointment', description: 'Submit paperwork.' },
              { step: 3, title: 'Visa Interview', description: 'Be prepared for questions.' }
            ],
            tips: ['Consulate officers often ask why you chose IPLE in Milan over other political science programs. Prepare a strong, specific answer.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look in areas like Porta Romana, though it is expensive.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply within 8 days.'
          }
        }
      }
    ]
  },
  {
    id: '4', name: 'Sapienza University', country: 'Italy', city: 'Rome',
    ranking: 4, acceptanceRate: 60, tuition: 2200,
    courses: ['Engineering', 'Computer Science', 'Business', 'Humanities', 'Medicine'],
    image: '/images/universities/sapienza-university.webp',
    photoCredit: {
      author: 'Melirius',
      source: 'https://commons.wikimedia.org/wiki/File:Sapienza_entrance_(20040201351).jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    },
    description: 'Europe\'s largest university by enrollment. Founded in 1303, offering a rich history and numerous English-taught programs right in the heart of Rome.',
    hasScholarship: true, rating: 4.4,
    programs: [
      // --- ENGINEERING & CS ---
      {
        id: 'sap-eng-1', name: 'M.Sc. Artificial Intelligence and Robotics', category: 'Engineering', tuition: 2200, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sapienza InfoStud',
            portalUrl: 'https://www.uniroma1.it/en/pagina/infostud-platform',
            applicationFee: '€30 (Pre-selection fee)',
            deadlines: [
              { intake: 'Pre-selection (Non-EU)', date: 'November - April (Rolling)' }
            ],
            steps: [
              { step: 1, title: 'Pre-selection', description: 'Submit your bachelor transcripts and syllabus on the Sapienza InfoStud portal for pre-evaluation.' },
              { step: 2, title: 'Acceptance Letter', description: 'If your background matches, you receive an official pre-acceptance letter.', crucialTip: 'Sapienza evaluates your bachelor\'s syllabus very strictly against their Italian equivalent. Ensure your syllabus clearly details topics in calculus, linear algebra, and basic programming.' },
              { step: 3, title: 'Universitaly', description: 'Complete pre-enrollment to trigger the visa process.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Must show all subjects and grades', isMandatory: true },
            { name: 'Detailed Syllabus', notes: 'Official course descriptions', isMandatory: true },
            { name: 'Recommendation Letters', notes: '2 academic references', isMandatory: false },
            { name: 'Passport', notes: 'Valid for at least 2 years', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ or TOEFL 80+', isMandatory: true }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200 + Meals', deadline: 'Late July', chance: 'High (Income based)', description: 'Regional scholarship in Rome. Covers tuition, meals, and gives a stipend based on ISEE (family income).' },
            { name: 'Invest Your Talent in Italy', amount: '€8,100 per year', deadline: 'March', chance: 'Competitive', description: 'Prestigious national scholarship for select countries (India, Turkey, Brazil, etc.).' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '6 - 10 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly approval', description: 'Mandatory step for all Italian universities.' },
              { step: 2, title: 'VFS appointment', description: 'Book slot at your local consulate/VFS.' },
              { step: 3, title: 'Visa interview', description: 'Consulate may ask about your motivations.' }
            ],
            tips: ['Rome consulates can be notoriously slow, especially in August. Submit your visa application in June or July if possible!', 'Provide clear proof of accommodation in Rome (like a hotel booking for the first 30 days).'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look for housing in San Lorenzo or Piazza Bologna, which are close to the main campus.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply for the Permesso di Soggiorno within 8 days of arriving at Fiumicino Airport.'
          }
        }
      },
      {
        id: 'sap-cs-1', name: 'B.Sc. Applied Computer Science and Artificial Intelligence', category: 'Computer Science', tuition: 2200, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sapienza InfoStud',
            portalUrl: 'https://www.uniroma1.it/en/pagina/infostud-platform',
            applicationFee: '€30',
            deadlines: [
              { intake: 'TOLC-I Exam', date: 'March - July' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-I or SAT', description: 'Mandatory test. Check specific cut-off scores.' },
              { step: 2, title: 'Submit Application', description: 'Apply via InfoStud and wait for the ranking.', crucialTip: 'The English TOLC-I is required. Scoring above 30/50 is generally safe for admission.' },
              { step: 3, title: 'Enrollment', description: 'Pay the regional tax (€140) to secure your spot.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years of schooling', isMandatory: true },
            { name: 'TOLC-I/SAT Score', notes: 'Entrance exam results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200', deadline: 'Late July', chance: 'High (Income based)', description: 'Regional scholarship for students in the Lazio region.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: '6 - 10 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Universitaly.' },
              { step: 2, title: 'Book VFS appointment', description: 'Secure a date.' },
              { step: 3, title: 'DOV/CIMEA Submission', description: 'Prove 12 years of schooling.' }
            ],
            tips: ['Start DOV (Declaration of Value) procedures early, as Italian embassies in some countries take months to issue the DOV for high school diplomas.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'San Lorenzo is the classic student district, very close to Sapienza.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'sap-eng-2', name: 'M.Sc. Cybersecurity', category: 'Computer Science', tuition: 2200, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sapienza InfoStud',
            portalUrl: 'https://www.uniroma1.it/en/pagina/infostud-platform',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Pre-selection', date: 'November - April' }
            ],
            steps: [
              { step: 1, title: 'Academic Evaluation', description: 'Submit documents for a background check in Computer Science/Engineering.' },
              { step: 2, title: 'Skype Interview', description: 'Sometimes required if the committee needs to verify your technical skills.', crucialTip: 'Be prepared to discuss basic networking, cryptography, and operating systems concepts during the interview.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'CS/IT related', isMandatory: true },
            { name: 'Syllabus', notes: 'Highlight security/networking modules', isMandatory: true },
            { name: 'CV', notes: 'Include GitHub links if applicable', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200', deadline: 'Late July', chance: 'High (Income based)', description: 'Based on family income.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '6 - 10 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly', description: 'Pre-enroll' },
              { step: 2, title: 'VFS appointment', description: 'Book slot' },
              { step: 3, title: 'Submit financial proof', description: 'Bank statements' }
            ],
            tips: ['Ensure your sponsor\'s bank statements show a consistent balance for the last 6 months. Sudden large deposits are a red flag for the consulate.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look around Piazza Bologna for slightly quieter living than San Lorenzo.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File Kit Giallo.'
          }
        }
      },

      // --- BUSINESS & ECONOMICS ---
      {
        id: 'sap-bus-1', name: 'B.Sc. Global Humanities', category: 'Humanities', tuition: 2200, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sapienza InfoStud',
            portalUrl: 'https://www.uniroma1.it/en/pagina/infostud-platform',
            applicationFee: '€30',
            deadlines: [
              { intake: 'TOLC-SU Exam', date: 'April - July' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-SU', description: 'Required entrance exam in English.' },
              { step: 2, title: 'Submit Score', description: 'Apply via InfoStud.', crucialTip: 'The TOLC-SU focuses heavily on reading comprehension and logic. Practice with CISIA materials.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-SU Score', notes: 'Exam results', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200', deadline: 'Late July', chance: 'High (Income based)', description: 'Full coverage of basic living expenses.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '6 - 10 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Universitaly.' },
              { step: 2, title: 'VFS appointment', description: 'Book early.' },
              { step: 3, title: 'Visa Interview', description: 'Motivation check.' }
            ],
            tips: ['Demonstrate why you want to study humanities in Rome specifically (e.g., access to ancient ruins, Vatican archives). It shows genuine intent.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Rome is expensive; consider neighborhoods slightly further out like Tiburtina on the Metro B line.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },
      {
        id: 'sap-bus-2', name: 'M.Sc. Business Management', category: 'Business', tuition: 2200, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sapienza InfoStud',
            portalUrl: 'https://www.uniroma1.it/en/pagina/infostud-platform',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Pre-selection', date: 'December - May' }
            ],
            steps: [
              { step: 1, title: 'Pre-selection', description: 'Submit your CV and bachelor transcripts.' },
              { step: 2, title: 'Interview', description: 'Motivational interview with the business faculty.', crucialTip: 'Have a clear career goal. The faculty wants to see how their specific program will help you achieve it.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Business/Economics degree', isMandatory: true },
            { name: 'CV', notes: 'Professional layout', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Max 1.5 pages', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200', deadline: 'Late July', chance: 'High (Income based)', description: 'Regional scholarship.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '6 - 10 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Clearance.' },
              { step: 2, title: 'VFS appointment', description: 'Book slot.' },
              { step: 3, title: 'Visa interview', description: 'Submit financials.' }
            ],
            tips: ['Provide strong ties to your home country (property, family business) to prove you will return after your studies, a common requirement for business students.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Piazza Bologna or Nomentano.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      },

      // --- MEDICINE ---
      {
        id: 'sap-med-1', name: 'M.D. Medicine and Surgery', category: 'Medicine', tuition: 2900, duration: '6 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Universitaly (IMAT)',
            portalUrl: 'https://www.universitaly.it/',
            applicationFee: '€130 (IMAT Fee)',
            deadlines: [
              { intake: 'IMAT Registration', date: 'July (Dates vary yearly)' }
            ],
            steps: [
              { step: 1, title: 'IMAT Registration', description: 'Register on Universitaly for the national IMAT exam (July).', crucialTip: 'Sapienza is one of the most competitive IMAT choices. You must list them as your 1st choice if you want to study there.' },
              { step: 2, title: 'Take the IMAT', description: 'Take the exam in September. Sapienza is highly sought after.' },
              { step: 3, title: 'Enrollment', description: 'Wait for the national ranking to be published.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required, science background', isMandatory: true },
            { name: 'IMAT Registration Receipt', notes: 'Required for exam', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ (Sometimes waived)', isMandatory: false }
          ],
          scholarships: [
            { name: 'LazioDisco', amount: 'Up to €7,200/yr for 6 years', deadline: 'Late July', chance: 'High (Income based)', description: 'Extremely helpful for the long 6-year duration.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: 'Urgent (2-4 weeks)',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Simultaneous with exam.' },
              { step: 2, title: 'Visa for exam (if needed)', description: 'If taking IMAT in Italy.' },
              { step: 3, title: 'Final Study Visa', description: 'Convert after admission.' }
            ],
            tips: ['IMAT results are announced late (October). Prepare all your financial documents and DOV over the summer so you can apply the day results drop.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look for housing near the Policlinico Umberto I hospital where clinicals take place.',
            insurance: 'Poste Italiane (€150) or Tessera Sanitaria (NHS).',
            residencePermit: 'File within 8 days.'
          }
        }
      }
    ]
  },
  {
    id: '5', name: 'TU Munich', country: 'Germany', city: 'Munich',
    ranking: 5, acceptanceRate: 35, tuition: 0,
    courses: ['Engineering', 'Data Science', 'Business'],
    image: '/images/universities/tu-munich.webp',
    photoCredit: {
      author: 'Rufus46',
      source: 'https://commons.wikimedia.org/wiki/File:Technische_Universitaet_Muenchen-1.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'Germany\'s top technical university. Known globally for its engineering excellence, extremely strong industry ties, and mostly tuition-free education.',
    hasScholarship: false, rating: 4.7,
    programs: [
      // --- ENGINEERING ---
      {
        id: 'tum-eng-1', name: 'M.Sc. Aerospace Engineering', category: 'Engineering', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUMonline',
            portalUrl: 'https://campus.tum.de/',
            applicationFee: 'None (uni-assist charges €75)',
            deadlines: [
              { intake: 'Winter Semester', date: 'May 31' },
              { intake: 'Summer Semester', date: 'November 30' }
            ],
            steps: [
              { step: 1, title: 'VPD via uni-assist', description: 'Mandatory. Have your foreign bachelor degree evaluated by uni-assist to generate a Vorprüfungsdokumentation (VPD).', crucialTip: 'Getting the VPD can take 4-6 weeks. You MUST apply to uni-assist by April at the latest for the Winter intake.' },
              { step: 2, title: 'TUMonline Application', description: 'Upload the VPD, motivation letter, and transcripts to TUMonline.' },
              { step: 3, title: 'Aptitude Assessment (Eignungsverfahren)', description: 'TUM uses a rigorous point system (max 100 points) based on your grades and background. >74 points = Direct Admission. 60-74 = Interview.' }
            ]
          },
          requiredDocuments: [
            { name: 'VPD (uni-assist)', notes: 'Grade conversion to German system', isMandatory: true },
            { name: 'Bachelor Transcripts', notes: 'Must include grading scale', isMandatory: true },
            { name: 'Module Catalog / Syllabus', notes: 'Crucial for the Eignungsverfahren', isMandatory: true },
            { name: 'Motivation Letter', notes: '1-2 pages explaining your fit', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+ or TOEFL 88+', isMandatory: true }
          ],
          scholarships: [
            { name: 'DAAD Scholarships', amount: '€934/month', deadline: 'Varies', chance: 'Competitive', description: 'Germany-wide scholarship. Highly competitive but offers full living expenses.' },
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'June', chance: 'Competitive', description: 'Merit-based grant for high achievers.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208 (Blocked Account)',
            steps: [
              { step: 1, title: 'Open Blocked Account (Sperrkonto)', description: 'Deposit €11,208 to prove financial stability.' },
              { step: 2, title: 'Get Public Health Insurance', description: 'TK, AOK, or Barmer are required for enrollment.' },
              { step: 3, title: 'Apply at VFS/Consulate', description: 'Submit passport, admission letter, and Sperrkonto.' }
            ],
            tips: ['A Blocked Account is strictly required. Do not apply for the visa without it. Services like Expatrio, Fintiba, or Coracle offer fast setups.', 'Munich visa applications can be heavily delayed during peak season (August). Apply immediately.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Munich is the most expensive city in Germany. Apply for student dorms (Studentenwerk) the absolute second you get your admission letter, though waitlists can be 3-4 semesters long. Look for private WGs on WG-Gesucht.',
            insurance: 'Public insurance (TK/AOK) is ~€120/month.',
            residencePermit: 'Register your address (Anmeldung) at the KVR within 14 days of arrival.'
          }
        }
      },
      {
        id: 'tum-eng-2', name: 'M.Sc. Computational Mechanics', category: 'Engineering', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUMonline',
            portalUrl: 'https://campus.tum.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'May 31' }
            ],
            steps: [
              { step: 1, title: 'VPD via uni-assist', description: 'Get your foreign documents evaluated.' },
              { step: 2, title: 'TUMonline Application', description: 'Submit all required documents.' },
              { step: 3, title: 'Aptitude Assessment', description: 'Evaluation of your academic background in Mechanics/Math.', crucialTip: 'Requires deep knowledge in mechanics, mathematics, and numerical methods. If your bachelor lacked these, you will likely be rejected.' }
            ]
          },
          requiredDocuments: [
            { name: 'VPD (uni-assist)', notes: 'Mandatory for non-EU degrees', isMandatory: true },
            { name: 'Transcripts & Syllabus', notes: 'Highlight math/mechanics', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Academic focus', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'TUM Scholarship for International Students', amount: '€500 - €1,500 one-off', deadline: 'November', chance: 'Medium', description: 'A one-off financial aid for students in need.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Set up via Expatrio/Fintiba.' },
              { step: 2, title: 'Health Insurance', description: 'Required for both visa and enrollment.' },
              { step: 3, title: 'Visa application', description: 'Submit at German consulate.' }
            ],
            tips: ['Start looking for accommodation in Munich immediately after admission; it is notoriously difficult to find housing and you need an address (Anmeldung) to activate your blocked account.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look in areas slightly further out like Garching (where the research campus is) or Freising.',
            insurance: 'TK or AOK (~€120/month).',
            residencePermit: 'Register at the KVR.'
          }
        }
      },
      
      // --- DATA SCIENCE & ROBOTICS ---
      {
        id: 'tum-sci-1', name: 'M.Sc. Robotics, Cognition, Intelligence', category: 'Data Science', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUMonline',
            portalUrl: 'https://campus.tum.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'May 31' }
            ],
            steps: [
              { step: 1, title: 'VPD Evaluation', description: 'Apply via uni-assist early.' },
              { step: 2, title: 'TUMonline Application', description: 'Upload all docs.' },
              { step: 3, title: 'Aptitude Interview', description: 'Usually required for this interdisciplinary program.', crucialTip: 'The interview often tests basic robotics kinematics, programming logic, and AI fundamentals. Be prepared to solve technical problems live.' }
            ]
          },
          requiredDocuments: [
            { name: 'VPD (uni-assist)', notes: 'Required', isMandatory: true },
            { name: 'Transcripts & Syllabus', notes: 'Must include CS and Mech/EE credits', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Focus on robotics projects', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'DAAD Scholarships', amount: '€934/month', deadline: 'Varies', chance: 'Competitive', description: 'National funding for outstanding students.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit funds.' },
              { step: 2, title: 'Health Insurance', description: 'Get TK/AOK.' },
              { step: 3, title: 'Visa Interview', description: 'Submit paperwork.' }
            ],
            tips: ['If your visa is delayed, you can request an extension letter from TUM. The university is well aware of German consulate delays in places like India.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Check WG-Gesucht daily. Be careful of housing scams (never pay a deposit before seeing the room or signing a contract).',
            insurance: 'TK is popular among international students.',
            residencePermit: 'Book KVR appointment early.'
          }
        }
      },

      // --- BUSINESS & MANAGEMENT ---
      {
        id: 'tum-bus-1', name: 'B.Sc. Management and Technology', category: 'Business', tuition: 0, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUMonline',
            portalUrl: 'https://campus.tum.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'July 15' }
            ],
            steps: [
              { step: 1, title: 'VPD via uni-assist', description: 'Submit high school diploma for evaluation.' },
              { step: 2, title: 'TUMonline Application', description: 'Apply directly via the university portal.' },
              { step: 3, title: 'Aptitude Assessment', description: 'Points awarded based on high school grades in Math and English.', crucialTip: 'If your high school grades do not meet the direct admission threshold, you will be invited to a 20-minute interview.' }
            ]
          },
          requiredDocuments: [
            { name: 'VPD (uni-assist)', notes: 'High school conversion', isMandatory: true },
            { name: 'High School Transcripts', notes: 'Must show Math/English grades', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Explain your interest in tech+business', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'June', chance: 'Competitive', description: 'Merit based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Open Blocked Account', description: 'Use Expatrio/Coracle.' },
              { step: 2, title: 'Public Health Insurance', description: 'Mandatory.' },
              { step: 3, title: 'Submit Visa Application', description: 'At local VFS/Consulate.' }
            ],
            tips: ['Use services like Expatrio or Coracle to get the Blocked Account and Health Insurance "Value Package" quickly. It streamlines the visa process significantly.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Apply to the Munich Student Union (Studentenwerk) immediately. Rents in Munich can easily exceed €800 for a single room in a shared apartment.',
            insurance: 'TK/AOK.',
            residencePermit: 'File at KVR.'
          }
        }
      },
      {
        id: 'tum-bus-2', name: 'B.Sc. Management & Data Science (Heilbronn)', category: 'Business', tuition: 0, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUMonline',
            portalUrl: 'https://campus.tum.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'July 15' }
            ],
            steps: [
              { step: 1, title: 'VPD via uni-assist', description: 'Have your high school grades converted to the German system.' },
              { step: 2, title: 'TUMonline', description: 'Submit your application.' },
              { step: 3, title: 'Interview', description: 'May be required based on your initial point score.', crucialTip: 'Note that this program is at the HEILBRONN campus, NOT in Munich. Ensure you are comfortable studying in a smaller city.' }
            ]
          },
          requiredDocuments: [
            { name: 'VPD', notes: 'Mandatory', isMandatory: true },
            { name: 'High School Diploma', notes: 'With math/science focus', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Why Data Science & Business?', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Dieter Schwarz Foundation Scholarship', amount: 'Various', deadline: 'Check portal', chance: 'High', description: 'Specifically for students at the Heilbronn campus.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Required.' },
              { step: 2, title: 'Health Insurance', description: 'Required.' },
              { step: 3, title: 'Visa Interview', description: 'Submit docs.' }
            ],
            tips: ['Since this is at the Heilbronn campus (Baden-Württemberg), finding accommodation is significantly cheaper and easier than in Munich. Make sure you mention Heilbronn at your visa interview, not Munich!'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Heilbronn is much more affordable. You can easily find a WG for €300-€450/month.',
            insurance: 'TK or AOK.',
            residencePermit: 'Register at the local Heilbronn Bürgeramt.'
          }
        }
      }
    ]
  },
  {
    id: '6', name: 'University of Bologna', country: 'Italy', city: 'Bologna',
    ranking: 6, acceptanceRate: 65, tuition: 2000,
    courses: ['Medicine', 'Economics', 'Science', 'Humanities'],
    image: '/images/universities/university-of-bologna.webp',
    photoCredit: {
      author: 'Mattia Barci',
      source: 'https://commons.wikimedia.org/wiki/File:Palazzo_Poggi_UniBo.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'The oldest university in the Western world (founded 1088). A beautiful, historic city with a massive and vibrant international student population.',
    hasScholarship: true, rating: 4.5,
    programs: [
      // --- MEDICINE ---
      {
        id: 'unibo-med-1', name: 'M.D. Medicine and Surgery', category: 'Medicine', tuition: 2500, duration: '6 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Universitaly & Studenti Online',
            portalUrl: 'https://studenti.unibo.it/',
            applicationFee: '€130 (IMAT)',
            deadlines: [
              { intake: 'IMAT Registration', date: 'July (Varies yearly)' }
            ],
            steps: [
              { step: 1, title: 'IMAT Exam Registration', description: 'Register for the national IMAT exam on Universitaly.' },
              { step: 2, title: 'Take the IMAT', description: 'Test is usually held in September. The Bologna campus is one of the most competitive in Italy.' },
              { step: 3, title: 'Check Rankings', description: 'Monitor the weekly scrollings on the CINECA portal.', crucialTip: 'If you are non-EU, there is usually only ONE ranking list and no scrollings. You must score exceptionally high on the first try.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: 'Must be 12 years of education', isMandatory: true },
            { name: 'IMAT Receipt', notes: 'Proof of registration', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ (Not mandatory for IMAT, but good for visa)', isMandatory: false }
          ],
          scholarships: [
            { name: 'ER.GO Scholarship', amount: 'Up to €7,200/yr', deadline: 'August', chance: 'High (Income based)', description: 'Crucial for a 6-year degree. Provides housing, meals, and a stipend based on ISEE.' }
          ],
          visaProcess: {
            cost: '€50 + VFS',
            processingTime: 'Urgent (2-4 weeks)',
            financialProofRequired: '€6,079.45/year',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory.' },
              { step: 2, title: 'Book VFS appointment', description: 'As soon as IMAT is passed.' },
              { step: 3, title: 'Submit DOV or CIMEA', description: 'Required to prove 12 years of schooling.' }
            ],
            tips: ['Start the Declaration of Value (DOV) process via your local Italian embassy as soon as you graduate high school. The Italian embassy in your home country might take months.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Bologna is facing a severe housing crisis. Start looking for accommodation months in advance. Use platforms like DoveVivo, HousingAnywhere, and local Facebook groups. Beware of scams.',
            insurance: 'Tessera Sanitaria (€149/year).',
            residencePermit: 'File Kit Giallo within 8 days at the post office.'
          }
        }
      },

      // --- ECONOMICS ---
      {
        id: 'unibo-eco-1', name: 'B.Sc. Economics and Finance', category: 'Business', tuition: 2000, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Studenti Online',
            portalUrl: 'https://studenti.unibo.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: '1st Intake (TOLC-E/SAT)', date: 'February - April' },
              { intake: '2nd Intake', date: 'May - July' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-E or SAT', description: 'The primary admission criterion is your test score.', crucialTip: 'A SAT score above 1300 almost guarantees admission in the first intake. Do not wait for the second intake as spots fill up.' },
              { step: 2, title: 'Apply on Studenti Online', description: 'Submit your application and pay the €30 fee.' },
              { step: 3, title: 'Check the Ranking', description: 'Admissions are strictly rank-based.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'SAT/TOLC-E', notes: 'Official score report', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+ (Often waived if SAT is high)', isMandatory: true }
          ],
          scholarships: [
            { name: 'Unibo Action 1&2', amount: '€11,000 + Waiver', deadline: 'April/May', chance: 'Competitive', description: 'Study grants and tuition fee waivers based on SAT scores.' },
            { name: 'ER.GO Scholarship', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Regional scholarship based on ISEE calculation.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory.' },
              { step: 2, title: 'Gather financial proofs', description: 'Bank statements.' },
              { step: 3, title: 'Submit visa application', description: 'VFS Global.' }
            ],
            tips: ['Provide bank statements showing at least €6,000 per year of study for the visa, but aim for €8,000+ to be safe as Bologna is expensive.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look in the San Donato or Bolognina areas for slightly cheaper rents.',
            insurance: 'Poste Italiane (€150/year).',
            residencePermit: 'Apply within 8 days.'
          }
        }
      },
      {
        id: 'unibo-eco-2', name: 'M.Sc. Economics', category: 'Business', tuition: 2000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Studenti Online',
            portalUrl: 'https://studenti.unibo.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: '1st Intake', date: 'February' },
              { intake: '2nd Intake', date: 'April' }
            ],
            steps: [
              { step: 1, title: 'Check Entry Requirements', description: 'Ensure your degree has enough ECTS credits in Math, Statistics, and Micro/Macroeconomics.' },
              { step: 2, title: 'Apply on Studenti Online', description: 'Upload all syllabus and transcript documents.' },
              { step: 3, title: 'Interview', description: 'Sometimes required to assess motivation and technical knowledge.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Quantitative focus', isMandatory: true },
            { name: 'Detailed Syllabus', notes: 'Course descriptions for ECTS checking', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Academic focus', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Unibo Action 1&2', amount: '€11,000 + Waiver', deadline: 'April', chance: 'Competitive', description: 'Based on GRE/GMAT scores.' },
            { name: 'ER.GO Scholarship', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Regional support.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly approval', description: 'Wait for summary.' },
              { step: 2, title: 'VFS Appointment', description: 'Book early.' },
              { step: 3, title: 'Submit financial proof', description: 'Show strong backing.' }
            ],
            tips: ['Apply for your CIMEA Statement of Comparability immediately after being admitted. UNIBO strictly requires this for enrollment, and CIMEA can take up to 60 days.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Consider towns just outside Bologna connected by train (e.g., Forlì, Imola) if you cannot find housing in the city center.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File Kit Giallo.'
          }
        }
      },

      // --- SCIENCE ---
      {
        id: 'unibo-sci-1', name: 'B.Sc. Genomics', category: 'Science', tuition: 2000, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Studenti Online',
            portalUrl: 'https://studenti.unibo.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: '1st Intake', date: 'March' },
              { intake: '2nd Intake', date: 'May' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-I or SAT', description: 'Used to rank candidates.' },
              { step: 2, title: 'Studenti Online Application', description: 'Register and apply during the intake windows.', crucialTip: 'This program is held at the Ravenna campus, NOT Bologna. Make sure you apply for housing in Ravenna.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-I/SAT', notes: 'Test scores', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'ER.GO Scholarship', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Regional support.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory.' },
              { step: 2, title: 'Visa interview', description: 'Submit docs.' },
              { step: 3, title: 'DOV Submission', description: 'Must prove 12 years education.' }
            ],
            tips: ['Ensure your passport is valid for at least 3 months beyond the intended stay. Mention you will be studying in Ravenna.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Housing in Ravenna is significantly cheaper and easier to find than in Bologna.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply at the Ravenna post office.'
          }
        }
      },

      // --- HUMANITIES ---
      {
        id: 'unibo-hum-1', name: 'B.A. European Studies', category: 'Humanities', tuition: 2000, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Studenti Online',
            portalUrl: 'https://studenti.unibo.it/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'Spring Intake', date: 'April' }
            ],
            steps: [
              { step: 1, title: 'Take the TOLC-SU', description: 'Mandatory humanities entrance exam.' },
              { step: 2, title: 'Studenti Online', description: 'Submit score and documents.', crucialTip: 'This program is held at the Forlì campus. Do not look for housing in Bologna city!' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Diploma', notes: '12 years required', isMandatory: true },
            { name: 'TOLC-SU', notes: 'Official score', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 5.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'ER.GO Scholarship', amount: 'Up to €7,200', deadline: 'August', chance: 'High (Income based)', description: 'Based on ISEE Parificato.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly pre-enrollment', description: 'Mandatory.' },
              { step: 2, title: 'VFS appointment', description: 'Submit paperwork.' },
              { step: 3, title: 'Consulate interview', description: 'Motivation check.' }
            ],
            tips: ['If your sponsor is not a direct parent, bring extra documentation (affidavits) proving their financial commitment.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Forlì is a student town with cheaper rents than Bologna. Look near the campus.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Apply at the Forlì post office.'
          }
        }
      }
    ]
  },
  {
    id: '7', name: 'RWTH Aachen', country: 'Germany', city: 'Aachen',
    ranking: 7, acceptanceRate: 40, tuition: 0,
    courses: ['Engineering', 'Data Science', 'Biomedical'],
    image: '/images/universities/rwth-aachen.webp',
    photoCredit: {
      author: 'Hendrik Brixius',
      source: 'https://commons.wikimedia.org/wiki/File:1196-18-rwth-aachen-hg-von-hendrik-brixius.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'Germany\'s largest technical university and part of the elite TU9 network. Extremely rigorous, with close ties to the German automotive and manufacturing industries.',
    hasScholarship: false, rating: 4.6,
    programs: [
      // --- ENGINEERING ---
      {
        id: 'rwth-eng-1', name: 'M.Sc. Automotive Engineering', category: 'Engineering', tuition: 0, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'RWTHonline',
            portalUrl: 'https://online.rwth-aachen.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'March 1 (Non-EU)' }
            ],
            steps: [
              { step: 1, title: 'Check Credit Requirements', description: 'RWTH is notorious for strictly checking your Bachelor\'s syllabus. You must have exact equivalents in Math, Mechanics, and Thermodynamics.', crucialTip: 'Many international students are rejected because their "Mechanics" course does not match the depth of RWTH\'s Mechanics I-III. Compare your syllabus against the RWTH Module Catalog carefully.' },
              { step: 2, title: 'Apply via RWTHonline', description: 'Submit your application before the early March 1st deadline for non-EU students.' },
              { step: 3, title: 'GRE Requirement', description: 'If you are from a non-EU country, the GRE (Quantitative) is strictly required.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Include grading system', isMandatory: true },
            { name: 'Detailed Course Syllabus', notes: 'Must match RWTH modules', isMandatory: true },
            { name: 'GRE Scores', notes: 'Min. Q: 160, V: 145, AW: 3', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+ / TOEFL 90+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'June', chance: 'Competitive', description: 'Merit based grant for high achievers.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Open Blocked Account', description: 'Use Expatrio/Coracle.' },
              { step: 2, title: 'Public Health Insurance', description: 'TK or AOK.' },
              { step: 3, title: 'VFS Appointment', description: 'Submit all paperwork.' }
            ],
            tips: ['German visas require a Blocked Account (Sperrkonto) with €11,208. The processing time can take 4-8 weeks, so book your VFS slot the day you receive admission.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Aachen is a student city, but housing is notoriously difficult to find. Start applying for the Studierendenwerk dorms before you even receive your admission letter (waitlists are 6-12 months).',
            insurance: 'TK or AOK (€120/month).',
            residencePermit: 'Register at the Bürgerservice Aachen.'
          }
        }
      },
      {
        id: 'rwth-eng-2', name: 'M.Sc. Data Science', category: 'Data Science', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'RWTHonline',
            portalUrl: 'https://online.rwth-aachen.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'March 1 (Non-EU)' }
            ],
            steps: [
              { step: 1, title: 'Pre-check', description: 'Verify that your CS and Math credits align with RWTH\'s strict curriculum requirements.' },
              { step: 2, title: 'Submit Documents', description: 'Upload all documents on RWTHonline.', crucialTip: 'Non-EU applicants MUST submit a valid GRE General Test score. No exceptions.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Quantitative heavy', isMandatory: true },
            { name: 'Syllabus', notes: 'Detailed course descriptions', isMandatory: true },
            { name: 'GRE Scores', notes: 'Q: 160+, V: 145+', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'DAAD Scholarships', amount: '€934/month', deadline: 'Varies by country', chance: 'Competitive', description: 'Check the DAAD database for your specific home country.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Expatrio/Fintiba.' },
              { step: 2, title: 'TK/AOK Health Insurance', description: 'Required for enrollment.' },
              { step: 3, title: 'Visa application', description: 'Submit via VFS.' }
            ],
            tips: ['Do not delay setting up your Blocked Account. It is the #1 reason for visa delays for international students.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look in areas like Burtscheid or Pontviertel. Watch out for WG (shared flat) scams on Facebook.',
            insurance: 'TK or AOK.',
            residencePermit: 'Register your address (Anmeldung) within 14 days.'
          }
        }
      },
      {
        id: 'rwth-eng-3', name: 'M.Sc. Biomedical Engineering', category: 'Biomedical', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'RWTHonline',
            portalUrl: 'https://online.rwth-aachen.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'March 1 (Non-EU)' }
            ],
            steps: [
              { step: 1, title: 'Evaluate Background', description: 'Ensure your degree is in Engineering or Physics.', crucialTip: 'Medical degrees (MBBS, MD) are almost universally rejected because they lack the required engineering math and mechanics credits.' },
              { step: 2, title: 'RWTHonline', description: 'Submit your application.' },
              { step: 3, title: 'Enrollment', description: 'Once accepted, pay the ~€300 semester contribution fee.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'Engineering/Physics focus', isMandatory: true },
            { name: 'Syllabus', notes: 'Proof of Math/Physics ECTS', isMandatory: true },
            { name: 'GRE', notes: 'Required for non-EU', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'June', chance: 'Competitive', description: 'Merit-based grant.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,208',
            steps: [
              { step: 1, title: 'Open Blocked Account', description: 'Fund it with 1 year living costs.' },
              { step: 2, title: 'Health Insurance', description: 'TK or AOK.' },
              { step: 3, title: 'Visa Interview', description: 'Submit at German Consulate.' }
            ],
            tips: ['If your GRE scores are slightly below the threshold, mention your practical work experience during the visa interview as proof of competence.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Apply for Studierendenwerk housing immediately. Private housing often requires a "Schufa" (credit check) which you won\'t have as an international.',
            insurance: 'Public insurance.',
            residencePermit: 'Apply at the SuperC building.'
          }
        }
      }
    ]
  },
  {
    id: '8', name: 'University of Toronto', country: 'Canada', city: 'Toronto',
    ranking: 8, acceptanceRate: 30, tuition: 60000,
    courses: ['Computer Science', 'Business', 'Life Sciences'],
    image: '/images/universities/university-of-toronto.webp',
    photoCredit: {
      author: 'KTMAR',
      source: 'https://commons.wikimedia.org/wiki/File:Facing_North.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    },
    description: 'Canada\'s top-ranked university. World-class research, particularly famous for its contributions to Artificial Intelligence (Deep Learning) and Medicine.',
    hasScholarship: true, rating: 4.8,
    programs: [
      // --- COMPUTER SCIENCE ---
      {
        id: 'uot-cs-1', name: 'B.Sc. Computer Science', category: 'Computer Science', tuition: 60500, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'OUAC & JOIN UofT',
            portalUrl: 'https://www.ouac.on.ca/ouac-105/',
            applicationFee: '$156 CAD (OUAC) + $120 CAD (UofT Supplement)',
            deadlines: [
              { intake: 'Fall Admission', date: 'Early November (Recommended) / January 15 (Final)' }
            ],
            steps: [
              { step: 1, title: 'OUAC Application', description: 'Apply through the Ontario Universities\' Application Centre (OUAC 105 for international students).' },
              { step: 2, title: 'Supplemental Application', description: 'Complete the mandatory CS Supplemental Application on the JOIN UofT portal (short essays on teamwork/problem solving).', crucialTip: 'The CS Supplemental is heavily weighted. Practice answering behavioral questions using the STAR method.' },
              { step: 3, title: 'Post-Admission (POSt)', description: 'Admission is to the CS admission category. You must meet specific grade requirements in your first year to officially enter the CS major.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: 'Grades 9-12 required', isMandatory: true },
            { name: 'CS Supplemental Application', notes: 'Short essays on the portal', isMandatory: true },
            { name: 'Passport', notes: 'Valid for study duration', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+ (no band below 6.0)', isMandatory: true }
          ],
          scholarships: [
            { name: 'Lester B. Pearson Scholarship', amount: 'Full Tuition + Books + Residence', deadline: 'November (School Nomination)', chance: 'Extremely Competitive', description: 'Covers full tuition, books, and residence for 4 years. Requires your high school to nominate you.' },
            { name: 'UofT International Scholar Award', amount: 'Up to $100,000 CAD', deadline: 'Automatic', chance: 'Competitive', description: 'Awarded automatically to exceptional international candidates over 4 years.' }
          ],
          visaProcess: {
            cost: '$150 CAD (Study Permit) + $85 CAD (Biometrics)',
            processingTime: '8 - 14 weeks',
            financialProofRequired: '$20,635 CAD (Living) + First Year Tuition',
            steps: [
              { step: 1, title: 'Get LOA', description: 'Receive your Provincial Attestation Letter (PAL) and Letter of Acceptance.' },
              { step: 2, title: 'Apply via IRCC', description: 'Apply for the Study Permit online via the IRCC portal.' },
              { step: 3, title: 'Submit Biometrics', description: 'Go to a local Visa Application Centre (VAC) for fingerprints/photo.' }
            ],
            tips: ['Apply for the Study Permit as soon as you get your LOA and PAL. Wait times for Canadian visas can exceed 12 weeks during peak summer months.', 'Provide a strong Statement of Purpose explaining why you are studying in Canada and your ties to your home country.'],
            embassyLink: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'
          },
          postArrival: {
            housingTips: 'First-year residence is guaranteed if you apply by the March deadline. Off-campus housing in downtown Toronto is extremely expensive ($2000+ CAD/month).',
            insurance: 'UHIP (University Health Insurance Plan) is mandatory and automatically billed ($756 CAD/year).',
            residencePermit: 'Apply for your Social Insurance Number (SIN) at Service Canada immediately to work part-time.'
          }
        }
      },
      {
        id: 'uot-cs-2', name: 'MScAC (Master of Science in Applied Computing)', category: 'Computer Science', tuition: 65000, duration: '16 Months', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'SGS Portal',
            portalUrl: 'https://admissions.sgs.utoronto.ca/',
            applicationFee: '$125 CAD',
            deadlines: [
              { intake: 'Fall Admission', date: 'Early December' }
            ],
            steps: [
              { step: 1, title: 'SGS Application', description: 'Apply via the School of Graduate Studies portal.' },
              { step: 2, title: 'Faculty Review', description: 'Extremely competitive program requiring a very strong CS background.', crucialTip: 'Emphasize your practical, applied programming skills and industry experience in your Statement of Purpose. This is an applied degree, not a research thesis degree.' },
              { step: 3, title: 'Interview', description: 'Shortlisted candidates are interviewed by faculty.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts', notes: 'Minimum B+ in final year', isMandatory: true },
            { name: '3 Reference Letters', notes: '2 academic, 1 professional recommended', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Focus on applied computing goals', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 7.0+ (no band below 6.5)', isMandatory: true },
            { name: 'CV', notes: 'Highlight technical stack and internships', isMandatory: true }
          ],
          scholarships: [
            { name: 'MScAC Entrance Award', amount: 'Variable ($5k - $15k CAD)', deadline: 'Automatic', chance: 'Competitive', description: 'Merit-based entrance scholarships.' },
            { name: 'Applied Research Internship', amount: '$30,000+ CAD Salary', deadline: 'During Program', chance: 'Guaranteed', description: 'The last 8 months consist of a paid applied research internship in industry.' }
          ],
          visaProcess: {
            cost: '$150 CAD (Study) + $155 CAD (Work)',
            processingTime: '8 - 14 weeks',
            financialProofRequired: '$20,635 CAD (Living) + Tuition',
            steps: [
              { step: 1, title: 'Study & Co-op Work Permit', description: 'Apply for both simultaneously.' },
              { step: 2, title: 'Submit Biometrics', description: 'At local VAC.' },
              { step: 3, title: 'Medical Exam', description: 'Upfront medical exam is recommended.' }
            ],
            tips: ['Crucial: Because this program includes a mandatory 8-month applied research internship, you MUST apply for a Co-op Work Permit along with your Study Permit.'],
            embassyLink: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'
          },
          postArrival: {
            housingTips: 'Graduate housing (like Grad House) has long waitlists. Look into off-campus neighborhoods along the subway line (TTC).',
            insurance: 'UHIP is mandatory.',
            residencePermit: 'Get your SIN early as you will need it for the 8-month paid internship.'
          }
        }
      },

      // --- BUSINESS ---
      {
        id: 'uot-bus-1', name: 'B.Com. Rotman Commerce', category: 'Business', tuition: 67000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'OUAC & Rotman Portal',
            portalUrl: 'https://www.ouac.on.ca/',
            applicationFee: '$156 CAD + $120 CAD',
            deadlines: [
              { intake: 'Fall Admission', date: 'Early November / Dec 15 (Rotman Supp)' }
            ],
            steps: [
              { step: 1, title: 'OUAC Application', description: 'Submit the OUAC 105 application.' },
              { step: 2, title: 'Rotman Supplemental Application', description: 'Mandatory video interview and timed written essay.', crucialTip: 'The video interview involves a randomly generated question and you only have 2 minutes to record your answer. Practice speaking clearly under pressure.' },
              { step: 3, title: 'Guaranteed Admission (First Year)', description: 'Must meet minimum grades in first-year Econ/Math to continue in Rotman.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: 'Must include strong Calculus marks', isMandatory: true },
            { name: 'Supplemental Application', notes: 'Video & written components', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Rotman Commerce Entrance Awards', amount: 'Up to $10,000 CAD', deadline: 'Automatic', chance: 'Competitive', description: 'Various merit-based awards.' },
            { name: 'Pearson Scholarship', amount: 'Full Ride', deadline: 'November', chance: 'Extremely Competitive', description: 'Requires high school nomination.' }
          ],
          visaProcess: {
            cost: '$150 CAD + $85 CAD',
            processingTime: '8 - 14 weeks',
            financialProofRequired: '$20,635 CAD + First Year Tuition (~$87k CAD total)',
            steps: [
              { step: 1, title: 'Get LOA & PAL', description: 'Required for all undergrads.' },
              { step: 2, title: 'Apply via IRCC', description: 'Online visa portal.' },
              { step: 3, title: 'Provide Proof of Funds', description: 'GIC or Bank Statements.' }
            ],
            tips: ['Canada requires proof of $20,635 CAD for living expenses plus your very high first year of tuition ($67k). Ensure your bank statements clearly show at least $85,000-$90,000 CAD equivalent.'],
            embassyLink: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'
          },
          postArrival: {
            housingTips: 'Apply for residence early. Rotman students often stay at Woodsworth College.',
            insurance: 'UHIP is mandatory.',
            residencePermit: 'Get your SIN to secure business internships.'
          }
        }
      },

      // --- LIFE SCIENCES ---
      {
        id: 'uot-sci-1', name: 'B.Sc. Life Sciences', category: 'Life Sciences', tuition: 60500, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'OUAC',
            portalUrl: 'https://www.ouac.on.ca/',
            applicationFee: '$156 CAD',
            deadlines: [
              { intake: 'Fall Admission', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'OUAC Application', description: 'Apply to the Life Sciences admission category.' },
              { step: 2, title: 'Document Submission', description: 'Upload high school grades via JOIN UofT.' },
              { step: 3, title: 'Post-Admission (POSt)', description: 'Choose your specific major (e.g., Neuroscience, Biology) after first year.' }
            ]
          },
          requiredDocuments: [
            { name: 'High School Transcripts', notes: 'Requires strong Math, Bio, Chem', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Lester B. Pearson Scholarship', amount: 'Full Ride', deadline: 'November', chance: 'Extremely Competitive', description: 'Requires school nomination.' },
            { name: 'UofT Entrance Awards', amount: 'Up to $10,000 CAD', deadline: 'Automatic', chance: 'Medium', description: 'Based on high school average.' }
          ],
          visaProcess: {
            cost: '$150 CAD',
            processingTime: '8 - 14 weeks',
            financialProofRequired: '$20,635 CAD + Tuition',
            steps: [
              { step: 1, title: 'IRCC Application', description: 'Submit with LOA and PAL.' },
              { step: 2, title: 'Biometrics', description: 'Give fingerprints.' },
              { step: 3, title: 'Upfront Medical Exam', description: 'Mandatory for many countries.' }
            ],
            tips: ['Do an "Upfront Medical Exam" with an IRCC-approved panel physician BEFORE submitting your visa application to speed up your processing time.'],
            embassyLink: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada.html'
          },
          postArrival: {
            housingTips: 'University College or New College are popular for Life Sciences.',
            insurance: 'UHIP is mandatory.',
            residencePermit: 'Apply for a SIN.'
          }
        }
      }
    ]
  },
  {
    id: '9', name: 'Sorbonne University', country: 'France', city: 'Paris',
    ranking: 9, acceptanceRate: 35, tuition: 3770,
    courses: ['Computer Science', 'Physics', 'Biology'],
    image: '/images/universities/sorbonne-university.webp',
    photoCredit: {
      author: 'Moonik',
      source: 'https://commons.wikimedia.org/wiki/File:Chapelle_Sainte-Ursule_de_la_Sorbonne,_Paris_001.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'A world-class research university in the heart of Paris, renowned for its Faculty of Science and Engineering. Note: Almost all English-taught programs are at the Master\'s level.',
    hasScholarship: true, rating: 4.6,
    programs: [
      // --- COMPUTER SCIENCE ---
      {
        id: 'sor-cs-1', name: 'M.Sc. Computer Science (DIGIT Program)', category: 'Computer Science', tuition: 3770, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Etudes en France & Sorbonne Portal',
            portalUrl: 'https://pastel.diplomatie.gouv.fr/etudesenfrance/',
            applicationFee: '€75 (Campus France Fee)',
            deadlines: [
              { intake: 'Fall Admission', date: 'December (for Campus France)' }
            ],
            steps: [
              { step: 1, title: 'Campus France Registration', description: 'Mandatory registration on the Etudes en France portal before submitting to the university.' },
              { step: 2, title: 'Sorbonne Portal', description: 'Submit parallel application to the Sorbonne Science Faculty portal.', crucialTip: 'Both Etudes en France AND the Sorbonne specific portals must be completed. Missing one will result in automatic rejection.' },
              { step: 3, title: 'Campus France Interview', description: 'Attend the mandatory academic interview at your local Campus France office.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcripts (CS)', notes: 'Must be translated into French or English', isMandatory: true },
            { name: 'CV', notes: 'Europass format recommended', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Tailor to DIGIT program specifically', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Eiffel Excellence Scholarship', amount: '€1,181/month', deadline: 'November', chance: 'Very Competitive', description: 'Prestigious national scholarship. You cannot apply yourself; Sorbonne must nominate you.' }
          ],
          visaProcess: {
            cost: '€50 (discounted for Campus France)',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '€615/month (€7,380/year)',
            steps: [
              { step: 1, title: 'Get "Accord Prélable"', description: 'From Campus France.' },
              { step: 2, title: 'Apply via France-Visas', description: 'Fill the online form.' },
              { step: 3, title: 'VFS Appointment', description: 'Submit biometrics and housing proof.' }
            ],
            tips: ['Having a solid proof of accommodation in Paris (like CROUS or a private lease) is the #1 reason for French visa approval/rejection. Do not use fake hotel bookings.'],
            embassyLink: 'https://france-visas.gouv.fr/'
          },
          postArrival: {
            housingTips: 'Apply for CROUS housing immediately via Campus France. Private housing in Paris is extremely competitive; you will need a "Garant" (guarantor) like Visale.',
            insurance: 'CVEC (€100/year) + free French social security (Ameli).',
            residencePermit: 'Validate your VLS-TS visa online via the ANEF portal within 3 months.'
          }
        }
      },
      {
        id: 'sor-cs-2', name: 'M.Sc. Cloud and Network Infrastructure (EIT Digital)', category: 'Computer Science', tuition: 3770, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'EIT Digital Master School',
            portalUrl: 'https://masterschool.eitdigital.eu/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Period 1', date: 'February' },
              { intake: 'Period 2', date: 'April' }
            ],
            steps: [
              { step: 1, title: 'Apply via EIT Digital', description: 'This is a joint master program. You apply through the EIT portal, not Sorbonne directly.' },
              { step: 2, title: 'Select Routing', description: 'Choose Sorbonne as your first or second year destination.', crucialTip: 'Ensure your Bachelor\'s degree meets the strict prerequisites for the specific major (e.g., adequate credits in networking and OS).' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts & Diploma', notes: 'Official copies', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Highlight innovation/entrepreneurship', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'EIT Digital Grant', amount: 'Partial/Full Tuition', deadline: 'Automatic', chance: 'High', description: 'Tuition waivers plus travel grants for top ranked candidates.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '€615/month',
            steps: [
              { step: 1, title: 'Etudes en France', description: 'Mandatory.' },
              { step: 2, title: 'France-Visas', description: 'Online application.' },
              { step: 3, title: 'VFS Appointment', description: 'Submit documents.' }
            ],
            tips: ['Since this is a joint European degree, emphasize the mobility and entrepreneurship aspects in your Campus France visa interview.'],
            embassyLink: 'https://france-visas.gouv.fr/'
          },
          postArrival: {
            housingTips: 'EIT Digital sometimes assists with housing. Leverage their student network.',
            insurance: 'CVEC and Ameli.',
            residencePermit: 'Validate VLS-TS.'
          }
        }
      },

      // --- PHYSICS / SCIENCE ---
      {
        id: 'sor-sci-1', name: 'M.Sc. Paris Physics Master', category: 'Science', tuition: 3770, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Physics Master Portal',
            portalUrl: 'https://www.sorbonne-universite.fr/en/education/physics-master',
            applicationFee: '€75 (Campus France)',
            deadlines: [
              { intake: 'Fall Admission', date: 'January / March' }
            ],
            steps: [
              { step: 1, title: 'Apply via University Portal', description: 'Submit directly to the Physics department.' },
              { step: 2, title: 'Campus France', description: 'Complete the Etudes en France procedure.', crucialTip: 'This is a highly prestigious, research-intensive program. Your recommendation letters carry significant weight.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts in Physics/Math', notes: 'Top 10% of class expected', isMandatory: true },
            { name: '2 Recommendation Letters', notes: 'From academic professors', isMandatory: true },
            { name: 'CV & Motivation Letter', notes: 'Focus on research goals', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'Eiffel Excellence Scholarship', amount: '€1,181/month', deadline: 'November', chance: 'Very Competitive', description: 'Requires nomination by the university.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '€615/month',
            steps: [
              { step: 1, title: 'Campus France Interview', description: 'Academic check.' },
              { step: 2, title: 'France-Visas', description: 'Form submission.' },
              { step: 3, title: 'Visa Appointment', description: 'VFS Global.' }
            ],
            tips: ['Start searching for housing in Paris months in advance. The consulate checks housing proofs rigorously.'],
            embassyLink: 'https://france-visas.gouv.fr/'
          },
          postArrival: {
            housingTips: 'The Jussieu campus is central. Look for housing in the 13th or 14th arrondissement for better deals.',
            insurance: 'CVEC & Ameli.',
            residencePermit: 'Validate VLS-TS.'
          }
        }
      },
      {
        id: 'sor-sci-2', name: 'M.Sc. Computational Mechanics', category: 'Engineering', tuition: 3770, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Sorbonne eCandidat',
            portalUrl: 'https://ecandidat.sorbonne-universite.fr/',
            applicationFee: '€75 (Campus France)',
            deadlines: [
              { intake: 'Fall Admission', date: 'March' }
            ],
            steps: [
              { step: 1, title: 'Check Equivalency', description: 'Ensure your degree matches the European credits (ECTS) in Mechanics.' },
              { step: 2, title: 'Sorbonne Application', description: 'Apply via the eCandidat portal.', crucialTip: 'The eCandidat portal is primarily in French. Use a translator if necessary, but all documents must be submitted correctly.' }
            ]
          },
          requiredDocuments: [
            { name: 'Detailed Syllabus', notes: 'Prove mechanics background', isMandatory: true },
            { name: 'Transcripts', notes: 'Official copies', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Why Sorbonne?', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5+', isMandatory: true }
          ],
          scholarships: [
            { name: 'CROUS Grant', amount: 'Varies', deadline: 'May', chance: 'Medium', description: 'Social criteria grant for housing and meals (depends on bilateral agreements).' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '€615/month',
            steps: [
              { step: 1, title: 'Etudes en France', description: 'Registration.' },
              { step: 2, title: 'France-Visas', description: 'Visa form.' },
              { step: 3, title: 'Consulate Interview', description: 'Motivation check.' }
            ],
            tips: ['Show financial proof of at least €615 per month for living expenses in France. If a parent is sponsoring, provide their last 3 months of bank statements.'],
            embassyLink: 'https://france-visas.gouv.fr/'
          },
          postArrival: {
            housingTips: 'Apply for the Visale guarantee. It acts as a free state guarantor which almost all private landlords in Paris require.',
            insurance: 'CVEC & Ameli.',
            residencePermit: 'Validate VLS-TS.'
          }
        }
      }
    ]
  },
  {
    id: '10', name: 'École Polytechnique', country: 'France', city: 'Palaiseau',
    ranking: 10, acceptanceRate: 15, tuition: 15000,
    courses: ['Engineering', 'Mathematics', 'Physics'],
    image: '/images/universities/ecole-polytechnique.webp',
    photoCredit: {
      author: 'David Monniaux',
      source: 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'France\'s leading institution for science and engineering with highly selective admissions.',
    hasScholarship: true, rating: 4.9,
    programs: [
      {
        id: 'p11', name: 'B.Sc. Mathematics & Computer Science', category: 'Science', tuition: 15000, duration: '3 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'École Polytechnique Portal',
            portalUrl: 'https://programmes.polytechnique.edu/en',
            applicationFee: '€95',
            deadlines: [
              { intake: 'Fall Admission', date: 'January' }
            ],
            steps: [
              { step: 1, title: 'Online Application', description: 'Submit your application directly on the portal.' },
              { step: 2, title: 'Written Exams/Interviews', description: 'Highly selective entrance exams (Maths, Physics).' },
              { step: 3, title: 'Final Admission', description: 'Receive your offer and start the Campus France process.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'Top grades in Math/Physics required', isMandatory: true },
            { name: 'Two Reference Letters', notes: 'Academic references', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Focus on scientific curiosity', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true }
          ],
          scholarships: [
            { name: 'Excellence Scholarship', amount: 'Up to €4,000', chance: 'Competitive', description: 'Up to €4,000 per year based on academic merit.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '2 - 4 weeks',
            financialProofRequired: '€615/month',
            steps: [
              { step: 1, title: 'Campus France', description: 'Registration' },
              { step: 2, title: 'France-Visas', description: 'Online Application' },
              { step: 3, title: 'VFS appointment', description: 'Submit biometrics' }
            ],
            tips: ['Highlighting your admission to a Grande École significantly boosts visa approval chances.']
          }
        }
      }
    ]
  },
  {
    id: '13', name: 'Technical University of Berlin (TU Berlin)', country: 'Germany', city: 'Berlin',
    ranking: 3, acceptanceRate: 18, tuition: 0,
    courses: ['Computer Science', 'Architecture', 'Urban Mobility', 'Innovation Management'],
    image: '/images/universities/technical-university-of-berlin-tu-berlin.webp',
    photoCredit: {
      author: 'Fridolin freudenfett (Peter Kuley)',
      source: 'https://commons.wikimedia.org/wiki/File:Charlottenburg_TU_Hauptgeb%C3%A4ude_Westfassade.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'Located in the heart of Europe\'s startup capital. Excellent for CS and Innovation. No tuition fees, only a small semester contribution.',
    hasScholarship: true, rating: 4.6,
    programs: [
      {
        id: 'tub-cs-1', name: 'M.Sc. Computer Science', category: 'Computer Science', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Uni-Assist',
            portalUrl: 'https://www.uni-assist.de/',
            applicationFee: '€75',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 1 - May 15' },
              { intake: 'Summer Semester', date: 'October 1 - November 15' }
            ],
            steps: [
              { step: 1, title: 'Apply via Uni-Assist', description: 'TU Berlin handles almost all international applications completely through uni-assist.', crucialTip: 'Pay the uni-assist fee early. They will not even look at your documents until the fee is paid.' },
              { step: 2, title: 'Credit Requirements', description: 'You must have exactly 18 ECTS in Theoretical Computer Science. This is where 90% of Indian/Asian applicants get rejected.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must clearly show Theoretical CS subjects', isMandatory: true },
            { name: 'Module Handbook', notes: 'Official syllabus from your university', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5 or equivalent', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'June', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Berlin Ausländerbehörde (Immigration Office) is notoriously slow. You must be patient.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Berlin housing is a nightmare. Avoid WG-Gesucht scams (never pay before viewing). Temporary housing like Wunderflats is expensive but safe for the first few months.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Getting an appointment (Termin) at the Berlin LEA takes months. Book it the day you arrive.'
          }
        }
      }
    ]
  },
  {
    id: '14', name: 'University of Stuttgart', country: 'Germany', city: 'Stuttgart',
    ranking: 5, acceptanceRate: 25, tuition: 3000,
    courses: ['Automotive Engineering', 'Aerospace Engineering', 'Computer Science', 'Data Science'],
    image: '/images/universities/university-of-stuttgart.webp',
    photoCredit: {
      author: 'Zinnmann',
      source: 'https://commons.wikimedia.org/wiki/File:Stuttgart_-_Keplerstra%C3%9Fe_7.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'Located in the heart of Germany\'s automotive industry. Extremely close ties to Mercedes-Benz, Porsche, and Bosch. Note: Charges €1,500/semester for non-EU students.',
    hasScholarship: false, rating: 4.5,
    programs: [
      {
        id: 'stg-auto-1', name: 'M.Sc. COMMAS (Computational Mechanics of Materials and Structures)', category: 'Engineering', tuition: 3000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'C@MPUS',
            portalUrl: 'https://campus.uni-stuttgart.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'November 15 - February 15' }
            ],
            steps: [
              { step: 1, title: 'Check Baden-Württemberg Fees', description: 'Unlike most of Germany, the state of Baden-Württemberg charges non-EU international students €1,500 per semester in tuition fees.', crucialTip: 'You cannot waive this fee unless you are an EU citizen or hold a specific refugee status. Do not apply if you cannot afford €3,000/year.' },
              { step: 2, title: 'Submit Application on C@MPUS', description: 'Upload transcripts, CV, and English proof directly to the Stuttgart C@MPUS portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show grades and ECTS', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5 or equivalent', isMandatory: true },
            { name: 'Letter of Motivation', notes: 'Max 1.5 pages', isMandatory: true }
          ],
          scholarships: [
            { name: 'No Major Scholarships', amount: '€0', deadline: '-', chance: 'N/A', description: 'Very few scholarships cover the €1,500 tuition fee. Assume you will pay out of pocket.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Ensure you factor in the €1,500 tuition fee ON TOP of the €11,904 blocked account when showing funds to the embassy.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Stuttgart is highly industrialized and expensive. Finding housing near the Vaihingen campus is difficult. Start looking 3 months in advance.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Ausländerbehörde Stuttgart.'
          }
        }
      }
    ]
  },
  {
    id: '15', name: 'Frankfurt School of Finance & Management', country: 'Germany', city: 'Frankfurt am Main',
    ranking: 1, acceptanceRate: 35, tuition: 38500,
    courses: ['Finance', 'Management', 'Data Analytics', 'MBA'],
    image: '/images/universities/frankfurt-school-of-finance-management.webp',
    photoCredit: {
      author: 'K.Xhab',
      source: 'https://commons.wikimedia.org/wiki/File:Frankfurt_School_of_Finance_%26_Management_Main_Campus_in_Frankfurt_am_Main.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
    description: 'Germany\'s premier private business school. High tuition fees but boasts unparalleled placement rates into Investment Banking and MBB Consulting in Frankfurt.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'fs-fin-1', name: 'Master of Finance', category: 'Business', tuition: 38500, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'FS Application Portal',
            portalUrl: 'https://apply.frankfurt-school.de/',
            applicationFee: '€100',
            deadlines: [
              { intake: 'Early Bird', date: 'November 30' },
              { intake: 'Final Deadline', date: 'June 30' }
            ],
            steps: [
              { step: 1, title: 'Submit Online Application', description: 'Upload all documents to the Frankfurt School portal.' },
              { step: 2, title: 'Admissions Interview', description: 'If shortlisted, you will be invited for a 45-minute technical and behavioral interview with a faculty member.', crucialTip: 'Treat this like a job interview. They will ask you technical finance questions (e.g., CAPM, DCF modeling) depending on your background.' },
              { step: 3, title: 'Assessment Center (Optional)', description: 'Sometimes required for borderline candidates.' }
            ]
          },
          requiredDocuments: [
            { name: 'GMAT / GRE', notes: 'GMAT > 600 highly recommended', isMandatory: true },
            { name: 'Bachelor Transcript', notes: 'Strong quantitative grades required', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL 90 or IELTS 7.0', isMandatory: true },
            { name: 'CV & Cover Letter', notes: 'Focus on internships and career goals', isMandatory: true }
          ],
          scholarships: [
            { name: 'FS Master Scholarship', amount: 'Up to 50% Tuition Waiver', deadline: 'Apply early', chance: 'Medium', description: 'Merit-based scholarships awarded during the admission process. Apply before February for the best chances.' },
            { name: 'Brain Capital Financing', amount: 'Income Share Agreement', deadline: 'Varies', chance: 'High', description: 'Study now for free, and pay a percentage of your salary for 10 years after graduation only if you earn above a certain threshold.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 6 weeks',
            financialProofRequired: '€11,904 in Blocked Account + Tuition',
            steps: [
              { step: 1, title: 'Show Total Funds', description: 'Since this is a private university, the embassy will demand proof of BOTH your living expenses (€11,904) AND your ability to pay the €38,500 tuition.' }
            ],
            tips: ['If using Brain Capital (Income Share Agreement), get an official letter from them to show the embassy that your tuition is covered.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Frankfurt is the financial capital. Rents are very high. Look at the FS dormitories early, or search in neighborhoods like Bornheim or Bockenheim.',
            insurance: 'Activate health insurance.',
            residencePermit: 'Apply at the Frankfurt Ausländerbehörde.'
          }
        }
      }
    ]
  },
  {
    id: '16', name: 'Ludwig Maximilian University of Munich (LMU)', country: 'Germany', city: 'Munich',
    ranking: 1, acceptanceRate: 14, tuition: 0,
    courses: ['Biology', 'Physics', 'Psychology', 'Data Science', 'Humanities'],
    image: '/images/universities/ludwig-maximilian-university-of-munich-lmu.webp',
    photoCredit: {
      author: 'Diego Delso',
      source: 'https://commons.wikimedia.org/wiki/File:Facultad_de_Derecho_de_la_Universidad_Ludwig-Maximilian,_M%C3%BAnich,_Alemania,_2012-04-30,_DD_02.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'Germany\'s premier university for natural sciences, humanities, and medicine. Consistently ranked alongside TUM as the best in the country. No tuition fees.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'lmu-data-1', name: 'M.Sc. Data Science', category: 'Data Science', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'LMU MoveIN',
            portalUrl: 'https://www.lmu.de/en/study/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 1 - June 1' }
            ],
            steps: [
              { step: 1, title: 'Submit LMU Application', description: 'Apply directly via the LMU portal, not via uni-assist.' },
              { step: 2, title: 'Interview Phase', description: 'LMU highly values the admissions interview for competitive programs like Data Science.', crucialTip: 'The interview will test your mathematical foundations (Statistics, Linear Algebra). It is highly technical.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show heavy quantitative coursework', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5', isMandatory: true },
            { name: 'Essay/Motivation Letter', notes: 'Must demonstrate research interest', isMandatory: true }
          ],
          scholarships: [
            { name: 'SIST LMU Study Scholarship', amount: '€300 - €650/month', deadline: 'Varies', chance: 'Competitive', description: 'For international students with excellent academic records.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904 in a Sperrkonto.' }
            ],
            tips: ['LMU admission letters can be delayed. Do not wait for the letter to open your blocked account.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Like TUM, LMU students suffer from Munich\'s brutal housing market. Expect to pay €700-€900/month. Apply to Studentenwerk Munich dorms immediately.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Register your address (Anmeldung) at the KVR.'
          }
        }
      }
    ]
  },
  {
    id: '17', name: 'Karlsruhe Institute of Technology (KIT)', country: 'Germany', city: 'Karlsruhe',
    ranking: 4, acceptanceRate: 20, tuition: 3000,
    courses: ['Informatics', 'Mechanical Engineering', 'Energy Technologies', 'Optics'],
    image: '/images/universities/karlsruhe-institute-of-technology-kit.webp',
    photoCredit: {
      author: 'AlterVista at German Wikipedia',
      source: 'https://commons.wikimedia.org/wiki/File:Karlsruhe_Uni_Hauptgebaeude.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'A prestigious TU9 university known as the "MIT of Germany". Famous for its deep research focus and rigorous engineering curriculum.',
    hasScholarship: false, rating: 4.6,
    programs: [
      {
        id: 'kit-cs-1', name: 'M.Sc. Informatics', category: 'Computer Science', tuition: 3000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'KIT Campus Management',
            portalUrl: 'https://campus.studium.kit.edu/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 15 - June 15' },
              { intake: 'Summer Semester', date: 'October 15 - December 15' }
            ],
            steps: [
              { step: 1, title: 'Check Baden-Württemberg Fees', description: 'KIT is in Baden-Württemberg, meaning non-EU students must pay €1,500 per semester.' },
              { step: 2, title: 'Syllabus Matching', description: 'KIT is notorious for rejecting students whose bachelor syllabus does not perfectly align with theirs.', crucialTip: 'If you lack ECTS in Theoretical Computer Science or advanced Mathematics, you may be admitted "with conditions" (Auflagen), requiring you to pass Bachelor-level exams at KIT within your first year.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Detailed module handbook is critical', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5 or TOEFL 90', isMandatory: true },
            { name: 'VPD via uni-assist', notes: 'Required for non-EU degrees', isMandatory: true }
          ],
          scholarships: [
            { name: 'No Major Scholarships', amount: '€0', deadline: '-', chance: 'N/A', description: 'Scholarships to cover the €1,500 tuition fee are extremely rare.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Ensure you factor in the €1,500 tuition fee ON TOP of the €11,904 blocked account when showing funds to the embassy.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Karlsruhe is a mid-sized student city. Housing is tight but cheaper than Munich or Berlin (approx €400-€500/month).',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Karlsruhe Ausländerbehörde.'
          }
        }
      }
    ]
  },
  {
    id: '18', name: 'Heidelberg University', country: 'Germany', city: 'Heidelberg',
    ranking: 3, acceptanceRate: 16, tuition: 3000,
    courses: ['Medicine', 'Life Sciences', 'Physics', 'Data Science'],
    image: '/images/universities/heidelberg-university.webp',
    photoCredit: {
      author: 'Pumuckel42 at German Wikipedia',
      source: 'https://commons.wikimedia.org/wiki/File:Alte_Universitaet.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'Germany\'s oldest university, founded in 1386. A global powerhouse for Medicine and Life Sciences. Note: Charges €1,500/semester for non-EU students.',
    hasScholarship: false, rating: 4.8,
    programs: [
      {
        id: 'hd-life-1', name: 'M.Sc. Molecular Biosciences', category: 'Life Sciences', tuition: 3000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Heidelberg Application Portal',
            portalUrl: 'https://www.uni-heidelberg.de/en',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'February 1 - March 15' }
            ],
            steps: [
              { step: 1, title: 'Check Baden-Württemberg Fees', description: 'Heidelberg is in Baden-Württemberg, meaning non-EU students must pay €1,500 per semester.' },
              { step: 2, title: 'Subject-Specific Tests', description: 'Many Master\'s programs at Heidelberg, especially in Life Sciences, require you to pass a specific written entrance exam or interview.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must be highly relevant to Life Sciences', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5 or TOEFL 90', isMandatory: true },
            { name: 'Letter of Motivation', notes: 'Crucial for passing the initial screening', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'Varies', chance: 'Competitive', description: 'Merit-based scholarship.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Factor in the €1,500 tuition fee on top of the blocked account when showing funds.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Heidelberg is a classic, small university town. Housing is incredibly competitive and expensive. Apply for Studierendenwerk dorms months in advance.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Ausländerbehörde Heidelberg.'
          }
        }
      }
    ]
  },
  {
    id: '19', name: 'Technical University of Darmstadt (TU Darmstadt)', country: 'Germany', city: 'Darmstadt',
    ranking: 6, acceptanceRate: 22, tuition: 0,
    courses: ['Computer Science', 'Cybersecurity', 'Mechanical Engineering', 'AI'],
    image: '/images/universities/technical-university-of-darmstadt-tu-darmstadt.webp',
    photoCredit: {
      author: 'Grffine',
      source: 'https://commons.wikimedia.org/wiki/File:Karo5_Eingangsgebaeude_Verwaltungsgebaeude_TU_Darmstadt.jpg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    },
    description: 'A top TU9 university known for its world-class Cybersecurity, AI, and Engineering programs. Located very close to Frankfurt, offering excellent industry connections.',
    hasScholarship: false, rating: 4.5,
    programs: [
      {
        id: 'tud-cs-1', name: 'M.Sc. Computer Science', category: 'Computer Science', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TUCaN',
            portalUrl: 'https://www.tu-darmstadt.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 15 - July 15' },
              { intake: 'Summer Semester', date: 'October 15 - January 15' }
            ],
            steps: [
              { step: 1, title: 'Entrance Examination', description: 'TU Darmstadt is famous for giving international applicants an online entrance exam if their bachelor syllabus doesn\'t perfectly match the TUD standard.', crucialTip: 'The entrance exam focuses heavily on Theoretical Computer Science and Math. Prepare well, as failing it means rejection.' },
              { step: 2, title: 'Submit Application', description: 'Apply directly via the TUCaN portal. They process applications quite efficiently.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Detailed module descriptions required', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'Varies', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Admission letters are usually issued quickly if you pass the entrance exam. Book VFS early.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Darmstadt is slightly cheaper than Frankfurt but still competitive. Check out HEAG Wohnbau and Studierendenwerk Darmstadt.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Darmstadt Ausländerbehörde.'
          }
        }
      }
    ]
  },
  {
    id: '20', name: 'University of Freiburg', country: 'Germany', city: 'Freiburg',
    ranking: 5, acceptanceRate: 18, tuition: 3000,
    courses: ['Environmental Sciences', 'Medicine', 'Computer Science', 'Humanities'],
    image: '/images/universities/university-of-freiburg.webp',
    photoCredit: {
      author: 'Dietmar Rabich',
      source: 'https://commons.wikimedia.org/wiki/File:Freiburg_im_Breisgau,_Universit%C3%A4t,_Kollegiengeb%C3%A4ude_I_--_2025_--_8065.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'One of Germany\'s most traditional and prestigious universities, located in the edge of the Black Forest. Highly regarded for Environmental Sciences. Note: Charges €1,500/semester for non-EU students.',
    hasScholarship: false, rating: 4.6,
    programs: [
      {
        id: 'frb-env-1', name: 'M.Sc. Environmental Sciences', category: 'Science', tuition: 3000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Campus Management (HISinOne)',
            portalUrl: 'https://campus.uni-freiburg.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 1 - May 15' }
            ],
            steps: [
              { step: 1, title: 'Check Baden-Württemberg Fees', description: 'Like Stuttgart and Heidelberg, Freiburg charges non-EU students €1,500 per semester in tuition.' },
              { step: 2, title: 'Submit Documents', description: 'Apply directly via the university\'s HISinOne portal. Ensure all module descriptions are translated into English or German.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show relevant environmental/biology credits', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5 or equivalent', isMandatory: true },
            { name: 'Letter of Motivation', notes: 'Detail your research interests in the Black Forest ecosystem', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'Varies', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Ensure you factor in the €1,500 tuition fee ON TOP of the €11,904 blocked account when showing funds.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Freiburg is known as the "Green City" but housing is extremely scarce. Apply for the Studierendenwerk Freiburg (SWFR) dorms immediately.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Freiburg Ausländerbehörde.'
          }
        }
      }
    ]
  },
  {
    id: '21', name: 'University of Bonn', country: 'Germany', city: 'Bonn',
    ranking: 4, acceptanceRate: 20, tuition: 0,
    courses: ['Mathematics', 'Economics', 'Physics', 'Agriculture'],
    image: '/images/universities/university-of-bonn.webp',
    photoCredit: {
      author: 'Daniel Tibi (Dti)',
      source: 'https://commons.wikimedia.org/wiki/File:University-bonn_2005-11-18.jpg',
      license: 'Public domain',
    },
    description: 'Located in the former West German capital. One of the world\'s leading universities for Mathematics and Economics (home to multiple Nobel and Fields Medal winners). No tuition fees.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'bonn-econ-1', name: 'M.Sc. Economics', category: 'Business', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Bonn Application Portal',
            portalUrl: 'https://www.uni-bonn.de/en',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'March 1 - April 30' },
              { intake: 'Summer Semester', date: 'September 1 - October 31' }
            ],
            steps: [
              { step: 1, title: 'Strict Quantitative Requirement', description: 'Bonn\'s Economics department is highly quantitative.', crucialTip: 'If your Bachelor\'s in Economics did not have heavy Mathematics, Econometrics, and Statistics courses, you will be rejected. This is not a "business" degree; it is highly mathematical.' },
              { step: 2, title: 'Submit Application', description: 'Apply directly through their portal. GRE is highly recommended for non-EU applicants.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show heavy math and econometrics', isMandatory: true },
            { name: 'GRE', notes: 'Highly recommended (Quant > 160)', isMandatory: false },
            { name: 'English Certificate', notes: 'IELTS 6.5 or TOEFL 87', isMandatory: true }
          ],
          scholarships: [
            { name: 'Bonn Graduate School of Economics (BGSE)', amount: 'Varies', deadline: 'Varies', chance: 'Highly Competitive', description: 'For exceptional students moving towards a PhD.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Bonn is relatively quick with admission decisions, allowing ample time for the visa.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Bonn is slightly cheaper than Cologne, but housing is still tight. Look in neighborhoods like Poppelsdorf or Beuel.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Ausländeramt in Bonn.'
          }
        }
      }
    ]
  },
  {
    id: '22', name: 'University of Mannheim', country: 'Germany', city: 'Mannheim',
    ranking: 8, acceptanceRate: 15, tuition: 3000,
    courses: ['Business Administration', 'Economics', 'Data Science', 'Psychology'],
    image: '/images/universities/university-of-mannheim.webp',
    photoCredit: {
      author: 'Stefanie Eichler',
      source: 'https://commons.wikimedia.org/wiki/File:Universitaet_Mannheim_Schloss_Ehrenhof.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'Often called the "Harvard of Germany" for Business and Economics. Housed in a stunning Baroque palace. Note: Charges €1,500/semester for non-EU students.',
    hasScholarship: false, rating: 4.8,
    programs: [
      {
        id: 'mann-mmm-1', name: 'Mannheim Master in Management (MMM)', category: 'Business', tuition: 3000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Campus Portal Mannheim',
            portalUrl: 'https://www.uni-mannheim.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'March 15 - May 31' }
            ],
            steps: [
              { step: 1, title: 'Check Baden-Württemberg Fees', description: 'Mannheim is in Baden-Württemberg, meaning non-EU students must pay €1,500 per semester.' },
              { step: 2, title: 'GMAT is King', description: 'Admission to the MMM is highly dependent on your GMAT score. A score above 650 guarantees almost direct admission, while lower scores will put you in a tough ranking battle.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show at least 36 ECTS in Business Admin', isMandatory: true },
            { name: 'GMAT/GRE', notes: 'GMAT > 600 strongly recommended', isMandatory: false },
            { name: 'English Certificate', notes: 'TOEFL 100 or IELTS 7.0', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'Varies', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Factor in the €1,500 tuition fee on top of the blocked account when showing funds to the embassy.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Mannheim is an industrial city. Housing is tight but manageable. Look in the Quadratstadt (city center) or Lindenhof.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Ausländerbehörde Mannheim.'
          }
        }
      }
    ]
  },
  {
    id: '23', name: 'Technical University of Dresden (TU Dresden)', country: 'Germany', city: 'Dresden',
    ranking: 9, acceptanceRate: 25, tuition: 0,
    courses: ['Microelectronics', 'Materials Science', 'Civil Engineering', 'Computer Science'],
    image: '/images/universities/technical-university-of-dresden-tu-dresden.webp',
    photoCredit: {
      author: 'Hullbr3ach',
      source: 'https://commons.wikimedia.org/wiki/File:TU-Dresden-Georg-Schumann-Bau.jpg',
      license: 'CC BY-SA 2.5',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    },
    description: 'A major TU9 university located in eastern Germany ("Silicon Saxony"). Renowned for Microelectronics and Engineering. Very low cost of living compared to Munich/Berlin.',
    hasScholarship: true, rating: 4.4,
    programs: [
      {
        id: 'tud-micro-1', name: 'M.Sc. Nanoelectronic Systems', category: 'Engineering', tuition: 0, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'selma Portal',
            portalUrl: 'https://tu-dresden.de/',
            applicationFee: 'None',
            deadlines: [
              { intake: 'Winter Semester', date: 'April 1 - May 31' }
            ],
            steps: [
              { step: 1, title: 'Apply via selma', description: 'TU Dresden uses its own portal called selma for most international applications.' },
              { step: 2, title: 'Syllabus Match', description: 'They require a strong background in electrical engineering and physics.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show electrical/physics credits', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.5', isMandatory: true }
          ],
          scholarships: [
            { name: 'Deutschlandstipendium', amount: '€300/month', deadline: 'Varies', chance: 'Competitive', description: 'Merit-based.' }
          ],
          visaProcess: {
            cost: '€75',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€11,904 in a Blocked Account',
            steps: [
              { step: 1, title: 'Blocked Account', description: 'Deposit €11,904.' }
            ],
            tips: ['Visa processing for eastern Germany can sometimes be slightly faster than Berlin/Munich.'],
            embassyLink: 'https://india.diplo.de/in-en/service/-/2552164'
          },
          postArrival: {
            housingTips: 'Dresden has some of the cheapest housing among major German student cities. Expect to pay €300-€400/month for a room. Apply for Studentenwerk Dresden dorms early.',
            insurance: 'Activate public health insurance.',
            residencePermit: 'Apply at the Dresden Ausländerbehörde.'
          }
        }
      }
    ]
  },
  {
    id: '25', name: 'University of Turin (UniTo)', country: 'Italy', city: 'Turin',
    ranking: 6, acceptanceRate: 40, tuition: 2800,
    courses: ['Business Administration', 'Economics', 'Artificial Intelligence', 'Law'],
    image: '/images/universities/university-of-turin-unito.webp',
    photoCredit: {
      author: 'Derbrauni',
      source: 'https://commons.wikimedia.org/wiki/File:Palazzo_dell%27Universit%C3%A0_(Turin).jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
    description: 'A historic and prestigious university in the beautiful city of Turin. Outstanding for Business, Economics, and Sciences. Turin offers a much lower cost of living than Milan.',
    hasScholarship: true, rating: 4.6,
    programs: [
      {
        id: 'unito-bus-1', name: 'M.Sc. Business Administration', category: 'Business', tuition: 2800, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Apply@UniTo',
            portalUrl: 'https://apply.unito.it/',
            applicationFee: '€15',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'December - February' },
              { intake: 'Second Call (Non-EU)', date: 'March - April' }
            ],
            steps: [
              { step: 1, title: 'Pre-Evaluation on Apply@UniTo', description: 'Upload your documents for a preliminary assessment by the department.' },
              { step: 2, title: 'Take the Entrance Exam (if applicable)', description: 'Some business programs at UniTo require a proprietary online test to assess quantitative skills.' },
              { step: 3, title: 'Universitaly Registration', description: 'Mandatory for all non-EU students to obtain a visa.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must be highly relevant', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ or Medium of Instruction', isMandatory: true },
            { name: 'Motivation Letter', notes: 'Max 2 pages', isMandatory: true }
          ],
          scholarships: [
            { name: 'EDISU Piemonte Scholarship', amount: 'Up to €7,655 + Free Meals', deadline: 'Late August', chance: 'High (Income-based)', description: 'The regional scholarship for the Piedmont area. Requires ISEE Parificato.', link: 'https://www.edisu.piemonte.it/en' }
          ],
          visaProcess: {
            cost: '€50 + VFS Charges',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly Summary', description: 'Download the validated summary.' },
              { step: 2, title: 'DOV / CIMEA', description: 'Required for Visa.' },
              { step: 3, title: 'VFS Appointment', description: 'Book at your local Italian consulate.' }
            ],
            tips: ['Turin is in the Piedmont region. Ensure your consulate knows you are going to UniTo.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Turin is significantly cheaper than Milan. You can find a good room for €350-€450/month. Look near the Campus Luigi Einaudi (CLE) or San Salvario.',
            insurance: 'Purchase WAI Italy or Poste Italiane (€150/year).',
            residencePermit: 'Apply for the Permesso di Soggiorno within 8 days of arriving.'
          }
        }
      }
    ]
  },
  {
    id: '27', name: 'University of Florence (UniFI)', country: 'Italy', city: 'Florence',
    ranking: 8, acceptanceRate: 45, tuition: 2500,
    courses: ['Architecture', 'Fashion System Design', 'Economics', 'International Relations'],
    image: '/images/universities/university-of-florence-unifi.webp',
    photoCredit: {
      author: 'sailko',
      source: 'https://commons.wikimedia.org/wiki/File:Palazzo_dell%27universit%C3%A0_di_firenze,_piazza_san_marco.JPG',
      license: 'CC BY 2.5',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.5',
    },
    description: 'Located in the birthplace of the Renaissance. An incredible university for Architecture, Arts, and Humanities, heavily supported by the generous DSU Toscana scholarship.',
    hasScholarship: true, rating: 4.5,
    programs: [
      {
        id: 'unifi-arch-1', name: 'M.Sc. Architecture', category: 'Architecture', tuition: 2500, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UniFI DreamApply',
            portalUrl: 'https://unifi.dreamapply.com/',
            applicationFee: '€30',
            deadlines: [
              { intake: 'First Call (Non-EU)', date: 'November - January' },
              { intake: 'Second Call (Non-EU)', date: 'February - April' }
            ],
            steps: [
              { step: 1, title: 'Submit Portfolio', description: 'A highly creative and professional portfolio is the most critical part of the application for Architecture and Design programs.' },
              { step: 2, title: 'Skype Interview', description: 'Shortlisted candidates will be interviewed about their portfolio and design philosophy.' },
              { step: 3, title: 'Universitaly Registration', description: 'Mandatory for all non-EU students.' }
            ]
          },
          requiredDocuments: [
            { name: 'Creative Portfolio', notes: 'Must be highly professional', isMandatory: true },
            { name: 'Bachelor Transcript', notes: 'Must be in Architecture or related field', isMandatory: true },
            { name: 'English Certificate', notes: 'IELTS 6.0+ or B2 equivalent', isMandatory: true }
          ],
          scholarships: [
            { name: 'DSU Toscana Scholarship', amount: 'Up to €7,655 + Free Accommodation', deadline: 'Early September', chance: 'Very High (Income-based)', description: 'One of the best regional scholarships in Italy. If you qualify via ISEE Parificato, you often get a free room in a student residence in Florence.', link: 'https://www.dsu.toscana.it/' }
          ],
          visaProcess: {
            cost: '€50 + VFS Charges',
            processingTime: '4 - 12 weeks',
            financialProofRequired: '€6,079.45 per year',
            steps: [
              { step: 1, title: 'Universitaly Summary', description: 'Download the validated summary.' },
              { step: 2, title: 'DOV / CIMEA', description: 'Required for Visa.' },
              { step: 3, title: 'VFS Appointment', description: 'Book at your local Italian consulate.' }
            ],
            tips: ['Start DOV/CIMEA early. The Florence consulate region can be strict about documentation.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Florence is a major tourist hub, so private housing is very expensive and hard to find. Winning the DSU Toscana accommodation is crucial. Otherwise, look for rooms in Novoli or Rifredi.',
            insurance: 'Purchase WAI Italy or Poste Italiane (€150/year).',
            residencePermit: 'Apply for the Permesso di Soggiorno within 8 days of arriving.'
          }
        }
      }
    ]
  },
  {
    id: '30', name: 'Massachusetts Institute of Technology (MIT)', country: 'USA', city: 'Cambridge, MA',
    ranking: 1, acceptanceRate: 4, tuition: 60000,
    courses: ['Computer Science', 'Engineering', 'Physics', 'Mathematics'],
    image: '/images/universities/massachusetts-institute-of-technology-mit.webp',
    photoCredit: {
      author: 'Fcb981, this edited version by Thermos',
      source: 'https://commons.wikimedia.org/wiki/File:MIT_Dome_night1_Edit.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'The world\'s #1 university for STEM. Extremely competitive. Located in the Boston area, a global hub for research and innovation.',
    hasScholarship: true, rating: 5.0,
    programs: [
      {
        id: 'mit-cs-1', name: 'M.Sc. / Ph.D. in Computer Science', category: 'Computer Science', tuition: 60000, duration: '2-5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'MIT GradApply',
            portalUrl: 'https://gradapply.mit.edu/',
            applicationFee: '$75',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'The Research Match', description: 'MIT almost entirely admits graduate students based on research fit with a specific professor.', crucialTip: 'Cold emailing professors months before the application deadline with a summary of your research experience is critical. If a professor wants you, you are in.' },
              { step: 2, title: 'Statement of Objectives', description: 'Must be heavily focused on what you want to research and which lab you want to join. Do not write a generic "why I love CS" essay.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor/Master Transcript', notes: 'Top 1% grades expected', isMandatory: true },
            { name: 'GRE', notes: 'Check department specifics (some waived it post-COVID)', isMandatory: false },
            { name: '3 Letters of Recommendation', notes: 'Must be from research advisors, not just course teachers', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 100 or IELTS > 7.5', isMandatory: true }
          ],
          scholarships: [
            { name: 'Research Assistantship (RA)', amount: 'Full Tuition + Stipend (~$3,500/mo)', deadline: 'Automatic', chance: 'Very High (if admitted)', description: 'Most STEM graduate degrees at MIT are fully funded through RAs or TAs. You work for your lab in exchange for free tuition and a living stipend.' }
          ],
          visaProcess: {
            cost: '$185 (Visa) + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: 'Usually covered by the I-20 funding letter if you get an RA',
            steps: [
              { step: 1, title: 'Receive I-20 Form', description: 'MIT will issue this document. It shows your funding.' },
              { step: 2, title: 'Pay SEVIS I-901 Fee', description: 'Mandatory US government fee.' },
              { step: 3, title: 'F-1 Visa Interview', description: 'Book a slot at the US Embassy.' }
            ],
            tips: [
              'The US F-1 visa requires "Non-Immigrant Intent". In the interview, never say you want to settle in the US or get a Green Card. Say you plan to return home after getting your degree and OPT experience.',
              'MIT carries massive prestige. Visa officers rarely deny F-1 visas to fully funded MIT admits unless there are background check issues (Administrative Processing / 221g).'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Cambridge is incredibly expensive. Apply for on-campus graduate housing immediately. Expect to pay $1,200+ just for a room in a shared apartment.',
            insurance: 'MIT Student Extended Insurance Plan is mandatory and usually covered by your RA stipend.',
            residencePermit: 'As an F-1 student, your I-20 is your legal status. Do not violate work hours (max 20h/week on-campus).'
          }
        }
      }
,
      {
        id: 'mit-bscs-1', name: 'B.S. in Computer Science (Course 6)', category: 'Computer Science', tuition: 59000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'MIT Admissions', portalUrl: 'https://mitadmissions.org/', applicationFee: '$75', deadlines: [{ intake: 'Fall', date: 'January 1' }], steps: [{ step: 1, title: 'Common App', description: 'MIT uses its own portal, not the Common App.' }] },
          requiredDocuments: [{ name: 'High School Transcript', notes: 'Top 1%', isMandatory: true }, { name: 'SAT/ACT', notes: 'Mandatory', isMandatory: true }, { name: 'Essays', notes: 'Highly specific', isMandatory: true }],
          scholarships: [{ name: 'Need-Blind Aid', amount: 'Up to 100%', deadline: 'Feb 15', chance: 'High if admitted', description: 'MIT is one of the few US universities that is need-blind for international students.' }],
          visaProcess: { cost: '$185 + $350 (SEVIS)', processingTime: '2-4 weeks', financialProofRequired: '~$85,000 for year 1 (unless on full aid)', steps: [{ step: 1, title: 'I-20', description: 'Provide CSS profile proof' }], tips: ['If you get full aid, visa is guaranteed.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Freshmen must live on campus.', insurance: 'Mandatory MIT health plan.', residencePermit: 'F-1 status.' }
        }
      },
      {
        id: 'mit-msba-1', name: 'Master of Business Analytics (Sloan)', category: 'Business', tuition: 86000, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'MIT Sloan', portalUrl: 'https://mitsloan.mit.edu/', applicationFee: '$150', deadlines: [{ intake: 'Fall', date: 'January 4' }], steps: [{ step: 1, title: 'Apply', description: 'Highly quantitative' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Math heavy', isMandatory: true }, { name: 'GMAT/GRE', notes: 'Mandatory', isMandatory: true }],
          scholarships: [{ name: 'Sloan Fellowships', amount: 'Partial', deadline: 'Auto', chance: 'Low', description: 'Most students take loans.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$120,000 (1 year program)', steps: [{ step: 1, title: 'Proof', description: 'Huge liquid asset required' }], tips: ['Prodigy Finance heavily funds this program.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Live in Kendall Square.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM OPT.' }
        }
      }
    ]
  },
  {
    id: '31', name: 'Stanford University', country: 'USA', city: 'Stanford, CA',
    ranking: 2, acceptanceRate: 4, tuition: 65000,
    courses: ['Computer Science', 'Business (MBA)', 'Artificial Intelligence', 'Engineering'],
    image: '/images/universities/stanford-university.webp',
    photoCredit: {
      author: 'King of Hearts',
      source: 'https://commons.wikimedia.org/wiki/File:Stanford_Oval_May_2011_panorama.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'Located in the heart of Silicon Valley. Unparalleled access to top tech companies, venture capital, and start-up culture.',
    hasScholarship: true, rating: 4.9,
    programs: [
      {
        id: 'stan-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 65000, duration: '1.5-2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Stanford Graduate Admissions',
            portalUrl: 'https://gradadmissions.stanford.edu/',
            applicationFee: '$125',
            deadlines: [
              { intake: 'Fall Semester', date: 'Early December' }
            ],
            steps: [
              { step: 1, title: 'Submit Online Application', description: 'Requires transcripts, Statement of Purpose, and 3 LORs.' },
              { step: 2, title: 'Specializations', description: 'Stanford requires you to pick a specialization (e.g., AI, Systems, HCI) in your application. Tailor your SOP strictly to this.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Exceptional GPA required (usually 3.8+/4.0)', isMandatory: true },
            { name: 'GRE', notes: 'Currently optional but highly recommended for international students', isMandatory: false },
            { name: 'Statement of Purpose', notes: 'Focus on future impact, not just past achievements', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL only (Stanford historically does NOT accept IELTS)', isMandatory: true }
          ],
          scholarships: [
            { name: 'Knight-Hennessy Scholars', amount: 'Full Tuition + Stipend', deadline: 'October (Very Early!)', chance: 'Extremely Competitive', description: 'A massive fellowship funding your entire degree plus leadership training. You must apply for this separately months before the regular deadline.' },
            { name: 'Course Assistantships (CA)', amount: 'Partial Tuition + Salary', deadline: 'Post-Admission', chance: 'Medium', description: 'Unlike PhDs, MS students are usually NOT fully funded. You have to hustle for CA/RA positions after arriving to offset the massive $65k tuition.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$90,000 (Tuition + Living) for the first year in liquid funds',
            steps: [
              { step: 1, title: 'Prove Funds for I-20', description: 'If you don\'t have a fellowship, you MUST show $90k+ in a bank account to even get the I-20 document.' },
              { step: 2, title: 'F-1 Visa Interview', description: 'Book a slot.' }
            ],
            tips: [
              'Because the MS is often unfunded, the Visa Officer will heavily scrutinize your sponsor\'s financial capability. Liquid assets (savings, education loan) are king. Property evaluations are often ignored.',
              'For CS programs, you will get a 3-year STEM OPT extension after graduation, giving you 3 chances at the H-1B lottery.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Palo Alto and the Bay Area are notoriously expensive. On-campus housing is done via lottery. Off-campus can easily cost $1,500-$2,000/month for a shared space.',
            insurance: 'Cardinal Care health insurance is mandatory ($7,000+/year) unless you have equivalent US coverage.',
            residencePermit: 'F-1 status requires maintaining a full course load. You can do a CPT (Curricular Practical Training) internship in Silicon Valley during summer.'
          }
        }
      }
,
      {
        id: 'stan-bscs-1', name: 'B.S. in Computer Science', category: 'Computer Science', tuition: 65000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://admission.stanford.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Lowest acceptance rate in the US.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Top 1%', isMandatory: true }, { name: 'SAT', notes: 'Highly Recommended', isMandatory: false }],
          scholarships: [{ name: 'Need-Based Aid', amount: 'Up to 100%', deadline: 'Feb', chance: 'Medium', description: 'Need-aware for internationals, unlike Harvard/MIT.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$95,000 (unless aided)', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Visa officers rarely reject Stanford admits.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Live on campus.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'stan-mba-1', name: 'MBA (GSB)', category: 'Business', tuition: 82000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'GSB Portal', portalUrl: 'https://www.gsb.stanford.edu/', applicationFee: '$275', deadlines: [{ intake: 'Fall', date: 'Jan 4' }], steps: [{ step: 1, title: 'Apply', description: 'Requires stellar work experience.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'GMAT', notes: '730+ avg', isMandatory: true }],
          scholarships: [{ name: 'GSB Fellowships', amount: '~$40k', deadline: 'Post-admit', chance: 'Medium', description: 'Need-based.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$125,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['GSB helps secure international loans.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Silicon Valley is hyper-expensive.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '32', name: 'Carnegie Mellon University (CMU)', country: 'USA', city: 'Pittsburgh, PA',
    ranking: 5, acceptanceRate: 11, tuition: 55000,
    courses: ['Computer Science', 'Artificial Intelligence', 'Robotics', 'Information Systems'],
    image: '/images/universities/carnegie-mellon-university-cmu.webp',
    photoCredit: {
      author: 'Fortes',
      source: 'https://commons.wikimedia.org/wiki/File:CMU_campus_Cathedral_Learning_background.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    },
    description: 'Arguably the best university in the world for Computer Science and AI. Famous for its incredibly rigorous curriculum and direct pipeline to Big Tech.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'cmu-mscv-1', name: 'Master of Science in Computer Vision (MSCV)', category: 'Computer Science', tuition: 55000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'CMU SCS Grad Admissions',
            portalUrl: 'https://www.cs.cmu.edu/academics/admissions',
            applicationFee: '$125',
            deadlines: [
              { intake: 'Fall Semester', date: 'Early December' }
            ],
            steps: [
              { step: 1, title: 'Targeted Application', description: 'CMU\'s School of Computer Science (SCS) has dozens of highly specific Masters programs (e.g., MSCV, MSR, MRSD). You must apply to the exact niche program that matches your profile.' },
              { step: 2, title: 'Coding / Math Background', description: 'They expect elite-level programming and linear algebra skills.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Top grades in Math/CS required', isMandatory: true },
            { name: 'GRE', notes: 'Mandatory for many SCS programs', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Must be highly technical', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 100 with strict sub-scores', isMandatory: true }
          ],
          scholarships: [
            { name: 'SCS Fellowships', amount: 'Partial Tuition', deadline: 'Automatic', chance: 'Very Low', description: 'Master\'s programs in SCS are notoriously "cash cows" and rarely offer funding. Expect to pay full price out of pocket or via loans.' }
          ],
          visaProcess: {
            cost: '$185 (Visa) + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$80,000 for the first year',
            steps: [
              { step: 1, title: 'Prove Funds', description: 'Show $80k in liquid assets to secure the I-20.' },
              { step: 2, title: 'F-1 Visa Interview', description: 'Book at your local embassy.' }
            ],
            tips: [
              'Because CMU is incredibly prestigious and expensive, visa officers rarely question intent, but they WILL heavily question your sponsor\'s ability to pay $80k/year. Education loans are heavily favored here as solid proof.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Pittsburgh is relatively affordable compared to Boston or California. Expect $700-$1000/month for a room in Squirrel Hill or Shadyside.',
            insurance: 'CMU SHIP is mandatory.',
            residencePermit: 'Maintain F-1 status. The workload is brutal; do not violate the 20h/week max work limit even if you find an on-campus job.'
          }
        }
      }
,
      {
        id: 'cmu-bscs-1', name: 'B.S. in Computer Science', category: 'Computer Science', tuition: 62000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://www.cmu.edu/', applicationFee: '$75', deadlines: [{ intake: 'Fall', date: 'Jan 1' }], steps: [{ step: 1, title: 'Apply', description: 'Toughest CS program in the world' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Math 800 expected', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'CMU gives NO financial aid to internationals.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$85,000', steps: [{ step: 1, title: 'Proof', description: 'Must have cash' }], tips: ['Visa officer will demand liquid cash proof.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Pittsburgh is cheap.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'cmu-mism-1', name: 'Master of Information Systems Management', category: 'Information Systems', tuition: 55000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Heinz College', portalUrl: 'https://www.heinz.cmu.edu/', applicationFee: '$100', deadlines: [{ intake: 'Fall', date: 'Jan 10' }], steps: [{ step: 1, title: 'Apply', description: 'Tech + Business' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong tech', isMandatory: true }, { name: 'GRE', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Heinz Fellowships', amount: 'Partial', deadline: 'Auto', chance: 'Low', description: 'Small merit discounts.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$80,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters accepted' }], tips: ['Prodigy covers MISM.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Squirrel Hill.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '33', name: 'University of California, Berkeley (UC Berkeley)', country: 'USA', city: 'Berkeley, CA',
    ranking: 4, acceptanceRate: 14, tuition: 35000,
    courses: ['Engineering', 'Data Science', 'Business', 'Social Sciences'],
    image: '/images/universities/university-of-california-berkeley-uc-berkeley.webp',
    photoCredit: {
      author: 'Gku',
      source: 'https://commons.wikimedia.org/wiki/File:Berkeley_glade_afternoon.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'A premier public university just across the bay from San Francisco. World-renowned for engineering, tech, and its historic campus activism.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'ucb-meng-1', name: 'Master of Engineering (MEng) in EECS', category: 'Engineering', tuition: 65000, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UC Berkeley Grad App',
            portalUrl: 'https://grad.berkeley.edu/admissions/',
            applicationFee: '$155 (International)',
            deadlines: [
              { intake: 'Fall Semester', date: 'Early January' }
            ],
            steps: [
              { step: 1, title: 'Choose MEng vs MS', description: 'The MEng is a 1-year professional degree focused on leadership and tech. The MS is research-focused and heavily funded. Choose wisely based on your goals.' },
              { step: 2, title: 'Leadership Essay', description: 'Berkeley places a huge emphasis on social impact and leadership. Your essays must reflect this.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Min 3.0 GPA, but 3.8+ is realistic', isMandatory: true },
            { name: 'GRE', notes: 'Waived for some programs, check portal', isMandatory: false },
            { name: 'Personal History Statement', notes: 'Mandatory diversity/hardship essay', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 90 or IELTS > 7.0', isMandatory: true }
          ],
          scholarships: [
            { name: 'Fung Institute Fellowships', amount: 'Varies ($5k - $15k)', deadline: 'Automatic', chance: 'Medium', description: 'Specific to the MEng program. Does not cover full tuition.' }
          ],
          visaProcess: {
            cost: '$185 (Visa) + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$95,000 for the 1-year MEng',
            steps: [
              { step: 1, title: 'Show Financials', description: 'Because MEng is an accelerated 1-year program, you must show the entire ~$95k cost upfront to get the I-20.' },
              { step: 2, title: 'F-1 Visa', description: 'Apply via the embassy.' }
            ],
            tips: [
              'A 1-year STEM degree is heavily scrutinized for OPT intent. Emphasize that the fast-paced leadership training will help you secure an executive role in your home country.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Berkeley housing is notoriously expensive and scarce. Look for off-campus co-ops or apartments in North Berkeley or Albany. Expect $1,200+/month.',
            insurance: 'UC SHIP is mandatory and very expensive (~$6,000/year).',
            residencePermit: 'Maintain F-1. You are eligible for 3 years of OPT after this 1-year STEM degree.'
          }
        }
      }
,
      {
        id: 'ucb-bacs-1', name: 'B.A. in Computer Science (L&S)', category: 'Computer Science', tuition: 48000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UC Application', portalUrl: 'https://apply.universityofcalifornia.edu/', applicationFee: '$95', deadlines: [{ intake: 'Fall', date: 'Nov 30' }], steps: [{ step: 1, title: 'Apply', description: 'Strict Nov 30 deadline.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'PIQs', notes: 'Personal Insight Questions', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'UCs give NO financial aid to international undergrads.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$75,000', steps: [{ step: 1, title: 'Proof', description: 'Cash proof required' }], tips: ['Must show full funds.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Berkeley is expensive and tight.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'ucb-mids-1', name: 'Master of Information and Data Science (MIDS)', category: 'Data Science', tuition: 75000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Berkeley I-School', portalUrl: 'https://www.ischool.berkeley.edu/', applicationFee: '$155', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Highly practical' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Tech focus', isMandatory: true }, { name: 'GRE', notes: 'Recommended', isMandatory: false }],
          scholarships: [{ name: 'Fellowships', amount: 'Partial', deadline: 'Auto', chance: 'Low', description: 'Mostly self-funded.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$105,000', steps: [{ step: 1, title: 'Proof', description: 'Loan/Bank' }], tips: ['Prodigy covers MIDS.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Bay Area.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '34', name: 'Harvard University', country: 'USA', city: 'Cambridge, MA',
    ranking: 3, acceptanceRate: 3, tuition: 55000,
    courses: ['Law', 'Business', 'Medicine', 'Public Policy'],
    image: '/images/universities/harvard-university.webp',
    photoCredit: {
      author: 'chensiyuan',
      source: 'https://commons.wikimedia.org/wiki/File:Sanders_theater_2009y.JPG',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'The oldest and arguably most prestigious university in the USA. Unmatched global alumni network and resources.',
    hasScholarship: true, rating: 5.0,
    programs: [
      {
        id: 'harv-mba-1', name: 'Master of Business Administration (MBA)', category: 'Business', tuition: 75000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'HBS Admissions',
            portalUrl: 'https://www.hbs.edu/mba',
            applicationFee: '$250',
            deadlines: [
              { intake: 'Round 1', date: 'September' },
              { intake: 'Round 2', date: 'January' }
            ],
            steps: [
              { step: 1, title: 'The Essay', description: 'HBS famously has one open-ended essay: "What more would you like us to know?" You must demonstrate a habit of leadership.' },
              { step: 2, title: 'The Interview', description: 'If shortlisted, you will face a rigorous 30-minute interview where they have scrutinized your entire resume.' }
            ]
          },
          requiredDocuments: [
            { name: 'GMAT / GRE', notes: 'Median GMAT is ~730', isMandatory: true },
            { name: 'Undergraduate Transcript', notes: 'Top GPA expected', isMandatory: true },
            { name: '2 Recommendations', notes: 'Must be from direct supervisors', isMandatory: true },
            { name: 'Resume', notes: 'Demonstrated leadership experience (usually 3-5 years)', isMandatory: true }
          ],
          scholarships: [
            { name: 'HBS Need-Based Fellowships', amount: '~$40,000/year', deadline: 'Post-Admission', chance: 'Medium (Income-based)', description: 'Unlike other business schools, HBS does NOT give merit scholarships. All financial aid is strictly need-based.' }
          ],
          visaProcess: {
            cost: '$185 (Visa) + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$115,000 for the first year (Tuition + Living)',
            steps: [
              { step: 1, title: 'Show Financials', description: 'HBS admits have access to special no-cosigner loans (e.g., from HUECU) which makes showing funds for the I-20 very easy.' },
              { step: 2, title: 'F-1 Visa', description: 'Apply via the embassy.' }
            ],
            tips: [
              'An admission to Harvard Business School is essentially a golden ticket for a visa. Visa officers will rarely question your intent.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Most MBA students live on or very close to campus in Cambridge. Expect to pay $1,500-$2,500/month. The networking happens constantly, so living far away is a disadvantage.',
            insurance: 'Harvard Student Health Insurance Plan (SHIP) is mandatory.',
            residencePermit: 'Maintain F-1 status. Note: An MBA is typically NOT a STEM degree, so you only get 1 year of OPT unless you do a specific dual-degree.'
          }
        }
      }
,
      {
        id: 'harv-ab-1', name: 'A.B. in Economics', category: 'Economics', tuition: 57000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://college.harvard.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'January 1' }], steps: [{ step: 1, title: 'Apply', description: 'Extremely competitive' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Harvard Financial Aid', amount: '100% of Need', deadline: 'Feb', chance: 'High if admitted', description: 'Need-blind for internationals.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$90,000 (unless aided)', steps: [{ step: 1, title: 'Proof', description: 'Submit CSS' }], tips: ['Visa is trivial if admitted to Harvard.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Harvard Yard for freshmen.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'harv-mba-1', name: 'Master of Business Administration (HBS)', category: 'Business', tuition: 76000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'HBS Portal', portalUrl: 'https://www.hbs.edu/', applicationFee: '$250', deadlines: [{ intake: 'Fall', date: 'Jan 4' }], steps: [{ step: 1, title: 'Apply', description: 'Requires massive work experience' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'GMAT', notes: '730+ avg', isMandatory: true }],
          scholarships: [{ name: 'Need-Based Fellowships', amount: '~$40k/yr', deadline: 'Post-admit', chance: 'Medium', description: 'HBS only gives need-based aid, zero merit aid.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$115,000', steps: [{ step: 1, title: 'Proof', description: 'HBS guarantees loan access' }], tips: ['HBS has an internal credit union for international loans.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'HBS campus.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '35', name: 'Columbia University', country: 'USA', city: 'New York, NY',
    ranking: 11, acceptanceRate: 6, tuition: 62000,
    courses: ['Data Science', 'Finance', 'Engineering', 'Journalism'],
    image: '/images/universities/columbia-university.webp',
    photoCredit: {
      author: 'Ajay Suresh from New York, NY, USA',
      source: 'https://commons.wikimedia.org/wiki/File:Columbia_University_-_Low_Memorial_Library_(48170370506).jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
    description: 'An Ivy League powerhouse located in Manhattan. Incredible access to Wall Street and global media, but notoriously expensive.',
    hasScholarship: true, rating: 4.6,
    programs: [
      {
        id: 'colu-ds-1', name: 'M.S. in Data Science', category: 'Data Science', tuition: 65000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Columbia Engineering Grad',
            portalUrl: 'https://gradengineering.columbia.edu/',
            applicationFee: '$85',
            deadlines: [
              { intake: 'Fall Semester', date: 'February 15' }
            ],
            steps: [
              { step: 1, title: 'Prerequisite Check', description: 'You must have strong grades in Calculus, Linear Algebra, and Intro to CS.' },
              { step: 2, title: 'Video Interview', description: 'Many Columbia MS programs require a short asynchronous video interview.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'High GPA required', isMandatory: true },
            { name: 'GRE', notes: 'Currently optional', isMandatory: false },
            { name: 'Personal Statement', notes: 'Why Columbia and why NYC?', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 99 or IELTS > 7.0', isMandatory: true }
          ],
          scholarships: [
            { name: 'Departmental Scholarships', amount: 'Minor partial tuition', deadline: 'Automatic', chance: 'Very Low', description: 'Like many Ivy League MS programs, this is largely a cash cow. Expect little to no funding.' }
          ],
          visaProcess: {
            cost: '$185 (Visa) + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$95,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Show $95k in liquid funds to get the I-20.' },
              { step: 2, title: 'F-1 Visa', description: 'Book appointment.' }
            ],
            tips: [
              'Because there is rarely funding, having an approved education loan is the best way to satisfy the visa officer.'
            ],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Manhattan is brutally expensive. Do NOT expect a single room for under $1,500 unless you commute from deep Queens, Brooklyn, or New Jersey.',
            insurance: 'Columbia Health Insurance is mandatory (~$4,000/year).',
            residencePermit: 'F-1 status. This is a STEM degree, making you eligible for the 3-year OPT extension.'
          }
        }
      }
,
      {
        id: 'col-bscs-1', name: 'B.S. in Computer Science', category: 'Computer Science', tuition: 65000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://undergrad.admissions.columbia.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'Jan 1' }], steps: [{ step: 1, title: 'Apply', description: 'Ivy league standards' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Financial Aid', amount: 'Varies', deadline: 'Feb', chance: 'Medium', description: 'Need-aware for internationals.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$95,000', steps: [{ step: 1, title: 'Proof', description: 'NYC living is expensive' }], tips: ['Visa officers check sponsor wealth.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Morningside Heights.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'col-msfe-1', name: 'M.S. in Financial Engineering', category: 'Finance', tuition: 85000, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Columbia Engineering', portalUrl: 'https://www.ieor.columbia.edu/', applicationFee: '$100', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Heavy math required' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Math focus', isMandatory: true }, { name: 'GRE', notes: 'Quant 170 expected', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'Pure cash cow program.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$125,000', steps: [{ step: 1, title: 'Proof', description: 'Show immense liquid funds' }], tips: ['Prodigy Finance covers this.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'NYC.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM OPT.' }
        }
      }
    ]
  },
  {
    id: '36', name: 'University of Pennsylvania (UPenn)', country: 'USA', city: 'Philadelphia, PA',
    ranking: 13, acceptanceRate: 6, tuition: 60000,
    courses: ['Business (Wharton)', 'Nursing', 'Engineering', 'Law'],
    image: '/images/universities/university-of-pennsylvania-upenn.webp',
    photoCredit: {
      author: 'Michel Alexandre Salim',
      source: 'https://commons.wikimedia.org/wiki/File:College_Hall,_University_of_Pennsylvania.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    },
    description: 'An Ivy League university famous for the Wharton School of Business. Offers exceptional pre-professional networking.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'upenn-cis-1', name: 'M.S. in Computer and Information Science (CIS)', category: 'Computer Science', tuition: 60000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Penn Engineering',
            portalUrl: 'https://gradadm.seas.upenn.edu/',
            applicationFee: '$90',
            deadlines: [
              { intake: 'Fall Semester', date: 'February 1' }
            ],
            steps: [
              { step: 1, title: 'Apply to SEAS', description: 'Submit via the School of Engineering and Applied Science portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Strong CS background required', isMandatory: true },
            { name: 'GRE', notes: 'Optional but highly recommended', isMandatory: false },
            { name: '2 Letters of Recommendation', notes: 'Academic preferred', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 100', isMandatory: true }
          ],
          scholarships: [
            { name: 'Dean\'s Master\'s Fellowship', amount: 'Varies', deadline: 'Automatic', chance: 'Low', description: 'Highly competitive merit scholarship.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$90,000',
            steps: [
              { step: 1, title: 'I-20 Application', description: 'Submit bank statements via Penn\'s iPenn system.' }
            ],
            tips: ['Philadelphia is cheaper than NYC, but UPenn tuition is still Ivy-level. Prepare solid loan documents for the embassy.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'University City is the main hub. Rent is cheaper than NYC/Boston. Expect $800-$1,200 for a shared apartment.',
            insurance: 'Penn Student Insurance Plan (PSIP) is mandatory.',
            residencePermit: 'F-1 status. STEM eligible.'
          }
        }
      }
,
      {
        id: 'upenn-bse-1', name: 'B.S. in Economics (Wharton)', category: 'Business', tuition: 63000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://admissions.upenn.edu/', applicationFee: '$75', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Best undergrad business in the world' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Penn Aid', amount: 'Varies', deadline: 'Feb', chance: 'Medium', description: 'Need-aware for internationals.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$90,000', steps: [{ step: 1, title: 'Proof', description: 'Bank statements' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Philadelphia.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'upenn-mba-1', name: 'Master of Business Administration (Wharton)', category: 'Business', tuition: 84000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Wharton Portal', portalUrl: 'https://mba.wharton.upenn.edu/', applicationFee: '$275', deadlines: [{ intake: 'Fall', date: 'Jan 4' }], steps: [{ step: 1, title: 'Apply', description: 'Highly competitive' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'GMAT', notes: '730+ avg', isMandatory: true }],
          scholarships: [{ name: 'Wharton Fellowships', amount: 'Varies', deadline: 'Auto', chance: 'Medium', description: 'Merit-based.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$120,000', steps: [{ step: 1, title: 'Proof', description: 'Quora/Prodigy loans accepted' }], tips: ['Quora Finance provides loans for Wharton.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Rittenhouse Square.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '37', name: 'Georgia Institute of Technology (Georgia Tech)', country: 'USA', city: 'Atlanta, GA',
    ranking: 33, acceptanceRate: 16, tuition: 30000,
    courses: ['Computer Science', 'Aerospace Engineering', 'Mechanical Engineering', 'Data Science'],
    image: '/images/universities/georgia-institute-of-technology-georgia-tech.webp',
    photoCredit: {
      author: 'JJonahJackalope',
      source: 'https://commons.wikimedia.org/wiki/File:Harrison_Square,_Georgia_Tech.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'An elite public STEM powerhouse. Offers one of the best ROIs in the country due to lower public university tuition and massive tech industry respect.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'gatech-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 30000, duration: '1.5-2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Georgia Tech Grad Admissions',
            portalUrl: 'https://grad.gatech.edu/',
            applicationFee: '$85',
            deadlines: [
              { intake: 'Fall Semester', date: 'February 1' }
            ],
            steps: [
              { step: 1, title: 'Choose Campus', description: 'Ensure you apply to the Atlanta campus, not the online OMSCS program, if you want an F-1 visa.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must be from an accredited institution', isMandatory: true },
            { name: 'GRE', notes: 'Required for MSCS', isMandatory: true },
            { name: '3 Letters of Recommendation', notes: 'Academic or professional', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 100', isMandatory: true }
          ],
          scholarships: [
            { name: 'Graduate Research Assistantship (GRA)', amount: 'Full Tuition + Stipend', deadline: 'Post-Admission', chance: 'Medium', description: 'You can hustle for GRA/GTA positions after arriving, which waives out-of-state tuition and pays a stipend. This makes GT incredibly cheap.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$55,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Because tuition is lower, you only need to show ~$55k.' }
            ],
            tips: ['GT has a stellar reputation. The lower financial burden makes the visa interview significantly smoother than unfunded Ivy League MS programs.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Atlanta (Midtown) is somewhat affordable but rising. Expect $900-$1,300/month. A car is often helpful in Atlanta but not strictly necessary in Midtown.',
            insurance: 'Mandatory Student Health Insurance Plan.',
            residencePermit: 'F-1 status. STEM eligible.'
          }
        }
      }
,
      {
        id: 'gatech-bsaero-1', name: 'B.S. in Aerospace Engineering', category: 'Engineering', tuition: 33000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://admission.gatech.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'Jan 4' }], steps: [{ step: 1, title: 'Apply', description: 'Top 2 Aero program globally.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required by State of Georgia', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'Public university, no aid for internationals.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$55,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Aerospace can trigger administrative processing (221g).'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Midtown Atlanta.', insurance: 'Mandatory.', residencePermit: 'F-1. Aerospace jobs often require US Citizenship (ITAR).' }
        }
      },
      {
        id: 'gatech-msa-1', name: 'M.S. in Analytics', category: 'Data Science', tuition: 48000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'GT Grad', portalUrl: 'https://analytics.gatech.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'Jan 1' }], steps: [{ step: 1, title: 'Apply', description: 'Interdisciplinary' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong Math', isMandatory: true }, { name: 'GRE', notes: 'Highly Recommended', isMandatory: false }],
          scholarships: [{ name: 'GRA/GTA', amount: 'Full Tuition + Stipend', deadline: 'Post-Admit', chance: 'Low', description: 'Very hard to get for MSA students.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$70,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['Prodigy covers GT.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Home Park.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '38', name: 'University of Washington (UW)', country: 'USA', city: 'Seattle, WA',
    ranking: 26, acceptanceRate: 53, tuition: 32000,
    courses: ['Computer Science', 'Information Systems', 'Engineering', 'Medicine'],
    image: '/images/universities/university-of-washington-uw.webp',
    photoCredit: {
      author: 'Martin Kraft',
      source: 'https://commons.wikimedia.org/wiki/File:MK03244_University_of_Washington_Drumheller_Fountain.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'A top-tier public university in the heart of Seattle. Offers a direct pipeline to Amazon, Microsoft, and the booming Pacific Northwest tech scene.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'uw-is-1', name: 'Master of Science in Information Management (MSIM)', category: 'Information Systems', tuition: 40000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UW Grad School',
            portalUrl: 'https://grad.uw.edu/',
            applicationFee: '$85',
            deadlines: [
              { intake: 'Fall Semester', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'Select Track', description: 'UW MSIM has Early-Career and Mid-Career tracks. Apply to the correct one based on your work experience.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Min 3.0 GPA', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Focus on info management and tech', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 92', isMandatory: true },
            { name: 'GRE/GMAT', notes: 'Optional', isMandatory: false }
          ],
          scholarships: [
            { name: 'iSchool Scholarships', amount: 'Minor partial tuition', deadline: 'Automatic', chance: 'Low', description: 'Professional programs at UW generally do not offer full funding.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$65,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Show $65k to secure the I-20.' }
            ],
            tips: ['Seattle is an tech hub. Emphasize how the skills learned at UW will be transferred back to your home country.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Seattle is expensive, particularly the U-District. Expect $1,000-$1,500/month. The light rail makes commuting from further neighborhoods easier.',
            insurance: 'ISHIP is mandatory for international students.',
            residencePermit: 'F-1 status. STEM eligible.'
          }
        }
      }
,
      {
        id: 'uw-bscs-1', name: 'B.S. in Computer Science (Allen School)', category: 'Computer Science', tuition: 41000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Coalition App', portalUrl: 'https://admit.washington.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Nov 15' }], steps: [{ step: 1, title: 'Apply', description: 'Direct admit to CS is incredibly hard.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'Essays', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'No aid for international undergrads.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$65,000', steps: [{ step: 1, title: 'Proof', description: 'Cash proof' }], tips: ['Lower financial proof than CA schools.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'U-District.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'uw-msim-1', name: 'Master of Science in Information Management (MSIM)', category: 'Information Systems', tuition: 52000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UW Grad School', portalUrl: 'https://ischool.uw.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Tech + Management' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Tech background', isMandatory: true }, { name: 'GRE', notes: 'Optional', isMandatory: false }],
          scholarships: [{ name: 'Limited', amount: 'Small', deadline: 'Auto', chance: 'Low', description: 'Mostly self-funded.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$75,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['Prodigy covers MSIM.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Seattle.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '39', name: 'University of California, Los Angeles (UCLA)', country: 'USA', city: 'Los Angeles, CA',
    ranking: 15, acceptanceRate: 9, tuition: 33000,
    courses: ['Computer Science', 'Film and Television', 'Medicine', 'Business'],
    image: '/images/universities/university-of-california-los-angeles-ucla.webp',
    photoCredit: {
      author: 'Satyriconi',
      source: 'https://commons.wikimedia.org/wiki/File:Royce_Hall,_University_of_California,_Los_Angeles_(23-09-2003).jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    description: 'Iconic public university located in Westwood, LA. World-class programs across STEM, Arts, and Business, with unparalleled access to Hollywood and Silicon Beach.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'ucla-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 33000, duration: '1.5-2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UCLA Grad Admissions',
            portalUrl: 'https://grad.ucla.edu/',
            applicationFee: '$155 (International)',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 1' }
            ],
            steps: [
              { step: 1, title: 'Early Application', description: 'UCLA has very strict early deadlines for international students.' },
              { step: 2, title: 'Faculty Match', description: 'Even for MS applicants, mentioning specific faculty you want to work with boosts your chances significantly.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Top 5% of class expected', isMandatory: true },
            { name: 'GRE', notes: 'Required for most Engineering programs', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Must be highly specific to UCLA labs', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 87 (Speaking strictly > 24 for TA roles)', isMandatory: true }
          ],
          scholarships: [
            { name: 'Teaching Assistantships (TA)', amount: 'Partial Tuition + Stipend', deadline: 'Post-Admission', chance: 'Medium', description: 'If you score highly on the TOEFL speaking section (>24), you are eligible to hustle for a TA position upon arrival, which covers in-state tuition and pays a stipend.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$65,000 for the first year (Tuition + Out-of-state fees + Living)',
            steps: [
              { step: 1, title: 'Financial Statement', description: 'UCLA requires you to show the full amount upfront to issue the I-20.' }
            ],
            tips: ['Living in LA is incredibly expensive. Be prepared to answer Visa Officer questions about how your sponsor will sustain the high cost of living over 2 years.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Westwood is extremely expensive. Expect to pay $1,200-$1,800 just to share an apartment. Look in Palms or Culver City for cheaper options connected by the Big Blue Bus.',
            insurance: 'UCSHIP is mandatory (~$5,000/year).',
            residencePermit: 'F-1 status. Great OPT opportunities in LA (Silicon Beach).'
          }
        }
      }
,
      {
        id: 'ucla-bsbio-1', name: 'B.S. in Biology', category: 'Biology', tuition: 45000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UC Application', portalUrl: 'https://apply.universityofcalifornia.edu/', applicationFee: '$95', deadlines: [{ intake: 'Fall', date: 'Nov 30' }], steps: [{ step: 1, title: 'Apply', description: 'Strict Nov 30 deadline.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'PIQs', notes: 'Crucial for admission', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'No aid for international undergrads.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$75,000', steps: [{ step: 1, title: 'Proof', description: 'Must have cash' }], tips: ['Standard UC process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Westwood is very expensive.', insurance: 'UCSHIP mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'ucla-mba-1', name: 'MBA (Anderson)', category: 'Business', tuition: 75000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Anderson Portal', portalUrl: 'https://www.anderson.ucla.edu/', applicationFee: '$200', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Entertainment & Tech focus' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'GMAT', notes: '710+ avg', isMandatory: true }],
          scholarships: [{ name: 'Merit Fellowships', amount: 'Varies', deadline: 'Auto', chance: 'Medium', description: 'Awarded at admission.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$110,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['Prodigy covers Anderson.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'LA.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '40', name: 'University of Michigan, Ann Arbor (UMich)', country: 'USA', city: 'Ann Arbor, MI',
    ranking: 23, acceptanceRate: 18, tuition: 54000,
    courses: ['Automotive Engineering', 'Computer Science', 'Business (Ross)', 'Data Science'],
    image: '/images/universities/university-of-michigan-ann-arbor-umich.webp',
    photoCredit: {
      author: 'Jha4ceb',
      source: 'https://commons.wikimedia.org/wiki/File:A_picture_of_the_University_of_Michigan_campus_in_Ann_Arbor,_Michigan,_USA.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'The premier public university in the Midwest. Outstanding engineering and business schools, famous for its massive global alumni network and college town atmosphere.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'umich-auto-1', name: 'M.S.E. in Automotive Engineering', category: 'Engineering', tuition: 54000, duration: '1.5-2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Rackham Graduate School',
            portalUrl: 'https://rackham.umich.edu/',
            applicationFee: '$90',
            deadlines: [
              { intake: 'Fall Semester', date: 'January 15' }
            ],
            steps: [
              { step: 1, title: 'Apply via Rackham', description: 'UMich uses the Rackham Graduate School portal for almost all engineering programs.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Mechanical/Electrical background', isMandatory: true },
            { name: 'GRE', notes: 'Highly recommended', isMandatory: false },
            { name: 'Academic Statement of Purpose', notes: 'Focus on research and career goals', isMandatory: true },
            { name: 'Personal Statement', notes: 'Focus on diversity and overcoming adversity', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 84 (100+ preferred)', isMandatory: true }
          ],
          scholarships: [
            { name: 'GSI/GSA Positions', amount: 'Full Tuition + Stipend', deadline: 'Post-Admission', chance: 'Medium', description: 'Graduate Student Instructor (GSI) positions provide a full tuition waiver and a generous stipend. They are highly competitive but attainable.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$80,000 for the first year (Out-of-state tuition + Living)',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Provide bank statements to Rackham to get the I-20.' }
            ],
            tips: ['Michigan\'s automotive and tech industry connections make proving the ROI of this degree very easy to the Visa Officer.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Ann Arbor is the quintessential college town. Housing is expensive right near central campus ($1,000+), but cheaper options exist on the North Campus where most engineering classes are held.',
            insurance: 'GradCare (if you get a GSI position) is incredible. Otherwise, mandatory student insurance.',
            residencePermit: 'F-1 status. Direct pipeline to the Detroit automotive industry (Ford, GM) for OPT.'
          }
        }
      }
,
      {
        id: 'umich-bba-1', name: 'B.B.A. (Ross)', category: 'Business', tuition: 58000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://michiganross.umich.edu/', applicationFee: '$75', deadlines: [{ intake: 'Fall', date: 'Feb 1' }], steps: [{ step: 1, title: 'Apply', description: 'Preferred admit.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'Out-of-state public.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$80,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Ann Arbor.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'umich-mba-1', name: 'MBA (Ross)', category: 'Business', tuition: 75000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Ross Portal', portalUrl: 'https://michiganross.umich.edu/', applicationFee: '$200', deadlines: [{ intake: 'Fall', date: 'Jan 10' }], steps: [{ step: 1, title: 'Apply', description: 'Highly competitive' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'GMAT', notes: '720+', isMandatory: true }],
          scholarships: [{ name: 'Fellowships', amount: 'Varies', deadline: 'Auto', chance: 'Medium', description: 'Merit based.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$105,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['Prodigy accepted.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Ann Arbor.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '41', name: 'University of Texas at Austin (UT Austin)', country: 'USA', city: 'Austin, TX',
    ranking: 43, acceptanceRate: 31, tuition: 20000,
    courses: ['Computer Science', 'Petroleum Engineering', 'Business', 'Electrical Engineering'],
    image: '/images/universities/university-of-texas-at-austin-ut-austin.webp',
    photoCredit: {
      author: 'Kurt Kaiser',
      source: 'https://commons.wikimedia.org/wiki/File:University_of_Texas_Main_Building_Tower_3.jpg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    },
    description: 'Located in "Silicon Hills". UT Austin offers Ivy-level tech education at a fraction of the cost. The booming Austin tech scene provides unmatched local job opportunities.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'uta-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 20000, duration: '1.5-2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'ApplyTexas / UT Direct',
            portalUrl: 'https://gradschool.utexas.edu/',
            applicationFee: '$90',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 1' }
            ],
            steps: [
              { step: 1, title: 'The Two-Part Application', description: 'You first apply via ApplyTexas, wait for your UT EID, and then upload documents to the MyStatus portal. Do not wait until the last minute!' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Elite GPA required. Acceptance rate for MS CS is ~5%.', isMandatory: true },
            { name: 'GRE', notes: 'Mandatory', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Must be highly research-oriented', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 79 (but >100 expected)', isMandatory: true }
          ],
          scholarships: [
            { name: 'TA/RA/GRA', amount: 'In-State Tuition + Stipend', deadline: 'Automatic', chance: 'High (if admitted)', description: 'UT Austin admits very few MS CS students, but almost all of them get TA/RA roles which waive out-of-state tuition and pay a living stipend.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$45,000 for the first year (Very low compared to peers)',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Due to the incredibly low tuition, securing an I-20 requires showing much less money than schools in California or the Northeast.' }
            ],
            tips: ['UT Austin\'s low financial requirement makes the visa interview almost entirely about your academic intent rather than your sponsor\'s wallet.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Austin has seen a massive rent surge. Expect to pay $1,000-$1,500/month. West Campus is walking distance but loud and expensive; Riverside or Far West are cheaper.',
            insurance: 'Student Health Insurance Plan (SHIP) is mandatory.',
            residencePermit: 'F-1 status. Direct pipeline to Tesla, Oracle, Apple, and Dell local HQs for OPT.'
          }
        }
      }
,
      {
        id: 'uta-bscs-1', name: 'B.S. in Computer Science', category: 'Computer Science', tuition: 42000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'ApplyTexas', portalUrl: 'https://admissions.utexas.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Dec 1' }], steps: [{ step: 1, title: 'Apply', description: 'Turing Scholars program.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Top 1%', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'Public uni.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$65,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Austin is expensive.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'uta-mba-1', name: 'MBA (McCombs)', category: 'Business', tuition: 58000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'McCombs', portalUrl: 'https://www.mccombs.utexas.edu/', applicationFee: '$200', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Tech focus' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'GMAT', notes: '700+', isMandatory: true }],
          scholarships: [{ name: 'Fellowships', amount: 'Varies', deadline: 'Auto', chance: 'Medium', description: 'Merit based.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$85,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Prodigy covers McCombs.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Austin.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '42', name: 'New York University (NYU)', country: 'USA', city: 'New York, NY',
    ranking: 39, acceptanceRate: 12, tuition: 60000,
    courses: ['Business (Stern)', 'Data Science', 'Film (Tisch)', 'Computer Science'],
    image: '/images/universities/new-york-university-nyu.webp',
    photoCredit: {
      author: 'Jonathan71',
      source: 'https://commons.wikimedia.org/wiki/File:NYU07.JPG',
      license: 'CC BY-SA 2.5',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
    },
    description: 'An elite global university located in the heart of Manhattan. Offers unmatched access to Wall Street, media, and tech, but comes with an incredibly high price tag.',
    hasScholarship: true, rating: 4.6,
    programs: [
      {
        id: 'nyu-ds-1', name: 'M.S. in Data Science', category: 'Data Science', tuition: 60000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'NYU CDS Admissions',
            portalUrl: 'https://cds.nyu.edu/',
            applicationFee: '$130',
            deadlines: [
              { intake: 'Fall Semester', date: 'January 22' }
            ],
            steps: [
              { step: 1, title: 'Center for Data Science', description: 'Apply directly through the CDS portal. The program is heavily math-focused, not just basic coding.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Must show Calculus, Linear Algebra, and Probability', isMandatory: true },
            { name: 'GRE', notes: 'Required', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Focus on machine learning research/application', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 100', isMandatory: true }
          ],
          scholarships: [
            { name: 'CDS Fellowships', amount: 'Partial to Full Tuition', deadline: 'Automatic', chance: 'Low', description: 'Extremely competitive. Most MS students pay out of pocket or via loans.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$92,000 for the first year (Tuition + NYC Living)',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'NYC requires showing massive liquid assets to secure the I-20.' }
            ],
            tips: ['Visa officers know NYU is a "rich kid" school. If your sponsor is not visibly wealthy or if you lack an ironclad US-approved education loan, expect heavy scrutiny on your intent and finances.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'NYU has no enclosed campus; the city is the campus. Rents near Washington Square Park are astronomical ($2,000+ for a room). Commuting from Brooklyn (e.g., Bushwick or Bed-Stuy) or Queens is standard.',
            insurance: 'NYU Student Health Insurance is mandatory.',
            residencePermit: 'F-1 status. STEM eligible.'
          }
        }
      }
,
      {
        id: 'nyu-bsb-1', name: 'B.S. in Business (Stern)', category: 'Business', tuition: 62000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://www.nyu.edu/', applicationFee: '$80', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Wall Street pipeline' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Minimal Aid', amount: 'Low', deadline: 'Auto', chance: 'Low', description: 'NYU is notoriously stingy.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$95,000', steps: [{ step: 1, title: 'Proof', description: 'Must have cash' }], tips: ['NYC living proof required.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Manhattan is brutal.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'nyu-mba-1', name: 'MBA (Stern)', category: 'Business', tuition: 82000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Stern', portalUrl: 'https://www.stern.nyu.edu/', applicationFee: '$250', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Finance heavy' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'GMAT', notes: '720+ avg', isMandatory: true }],
          scholarships: [{ name: 'Stern Scholarships', amount: 'Partial', deadline: 'Auto', chance: 'Medium', description: 'Merit based.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$120,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters accepted' }], tips: ['Prodigy accepted.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'NYC.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      }
    ]
  },
  {
    id: '43', name: 'University of Southern California (USC)', country: 'USA', city: 'Los Angeles, CA',
    ranking: 28, acceptanceRate: 13, tuition: 63000,
    courses: ['Computer Science', 'Electrical Engineering', 'Cinematic Arts', 'Business'],
    image: '/images/universities/university-of-southern-california-usc.webp',
    photoCredit: {
      author: 'Bobak Ha\'Eri',
      source: 'https://commons.wikimedia.org/wiki/File:052607-016-BovardHall-USC.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    },
    description: 'A prestigious private university in LA known for its incredibly tight-knit alumni network (The Trojan Family) and massive international student population.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'usc-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 63000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'USC Viterbi Admissions',
            portalUrl: 'https://viterbigradadmission.usc.edu/',
            applicationFee: '$90',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 15 (for Scholarships)' }
            ],
            steps: [
              { step: 1, title: 'Viterbi School of Engineering', description: 'USC has a massive MS CS program with many specializations (Data Science, AI, Software Engineering).' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'High GPA required. USC is notoriously GPA-centric.', isMandatory: true },
            { name: 'GRE', notes: 'Often waived post-COVID, check portal', isMandatory: false },
            { name: 'Resume', notes: 'Highlight tech internships', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 90', isMandatory: true }
          ],
          scholarships: [
            { name: 'Viterbi Dean\'s Scholarship', amount: 'Partial Tuition', deadline: 'December 15', chance: 'Low', description: 'Must apply by the early deadline. Generally, USC MS programs are cash cows with minimal funding.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$90,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Submit bank statements to issue the I-20.' }
            ],
            tips: ['USC is famous internationally. Having an education loan from a reputable bank makes the visa process very straightforward.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'The area directly around USC (South LA) can be unsafe at night. Most grad students live in the DPS patrol zone or commute from Downtown LA (DTLA) or Culver City.',
            insurance: 'USC Student Health Insurance is mandatory.',
            residencePermit: 'F-1 status. Direct pipeline to Silicon Beach and Bay Area tech jobs.'
          }
        }
      }
,
      {
        id: 'usc-bsbus-1', name: 'B.S. in Business Administration', category: 'Business', tuition: 66000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://admission.usc.edu/', applicationFee: '$85', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Marshall School of Business' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Merit Scholarships', amount: 'Half/Full', deadline: 'Dec 1', chance: 'Low', description: 'Must apply by Dec 1.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$95,000', steps: [{ step: 1, title: 'Proof', description: 'Bank statements' }], tips: ['USC gives rapid I-20s.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'DPS patrol zone.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'usc-msds-1', name: 'M.S. in Data Science', category: 'Data Science', tuition: 65000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Viterbi Portal', portalUrl: 'https://viterbigradadmission.usc.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Very large cohort' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'High GPA', isMandatory: true }, { name: 'GRE', notes: 'Check portal', isMandatory: false }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'Cash cow program.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$95,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters accepted' }], tips: ['Prodigy covers USC.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'DTLA or near campus.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  
  {
    id: '45', name: 'University of Illinois Urbana-Champaign (UIUC)', country: 'USA', city: 'Urbana-Champaign, IL',
    ranking: 35, acceptanceRate: 44, tuition: 36000,
    courses: ['Computer Science', 'Civil Engineering', 'Electrical Engineering', 'Accounting'],
    image: '/images/universities/university-of-illinois-urbana-champaign-uiuc.webp',
    photoCredit: {
      author: 'Daniel Schwen',
      source: 'https://commons.wikimedia.org/wiki/File:UIUC_Illini_Union_and_Main_Quad.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'A colossal public research university in the Midwest. Its Computer Science and Engineering programs are constantly ranked in the top 5 globally.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'uiuc-cs-1', name: 'Master of Computer Science (MCS)', category: 'Computer Science', tuition: 36000, duration: '1.5 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UIUC Grad College',
            portalUrl: 'https://grad.illinois.edu/',
            applicationFee: '$90',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'MCS vs MSCS', description: 'The MCS is a professional, non-thesis degree (no funding). The MSCS is a research, thesis degree (fully funded). Choose based on whether you want industry or a PhD.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Elite GPA required for CS', isMandatory: true },
            { name: 'GRE', notes: 'Optional but recommended', isMandatory: false },
            { name: 'Statement of Purpose', notes: 'Focus on software engineering skills for MCS', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 103 (very strict)', isMandatory: true }
          ],
          scholarships: [
            { name: 'Research Assistantships (RA)', amount: 'Full Tuition + Stipend', deadline: 'Automatic for MSCS', chance: 'Zero for MCS', description: 'If you apply for the professional MCS, you are explicitly barred from getting tuition-waiving TA/RA positions. You must pay out of pocket.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$60,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Show $60k to secure the I-20.' }
            ],
            tips: ['Because it is a highly ranked STEM degree, the visa interview is usually smooth, provided your finances are solid.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'Urbana-Champaign is incredibly cheap compared to the coasts. You can rent a nice apartment for $600-$800/month.',
            insurance: 'UIUC Student Health Insurance is mandatory.',
            residencePermit: 'F-1 status. Direct pipeline to Chicago trading firms (Jane Street, Optiver) and West Coast Big Tech.'
          }
        }
      }
,
      {
        id: 'uiuc-bscs-1', name: 'B.S. in Computer Science (Grainger)', category: 'Computer Science', tuition: 40000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'myIllini', portalUrl: 'https://admissions.illinois.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Jan 5' }], steps: [{ step: 1, title: 'Apply', description: 'Direct admit to CS is incredibly hard.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'No aid.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$60,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Urbana-Champaign.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'uiuc-msce-1', name: 'M.S. in Civil Engineering', category: 'Engineering', tuition: 38000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UIUC Grad', portalUrl: 'https://cee.illinois.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Jan 1' }], steps: [{ step: 1, title: 'Apply', description: '#1 Civil Engineering in US.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'GRE', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'RA/TA', amount: 'Full Tuition + Stipend', deadline: 'Auto', chance: 'High', description: 'Excellent funding.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$55,000', steps: [{ step: 1, title: 'Proof', description: 'Standard' }], tips: ['If funded, visa is easy.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Champaign.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '46', name: 'Texas A&M University (TAMU)', country: 'USA', city: 'College Station, TX',
    ranking: 47, acceptanceRate: 62, tuition: 23000,
    courses: ['Petroleum Engineering', 'Mechanical Engineering', 'Agriculture', 'Computer Science'],
    image: '/images/universities/texas-a-m-university-tamu.webp',
    photoCredit: {
      author: 'Srujan1001',
      source: 'https://commons.wikimedia.org/wiki/File:TAMU_Academic_Building.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'A massive public university in Texas known for its fierce "Aggie" pride, massive alumni network, and top-tier engineering programs at a very low cost.',
    hasScholarship: true, rating: 4.7,
    programs: [
      {
        id: 'tamu-mech-1', name: 'M.S. in Mechanical Engineering', category: 'Engineering', tuition: 23000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'EngineeringCAS',
            portalUrl: 'https://engineeringcas.liaisoncas.org/',
            applicationFee: '$148 (incl. EngineeringCAS fee)',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'EngineeringCAS Portal', description: 'TAMU uses a centralized portal for engineering which is notoriously clunky. Start early!' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Min 3.0 GPA', isMandatory: true },
            { name: 'GRE', notes: 'Mandatory', isMandatory: true },
            { name: '3 Letters of Recommendation', notes: 'Academic preferred', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 80', isMandatory: true }
          ],
          scholarships: [
            { name: 'Non-Resident Tuition Waiver', amount: '~$10,000/year', deadline: 'Automatic', chance: 'High', description: 'If you receive ANY competitive university scholarship of at least $1,000, TAMU automatically waives your out-of-state tuition, making the degree incredibly cheap.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$45,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Show $45k to secure the I-20.' }
            ],
            tips: ['TAMU is widely respected by visa officers. The low financial requirement makes the interview very low-stress.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'College Station is a pure college town. Housing is extremely cheap ($400-$700/month). You will likely need a car or a bike to get around.',
            insurance: 'TAMU Student Health Insurance is mandatory.',
            residencePermit: 'F-1 status. Aggie Network provides massive job placement across Texas (Houston, Dallas, Austin).'
          }
        }
      }
,
      {
        id: 'tamu-bspe-1', name: 'B.S. in Petroleum Engineering', category: 'Engineering', tuition: 40000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'ApplyTexas', portalUrl: 'https://admissions.tamu.edu/', applicationFee: '$90', deadlines: [{ intake: 'Fall', date: 'Dec 1' }], steps: [{ step: 1, title: 'Apply', description: '#1 PE program globally.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Strong', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Non-Resident Waiver', amount: 'In-State Tuition', deadline: 'Auto', chance: 'Medium', description: 'If you get $1000 competitive scholarship, you get in-state tuition.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$60,000', steps: [{ step: 1, title: 'Proof', description: 'Low cost' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'College Station.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'tamu-mscs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 23000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'EngineeringCAS', portalUrl: 'https://engineeringcas.liaisoncas.org/', applicationFee: '$148', deadlines: [{ intake: 'Fall', date: 'Dec 15' }], steps: [{ step: 1, title: 'Apply', description: 'Clunky portal' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'High GPA', isMandatory: true }, { name: 'GRE', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'TA/RA', amount: 'Full Tuition + Stipend', deadline: 'Post-admit', chance: 'High', description: 'Excellent funding.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$45,000', steps: [{ step: 1, title: 'Proof', description: 'Low cost' }], tips: ['Standard process.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'College Station.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  },
  {
    id: '47', name: 'University of California, San Diego (UCSD)', country: 'USA', city: 'La Jolla, CA',
    ranking: 20, acceptanceRate: 24, tuition: 34000,
    courses: ['Bioengineering', 'Computer Science', 'Cognitive Science', 'Oceanography'],
    image: '/images/universities/university-of-california-san-diego-ucsd.webp',
    photoCredit: {
      author: 'Alex Hansen',
      source: 'https://commons.wikimedia.org/wiki/File:Price_Center,_UCSD.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
    description: 'Located in sunny La Jolla right by the beach. UCSD is a global powerhouse for STEM, particularly Bioengineering, CS, and AI.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'ucsd-cs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 34000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UCSD Grad Admissions',
            portalUrl: 'https://grad.ucsd.edu/',
            applicationFee: '$140 (International)',
            deadlines: [
              { intake: 'Fall Semester', date: 'December 15' }
            ],
            steps: [
              { step: 1, title: 'Apply to Jacobs School', description: 'Admissions are incredibly competitive due to the San Diego tech boom.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Transcript', notes: 'Elite GPA required', isMandatory: true },
            { name: 'GRE', notes: 'Usually required for Engineering', isMandatory: true },
            { name: 'Statement of Purpose', notes: 'Focus on research alignment', isMandatory: true },
            { name: 'English Certificate', notes: 'TOEFL > 85', isMandatory: true }
          ],
          scholarships: [
            { name: 'Teaching Assistantships (TA)', amount: 'Partial Tuition + Stipend', deadline: 'Post-Admission', chance: 'Medium', description: 'Like UCLA, TAs get substantial fee remissions. However, UCSD requires a very high English proficiency to qualify for TA roles.' }
          ],
          visaProcess: {
            cost: '$185 + $350 (SEVIS)',
            processingTime: '2 - 8 weeks',
            financialProofRequired: '~$65,000 for the first year',
            steps: [
              { step: 1, title: 'Financial Proof', description: 'Show $65k to secure the I-20.' }
            ],
            tips: ['Ensure your financial sponsor can convincingly explain how they will fund the high cost of living in Southern California.'],
            embassyLink: 'https://ceac.state.gov/genniv/'
          },
          postArrival: {
            housingTips: 'La Jolla is extremely expensive. Most grad students live in the UTC area or further south in Clairemont/Convoy to find rent under $1,200/month.',
            insurance: 'UCSHIP is mandatory.',
            residencePermit: 'F-1 status. Direct pipeline to Qualcomm (HQ is in San Diego) and massive biotech firms.'
          }
        }
      }
,
      {
        id: 'ucsd-bsbio-1', name: 'B.S. in Bioengineering', category: 'Engineering', tuition: 45000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UC Application', portalUrl: 'https://apply.universityofcalifornia.edu/', applicationFee: '$95', deadlines: [{ intake: 'Fall', date: 'Nov 30' }], steps: [{ step: 1, title: 'Apply', description: 'Top 5 globally for BioE.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'PIQs', notes: 'Crucial', isMandatory: true }],
          scholarships: [{ name: 'None', amount: '0', deadline: 'N/A', chance: 'Zero', description: 'No aid for international undergrads.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$75,000', steps: [{ step: 1, title: 'Proof', description: 'Cash proof' }], tips: ['Standard UC.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'La Jolla.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'ucsd-msds-1', name: 'M.S. in Data Science', category: 'Data Science', tuition: 38000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'UCSD Grad', portalUrl: 'https://datascience.ucsd.edu/', applicationFee: '$140', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'Housed in Halıcıoğlu Institute.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'High GPA', isMandatory: true }, { name: 'GRE', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'TA/RA', amount: 'Partial', deadline: 'Post-admit', chance: 'Medium', description: 'Requires high TOEFL speaking.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$70,000', steps: [{ step: 1, title: 'Proof', description: 'Loan letters' }], tips: ['Prodigy covers UCSD.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'UTC Area.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }
    ]
  }
,

  {
    id: 'purdue', name: 'Purdue University', country: 'USA', city: 'West Lafayette, IN',
    ranking: 43, acceptanceRate: 53, tuition: 31000,
    courses: ['Engineering', 'Computer Science', 'Business', 'Aviation', 'Agriculture', 'Science'],
    image: '/images/universities/purdue-university.webp',
    photoCredit: {
      author: 'Abhijitsathe',
      source: 'https://commons.wikimedia.org/wiki/File:2816_px_-_University_Hall_Purdue_University_Fall_2006.JPG',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
    },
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
            tips: ['If your research involves AI, Cryptography, or Cybersecurity, be prepared for administrative processing (221g). Carry your advisor\'s letter and detailed resume.']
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

,

  {
    id: 'eth-zurich', name: 'ETH Zurich', country: 'Switzerland', city: 'Zurich',
    ranking: 7, acceptanceRate: 27, tuition: 1500,
    courses: ['Computer Science', 'Data Science', 'Robotics', 'Mechanical Engineering', 'Architecture', 'Physics'],
    image: '/images/universities/eth-zurich.webp',
    photoCredit: {
      author: 'Roland zh',
      source: 'https://commons.wikimedia.org/wiki/File:ETH_Z%C3%BCrich_-_Hauptgeb%C3%A4ude_-_Unispital_2012-07-30_07-57-03_ShiftN.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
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
    image: '/images/universities/epfl-ecole-polytechnique-federale-de-lausanne.webp',
    photoCredit: {
      author: 'Mediacom EPFL',
      source: 'https://commons.wikimedia.org/wiki/File:EPFL_campus_2017.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
,
  {
    id: 'tcd-01', name: 'Trinity College Dublin (TCD)', country: 'Ireland', city: 'Dublin',
    ranking: 81, acceptanceRate: 33, tuition: 25500,
    courses: ['Computer Science', 'Data Science', 'AI', 'Business', 'Law'],
    image: '/images/trinity-college.webp',
    photoCredit: {
      author: 'Berthold Werner',
      source: 'https://commons.wikimedia.org/wiki/File:Dublin_Trinity_College_BW_2025-09-09_12-34-38_stitch.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'Ireland\'s most prestigious and historic university, located in the heart of Dublin. A global hub for research and the alma mater of Oscar Wilde and Samuel Beckett.',
    hasScholarship: true, rating: 4.8,
    programs: [
      {
        id: 'tcd-msc-cs', name: 'MSc Computer Science', category: 'Science', tuition: 25500, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'TCD my.tcd.ie Portal',
            portalUrl: 'https://my.tcd.ie/',
            applicationFee: '€55',
            deadlines: [
              { intake: 'Autumn', date: 'June 30' }
            ],
            steps: [
              { step: 1, title: 'Check Entry Requirements', description: 'TCD places a massive emphasis on your undergraduate prestige and strict academic grades.', crucialTip: 'Apply extremely early (November/December). TCD operates on rolling admissions, and popular courses like CS fill up by February.' },
              { step: 2, title: 'Submit Online App', description: 'Upload all documents to the TCD portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: 'First Class Honours required', isMandatory: true },
            { name: '2 Academic References', notes: 'Must be from professors', isMandatory: true },
            { name: 'Statement of Purpose', notes: '500 words', isMandatory: true }
          ],
          scholarships: [
            { name: 'Global Excellence Postgraduate Scholarship', amount: '€2,000 to €5,000', deadline: 'May 1', chance: 'Very Competitive', description: 'Merit-Based' },
            { name: 'Government of Ireland (GOI-IES)', amount: '€10,000 + Full Tuition', deadline: 'March 13', chance: 'Low', description: 'Requires a separate HEA application after receiving your TCD offer.' }
          ],
          visaProcess: {
            cost: '€60',
            processingTime: '4-8 weeks',
            financialProofRequired: '€10,000',
            steps: [
              { step: 1, title: 'Pay Minimum 50% Tuition', description: 'To apply for the Irish Study Visa, you MUST pay at least 50% of your tuition fees upfront to TCD. TCD will then issue an Electronic Fee Receipt (EFT).' },
              { step: 2, title: 'Submit AVATS Application', description: 'Apply via the Irish Naturalisation and Immigration Service (INIS) AVATS portal. VFS Global handles biometrics in many countries.' }
            ],
            tips: ['The Irish government requires you to show €10,000 in your bank account, held for at least 6 months, OR an approved education loan.']
          },
          postArrival: {
            housingTips: 'Dublin has a severe housing crisis. Do NOT arrive without securing accommodation. Look at TCD Graduate housing, Yugo, or aparto.',
            insurance: 'VHI or Irish Life.',
            residencePermit: 'Within 90 days of arriving, you must register for your Irish Residence Permit (IRP) in Dublin (costs €300).'
          }
        }
      }
    ]
  },
  {
    id: 'ucd-01', name: 'University College Dublin (UCD)', country: 'Ireland', city: 'Dublin',
    ranking: 171, acceptanceRate: 40, tuition: 27720,
    courses: ['Finance', 'Business', 'Quantitative', 'Engineering'],
    image: '/images/universities/university-college-dublin-ucd.webp',
    photoCredit: {
      author: 'Leandro Neumann Ciuffo',
      source: 'https://commons.wikimedia.org/wiki/File:University_College_Dublin_Campus_Photo1.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
    description: 'Ireland\'s Global University. UCD has the largest international student population in Ireland and is known for its sprawling modern campus and strong business/engineering ties.',
    hasScholarship: true, rating: 4.6,
    programs: [
      {
        id: 'ucd-msc-fin', name: 'MSc Finance (Smurfit)', category: 'Business', tuition: 27720, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UCD Applications Portal',
            portalUrl: 'https://www.ucd.ie/global/apply/',
            applicationFee: '€60',
            deadlines: [
              { intake: 'Autumn', date: 'July 15' }
            ],
            steps: [
              { step: 1, title: 'Check Profile', description: 'Smurfit is highly competitive. For Finance, strong quantitative grades in your undergrad are mandatory.', crucialTip: 'UCD responds very quickly (often within 2-3 weeks) if you apply early in the cycle.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: '2:1 Honours or higher', isMandatory: true },
            { name: '2 References', notes: 'Academic/Professional', isMandatory: true },
            { name: 'CV', notes: 'Max 2 pages', isMandatory: true }
          ],
          scholarships: [
            { name: 'UCD Global Excellence Scholarship', amount: '50% or 100% Tuition Waiver', deadline: 'Feb 28', chance: 'Competitive', description: 'Requires a separate, stellar motivation video/essay.' }
          ],
          visaProcess: {
            cost: '€60',
            processingTime: '4-8 weeks',
            financialProofRequired: '€10,000',
            steps: [
              { step: 1, title: 'Pay the €500 Deposit + 50% Tuition', description: 'Secure your seat at Smurfit with a deposit, then pay 50% of the tuition to meet visa rules.' }
            ],
            tips: ['UCD strongly recommends buying Irish health insurance (like VHI or Irish Life) before applying for the visa.']
          },
          postArrival: {
            housingTips: 'UCD has a massive on-campus residence, but you must apply the SECOND the portal opens (usually May).',
            insurance: 'VHI or Irish Life.',
            residencePermit: 'Stamp 1G provides 2 years of post-study work rights, giving you ample time to secure a sponsor for a Critical Skills Permit in Dublin\'s financial hub.'
          }
        }
      }
    ]
  },
  {
    id: 'galway-01', name: 'University of Galway', country: 'Ireland', city: 'Galway',
    ranking: 289, acceptanceRate: 50, tuition: 18500,
    courses: ['MedTech', 'Biomedical', 'Engineering', 'Science'],
    image: '/images/universities/university-of-galway.webp',
    photoCredit: {
      author: 'Martie Swart',
      source: 'https://commons.wikimedia.org/wiki/File:National_University_of_Galway,_Ireland.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
    description: 'Located in the cultural heart of Ireland, Galway is renowned for its MedTech industry connections, vibrant student life, and more affordable living costs compared to Dublin.',
    hasScholarship: true, rating: 4.5,
    programs: [
      {
        id: 'galway-msc-medtech', name: 'MSc Biomedical Science (MedTech)', category: 'Engineering', tuition: 18500, duration: '1 Year', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'Galway CRM Portal',
            portalUrl: 'https://www.universityofgalway.ie/apply/',
            applicationFee: '€35',
            deadlines: [
              { intake: 'Autumn', date: 'July 31' }
            ],
            steps: [
              { step: 1, title: 'Submit Application', description: 'Apply via the CRM portal.', crucialTip: 'Galway is one of the world\'s top 5 MedTech hubs (Boston Scientific, Medtronic are here). Mentioning an intention to stay and work in Galway\'s MedTech sector boosts your application.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', notes: '2:2 Honours or higher', isMandatory: true },
            { name: 'Personal Statement', notes: 'Highlight MedTech focus', isMandatory: true }
          ],
          scholarships: [
            { name: 'Global Achievement Scholarship', amount: '€2,000', deadline: 'No strict deadline', chance: 'High', description: 'Automatic deduction from tuition for non-EU students who meet the academic entry requirements.' },
            { name: 'Excellence Scholarship', amount: '€5,000', deadline: 'March 31', chance: 'Competitive', description: 'Requires a separate application.' }
          ],
          visaProcess: {
            cost: '€60',
            processingTime: '4-8 weeks',
            financialProofRequired: '€10,000',
            steps: [
              { step: 1, title: 'AVATS Visa Application', description: 'Apply via the Irish INIS portal.' }
            ],
            tips: ['Ensure your €10,000 financial proof is airtight.']
          },
          postArrival: {
            housingTips: 'Galway is cheaper than Dublin, but housing is still very scarce. Rent is around €600-€900. Use Studentpad or Daft.ie.',
            insurance: 'Standard Irish student health insurance.',
            residencePermit: 'Stamp 1G (2 years). Most Biomedical graduates transition directly into roles at Medtronic or Boston Scientific right there in Galway.'
          }
        }
      }
    ]
  }
,
  {
    id: 'catania', name: 'University of Catania', country: 'Italy', city: 'Catania',
    ranking: 800, acceptanceRate: 40, tuition: 1500,
    courses: ['Engineering', 'Medicine', 'Physics', 'Humanities', 'Global Politics'],
    image: '/images/universities/university-of-catania.webp',
    photoCredit: {
      author: 'Berthold Werner',
      source: 'https://commons.wikimedia.org/wiki/File:Catania_BW_2012-10-06_11-26-20.JPG',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
    description: 'The oldest university in Sicily, founded in 1434. Very affordable tuition and an increasing number of English-taught masters programs.',
    hasScholarship: true, rating: 4.1,
    programs: [
      {
        id: 'catania-eng-1', name: 'M.Sc. Electrical Engineering', category: 'Engineering', tuition: 1000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UniCt Application Portal',
            portalUrl: 'https://www.unict.it/en/',
            applicationFee: '€10',
            deadlines: [
              { intake: 'Autumn', date: 'March to May' }
            ],
            steps: [
              { step: 1, title: 'Submit Application', description: 'Apply via the university portal.' },
              { step: 2, title: 'Interview', description: 'Potential online interview to assess background.', crucialTip: 'Make sure your background matches strictly.' },
              { step: 3, title: 'Universitaly', description: 'Mandatory pre-enrollment for non-EU students.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Degree', notes: 'In a related engineering field', isMandatory: true },
            { name: 'English Certificate', notes: 'B2 Level (IELTS 5.5+)', isMandatory: true },
            { name: 'Passport', notes: 'Valid ID', isMandatory: true },
            { name: 'CV & Motivation', notes: 'Standard requirement', isMandatory: true }
          ],
          scholarships: [
            { name: 'ERSU Scholarship', amount: 'Free accommodation & meals + stipend', deadline: 'August', chance: 'High (Income-based)', description: 'Regional scholarship in Sicily.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4 - 8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Pre-enrollment', description: 'Universitaly' },
              { step: 2, title: 'DOV/CIMEA', description: 'Degree equivalency' },
              { step: 3, title: 'Visa Application', description: 'Submit at VFS' }
            ],
            tips: ['Sicily is very affordable, but the consulate still requires the standard €6079.45 minimum proof of funds.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Rent in Catania is incredibly cheap (often €200-€300/month for a room). Check Facebook groups but beware of scams.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'Permesso di soggiorno within 8 days.'
          }
        }
      },
      {
        id: 'catania-pol-1', name: 'M.Sc. Global Politics and Euro-Mediterranean Relations', category: 'Humanities', tuition: 1500, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: {
            portalName: 'UniCt Application Portal',
            portalUrl: 'https://www.unict.it/en/',
            applicationFee: '€10',
            deadlines: [
              { intake: 'Autumn', date: 'March to May' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Upload all transcripts.' },
              { step: 2, title: 'Universitaly', description: 'Pre-enrollment.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor Degree', notes: 'Political Science, Law, History', isMandatory: true },
            { name: 'English Certificate', notes: 'B2 Level', isMandatory: true },
            { name: 'CV & Motivation', notes: 'Highlight interest in Mediterranean politics', isMandatory: true }
          ],
          scholarships: [
            { name: 'ERSU', amount: 'Stipend + Housing', deadline: 'August', chance: 'High', description: 'Income-based aid.' }
          ],
          visaProcess: {
            cost: '€50',
            processingTime: '4-8 weeks',
            financialProofRequired: '€6,079.45',
            steps: [
              { step: 1, title: 'Universitaly', description: 'Clearance' },
              { step: 2, title: 'Visa', description: 'Submission' }
            ],
            tips: ['Demonstrate strong motivations for studying the Mediterranean region.'],
            embassyLink: 'https://visa.vfsglobal.com/'
          },
          postArrival: {
            housingTips: 'Look near the historic center.',
            insurance: 'Poste Italiane (€150).',
            residencePermit: 'File within 8 days.'
          }
        }
      }
    ]
  }
,
  {
    id: 'ubc-ca',
    name: 'University of British Columbia',
    country: 'Canada',
    city: 'Vancouver',
    ranking: 34,
    acceptanceRate: 52,
    tuition: 45000,
    courses: ['Computer Science', 'Data Science', 'Business', 'Engineering'],
    image: '/images/universities/university-of-british-columbia.webp',
    photoCredit: {
      author: 'CjayD',
      source: 'https://commons.wikimedia.org/wiki/File:Irving_K._Barber_Library.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
    description: 'A global center for research and teaching, consistently ranked among the top 40 universities in the world. Located in Vancouver, Canada\'s tech hub.',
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
            { name: 'International Tuition Award', amount: '$3,200/year', chance: 'Guaranteed', description: 'Automatically given to all international students in research-based master\'s programs.' }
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
              'The new IRCC cap rules require a PAL (Provincial Attestation Letter). Master\'s and PhD students are exempt, but check IRCC updates frequently.',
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
    image: '/images/universities/university-of-waterloo.webp',
    photoCredit: {
      author: 'JFVoll',
      source: 'https://commons.wikimedia.org/wiki/File:University_of_Waterloo_(Waterloo_Campus)_-_Waterloo,_Ontario.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
              { step: 3, title: 'Quest Portal', description: 'Upload supporting documents via Waterloo\'s Quest system.' }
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
            { name: 'International Master\'s Award of Excellence', amount: '$2,500/term', chance: 'Medium', description: 'Valued at up to $12,500 over 5 terms.' }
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
              'Waterloo\'s co-op requires a Co-op Work Permit. Apply for your Study Permit AND Co-op Work Permit simultaneously using your LOA which states co-op is mandatory.'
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
    image: '/images/universities/mcgill-university.webp',
    photoCredit: {
      author: 'D. Benjamin Miller',
      source: 'https://commons.wikimedia.org/wiki/File:Arts_Building,_McGill_University,_Aug_31_2022.jpg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    },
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
              { step: 1, title: 'Apply for CAQ', description: 'Crucial step! You cannot study in Quebec without a Certificat d\'acceptation du Québec (CAQ). Apply immediately upon offer.' },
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
  }
,
  {
    id: 'ualberta-ca',
    name: 'University of Alberta',
    country: 'Canada',
    city: 'Edmonton',
    ranking: 111,
    acceptanceRate: 58,
    tuition: 30000,
    courses: ['Engineering', 'Computer Science', 'Business', 'Nursing'],
    image: '/images/universities/university-of-alberta.webp',
    photoCredit: {
      author: 'WinterforceMedia (WinterE229)',
      source: 'https://commons.wikimedia.org/wiki/File:Convocation_Hall_University_of_Alberta_Edmonton_Alberta_Canada_02.jpg',
      license: 'Public domain',
    },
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
            { name: 'UAlberta Master\'s Entrance Scholarship', amount: '$17,500', chance: 'Medium', description: 'Stipend for incoming students with excellent academic records.' },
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
    image: '/images/universities/university-of-calgary.webp',
    photoCredit: {
      author: 'Jgcab',
      source: 'https://commons.wikimedia.org/wiki/File:Taylor-Institute-east-exterior-schulich.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'Located in Canada\'s energy capital, UCalgary is a young, dynamic university with incredibly strong ties to industry and a high graduate employment rate.',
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
            { name: 'Eyes High International Doctoral/Master\'s Scholarship', amount: 'Up to $12,000', chance: 'Low', description: 'Highly competitive, for top-tier research students.' }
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
    image: '/images/universities/western-university.webp',
    photoCredit: {
      author: 'R.schneider101',
      source: 'https://commons.wikimedia.org/wiki/File:University_College,_Western_University.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
    image: '/images/universities/simon-fraser-university.webp',
    photoCredit: {
      author: 'kirsten',
      source: 'https://commons.wikimedia.org/wiki/File:Academic_quad_at_sfu.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    },
    description: 'Consistently ranked as Canada\'s top comprehensive university. Known for its strong co-op programs and stunning campus atop Burnaby Mountain.',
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
            { name: 'Graduate Dean\'s Entrance Scholarship', amount: '$21,000/yr', chance: 'Low', description: 'For exceptionally highly qualified incoming students.' }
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
              'BC is actively managing PAL allocations. Keep close communication with SFU\'s International Services for Students (ISS) regarding your PAL status.'
            ]
          }
        }
      }
    ]
  }
,
  {
    id: 'uottawa-ca',
    name: 'University of Ottawa',
    country: 'Canada',
    city: 'Ottawa',
    ranking: 203,
    acceptanceRate: 42,
    tuition: 36000,
    courses: ['Computer Science', 'Public Policy', 'Engineering', 'Law'],
    image: '/images/universities/university-of-ottawa.webp',
    photoCredit: {
      author: 'RobCA',
      source: 'https://commons.wikimedia.org/wiki/File:UOttawa-Tabaret_Hall-2008-05-05.jpg',
      license: 'Public domain',
    },
    description: 'The largest bilingual (English-French) university in the world, located in Canada\'s capital. Unbeatable for government co-ops and tech jobs in "Silicon Valley North" (Kanata).',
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
    name: 'Queen\'s University',
    country: 'Canada',
    city: 'Kingston',
    ranking: 209,
    acceptanceRate: 42,
    tuition: 38000,
    courses: ['Business (Smith)', 'Engineering', 'Health Sciences'],
    image: '/images/universities/queen-s-university.webp',
    photoCredit: {
      author: 'GreenCommons',
      source: 'https://commons.wikimedia.org/wiki/File:Queen%27sDouglas.JPG',
      license: 'Public domain',
    },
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
              'Business programs at Queen\'s are extremely fast-paced. Secure housing in Kingston (which has a very low vacancy rate) before your visa even arrives.'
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
    image: '/images/universities/dalhousie-university.webp',
    photoCredit: {
      author: 'mricon',
      source: 'https://commons.wikimedia.org/wiki/File:Henri_Hicks_Building,_Dalhousie_University.jpg',
      license: 'CC BY-SA 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0',
    },
    description: 'The premier research university of Atlantic Canada. Located in the beautiful coastal city of Halifax, it\'s famous for ocean research and a growing tech sector.',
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
    image: '/images/universities/university-of-victoria.webp',
    photoCredit: {
      author: 'Tloren5',
      source: 'https://commons.wikimedia.org/wiki/File:UVic_Clearihue_Building.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
  }
,
  {
    id: 'mcmaster-ca',
    name: 'McMaster University',
    country: 'Canada',
    city: 'Hamilton',
    ranking: 189,
    acceptanceRate: 59,
    tuition: 40000,
    courses: ['Medicine', 'Health Sciences', 'Engineering', 'Business'],
    image: '/images/universities/mcmaster-university.webp',
    photoCredit: {
      author: 'Jokehoe',
      source: 'https://commons.wikimedia.org/wiki/File:McMaster_University_campus.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'Home to one of the most innovative medical schools in the world and an elite engineering faculty. Located in Hamilton, close to the Greater Toronto Area (GTA).',
    programs: [
      {
        id: 'mcmaster-meng-comp',
        name: 'Master of Engineering in Computing and Software',
        category: 'Engineering',
        language: 'English',
        duration: '16 Months',
        tuition: 38000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'McMaster Mosaic',
            portalUrl: 'https://gs.mcmaster.ca/programs/computing-and-software/',
            applicationFee: '$150 CAD',
            deadlines: [
              { intake: 'Fall', date: 'February 15' }
            ],
            steps: [
              { step: 1, title: 'Review Pre-Requisites', description: 'Requires a B- average over the final two years.' },
              { step: 2, title: 'Online Application', description: 'Submit via Mosaic. Ensure you select the MEng (course-based) and not MASc (thesis-based) unless you have a supervisor.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Include grading scale.' },
            { name: '2 Academic References', isMandatory: true, notes: 'Must be from professors who taught you.' },
            { name: 'Statement of Interest', isMandatory: true, notes: 'Why McMaster, and why this specific stream.' },
            { name: 'IELTS/TOEFL', isMandatory: true, notes: 'IELTS 6.5 (min 5.5 in each section).' }
          ],
          scholarships: [
            { name: 'Graduate Entrance Scholarship', amount: 'Variable', chance: 'Low', description: 'Very limited for MEng students, primarily reserved for MASc/PhD.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'PAL Allocation', description: 'McMaster is heavily affected by Ontario PAL quotas. Monitor your email closely for PAL instructions.' },
              { step: 2, title: 'IRCC Application', description: 'Standard study permit application via IRCC.' }
            ],
            tips: [
              'Do not rely on Hamilton being "cheaper" than Toronto for visa financials. The IRCC still rigidly enforces the $20,635 liquid cash rule regardless of city.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'concordia-ca',
    name: 'Concordia University',
    country: 'Canada',
    city: 'Montreal',
    ranking: 387,
    acceptanceRate: 70,
    tuition: 24000,
    courses: ['Computer Science', 'Software Engineering', 'Fine Arts', 'Business (JMSB)'],
    image: '/images/universities/concordia-university.webp',
    photoCredit: {
      author: 'MTLskyline',
      source: 'https://commons.wikimedia.org/wiki/File:JMSB.jpg',
      license: 'Public domain',
    },
    description: 'A highly accessible, massive English-speaking university in Montreal. Known for excellent practical engineering programs and the John Molson School of Business.',
    programs: [
      {
        id: 'concordia-macse',
        name: 'Master of Applied Computer Science (MAppCompSc)',
        category: 'Computer Science',
        language: 'English',
        duration: '2 Years',
        tuition: 22000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Concordia Graduate Admissions',
            portalUrl: 'https://www.concordia.ca/admissions/graduate.html',
            applicationFee: '$103.50 CAD',
            deadlines: [
              { intake: 'Fall', date: 'February 1' },
              { intake: 'Winter', date: 'June 1' }
            ],
            steps: [
              { step: 1, title: 'Application', description: 'Submit the online form and fee.' },
              { step: 2, title: 'Document Upload', description: 'Upload all supporting documents via the MyConcordia portal.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum CGPA of 3.0/4.3.' },
            { name: '3 Letters of Reference', isMandatory: true, notes: 'Academic or professional.' },
            { name: 'Statement of Purpose', isMandatory: true, notes: 'Max 2 pages detailing your programming experience.' }
          ],
          scholarships: [
            { name: 'Concordia International Tuition Award of Excellence', amount: 'Tuition reduction', chance: 'Low', description: 'Reduces international tuition to the Quebec domestic rate.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD + Tuition',
            processingTime: '10-14 weeks',
            cost: '$150 CAD + CAQ Fee',
            steps: [
              { step: 1, title: 'Apply for CAQ', description: 'MANDATORY. You must obtain the Certificat d\'acceptation du Québec.' },
              { step: 2, title: 'Study Permit', description: 'Apply to IRCC using your CAQ and Concordia LOA.' }
            ],
            tips: [
              'Concordia has recently faced tuition hikes for international students set by the Quebec government. However, thesis-based Master\'s students are sometimes exempt. For course-based, prepare the full financial proof.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'york-ca',
    name: 'York University',
    country: 'Canada',
    city: 'Toronto',
    ranking: 362,
    acceptanceRate: 65,
    tuition: 33000,
    courses: ['Business (Schulich)', 'Law (Osgoode)', 'Psychology', 'Space Science'],
    image: '/images/universities/york-university.webp',
    photoCredit: {
      author: 'Raysonho @ Open Grid Scheduler / Grid Engine',
      source: 'https://commons.wikimedia.org/wiki/File:YorkUComputerScienceAndEngineeringBuilding.jpg',
      license: 'Public domain',
    },
    description: 'Canada\'s third-largest university, located in Toronto. Globally recognized for its Schulich School of Business and Osgoode Hall Law School.',
    programs: [
      {
        id: 'york-schulich-mba',
        name: 'Schulich MBA',
        category: 'Business',
        language: 'English',
        duration: '16-20 Months',
        tuition: 110000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Schulich Portal',
            portalUrl: 'https://schulich.yorku.ca/admissions/',
            applicationFee: '$150 CAD',
            deadlines: [
              { intake: 'Fall', date: 'April 30 (International)' }
            ],
            steps: [
              { step: 1, title: 'Online App', description: 'Submit via the Schulich application portal.' },
              { step: 2, title: 'Video Interview', description: 'Complete the Kira Talent video essay.' },
              { step: 3, title: 'Interview', description: 'Admissions interview if shortlisted.' }
            ]
          },
          requiredDocuments: [
            { name: 'GMAT/GRE', isMandatory: true, notes: 'GMAT average is 660. Acceptable GRE equivalent.' },
            { name: '2 Years Work Experience', isMandatory: true, notes: 'Post-degree, full-time.' },
            { name: 'Essays', isMandatory: true, notes: '2 written essays, 1 timed written essay, 2 video questions.' }
          ],
          scholarships: [
            { name: 'Schulich Entrance Scholarships', amount: '$10k - $30k', chance: 'Medium', description: 'Automatically assessed based on GMAT/GPA.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'Confirm Offer', description: 'Pay the $3,000 non-refundable commitment fee.' },
              { step: 2, title: 'PAL Request', description: 'Request PAL from York.' },
              { step: 3, title: 'Study Permit', description: 'Submit to IRCC with proof of GIC + loan sanction.' }
            ],
            tips: [
              'The $3,000 commitment fee MUST be highlighted in your IRCC application under "Pre-paid tuition" to strengthen your financial proof.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'carleton-ca',
    name: 'Carleton University',
    country: 'Canada',
    city: 'Ottawa',
    ranking: 501,
    acceptanceRate: 73,
    tuition: 28000,
    courses: ['Aerospace Engineering', 'Journalism', 'Computer Science', 'Public Affairs'],
    image: '/images/universities/carleton-university.webp',
    photoCredit: {
      author: 'Harleyd613',
      source: 'https://commons.wikimedia.org/wiki/File:CarletonUniversity2022.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
    description: 'Located in Ottawa, Carleton is heavily integrated with the Canadian government and tech sector. Renowned for Aerospace Engineering, Journalism, and co-op.',
    programs: [
      {
        id: 'carleton-maerosp',
        name: 'Master of Applied Science in Aerospace Engineering',
        category: 'Engineering',
        language: 'English',
        duration: '2 Years',
        tuition: 21000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Carleton 360',
            portalUrl: 'https://graduate.carleton.ca/apply-online/',
            applicationFee: '$120 CAD',
            deadlines: [
              { intake: 'Fall', date: 'March 1' }
            ],
            steps: [
              { step: 1, title: 'Secure Supervisor', description: 'Mandatory. You cannot be admitted to the MASc without a faculty member agreeing to fund your research.' },
              { step: 2, title: 'Apply Online', description: 'Submit via Carleton 360.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Minimum B+ average.' },
            { name: '2 Academic References', isMandatory: true, notes: 'Crucial for research assessment.' },
            { name: 'Statement of Intent', isMandatory: true, notes: 'Must explicitly name your agreed supervisor.' }
          ],
          scholarships: [
            { name: 'Departmental Funding', amount: '~$15,000/yr', chance: 'High', description: 'If admitted to the MASc, your supervisor usually provides a Research Assistantship (RA) stipend.' }
          ],
          visaProcess: {
            financialProofRequired: '$20,635 CAD + Tuition',
            processingTime: '8-12 weeks',
            cost: '$150 CAD',
            steps: [
              { step: 1, title: 'PAL Exception Check', description: 'Master\'s and PhD students are generally exempt from PALs, but verify this on your LOA.' },
              { step: 2, title: 'IRCC Application', description: 'Submit application using your funding letter as partial financial proof.' }
            ],
            tips: [
              'Because the MASc is funded, you can subtract your RA stipend from the total financial proof required by the IRCC. Ensure your funding letter is officially stamped.'
            ]
          }
        }
      }
    ]
  }
,
  {
    id: 'uowd-ae',
    name: 'University of Wollongong in Dubai (UOWD)',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 162,
    acceptanceRate: 75,
    tuition: 18000,
    courses: ['Business', 'Computer Science', 'Engineering', 'Nursing'],
    image: '/images/universities/university-of-wollongong-in-dubai-uowd.webp',
    photoCredit: {
      author: 'Jynorkh',
      source: 'https://commons.wikimedia.org/wiki/File:UOWD_Campus.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
              { step: 2, title: 'English Test Exemption', description: 'If your bachelor\'s was taught entirely in English, you might be exempt from IELTS.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree Certificate', isMandatory: true, notes: 'Must be attested by the UAE Embassy in your home country AND the UAE MOFA.' },
            { name: 'Transcripts', isMandatory: true, notes: 'Full transcripts required.' },
            { name: 'Passport Copy', isMandatory: true, notes: 'Must have at least 6 months validity.' }
          ],
          scholarships: [
            { name: 'Academic Excellence Scholarship', amount: '15% - 50% Tuition', chance: 'High', description: 'Awarded automatically based on your bachelor\'s GPA. Very generous.' }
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
    image: '/images/universities/heriot-watt-university-dubai.webp',
    photoCredit: {
      author: 'Scottish Government',
      source: 'https://commons.wikimedia.org/wiki/File:FM_opens_new_%C2%A335m_Heriot-Watt_campus_in_Dubai_(6308639976).jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
      context: 'Former Dubai campus · 2011',
    },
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
            { name: 'Vice-Chancellor\'s Scholarship', amount: 'Up to 50%', chance: 'Medium', description: 'For outstanding academic merit.' },
            { name: 'Early Bird Grant', amount: '~$1,500 USD', chance: 'Guaranteed', description: 'If you pay your deposit before a specific early deadline.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$850 USD',
            steps: [
              { step: 1, title: 'Visa Initiation', description: 'Heriot-Watt\'s visa team takes over once you pay the 25% tuition deposit.' },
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
    image: '/images/universities/middlesex-university-dubai.webp',
    photoCredit: {
      author: 'Hafees.a',
      source: 'https://commons.wikimedia.org/wiki/File:Middlesex_University_Dubai_Campus.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
    image: '/images/universities/american-university-in-dubai-aud.webp',
    photoCredit: {
      author: 'Serine Ben Brahim',
      source: 'https://commons.wikimedia.org/wiki/File:AUD_Training_08.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      context: 'Workshop on campus',
    },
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
              'The MOE Equivalency process can take weeks and requires your high school diploma as well as your bachelor\'s degree. Start this process the moment you decide to apply to AUD.'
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
    image: '/images/universities/university-of-birmingham-dubai.webp',
    photoCredit: {
      author: 'Hopkins Architects',
      source: 'https://commons.wikimedia.org/wiki/File:University_of_Birmingham_Dubai.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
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
            { name: 'Provost\'s Academic Scholarship', amount: 'Up to 50%', chance: 'Low', description: 'Awarded to the top cohort of applicants.' },
            { name: 'STEM Scholarship', amount: 'Up to 30%', chance: 'Medium', description: 'For students enrolling in Computer Science or Engineering.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$850 USD',
            steps: [
              { step: 1, title: 'Student Visa Application', description: 'UoB Dubai\'s dedicated visa team will initiate the application with the Dubai Development Authority (DDA).' },
              { step: 2, title: 'Health Insurance', description: 'Mandatory health insurance is usually bundled with the visa cost by the university.' }
            ],
            tips: [
              'Because UoB is in Academic City, your visa sponsor is technically the DDA (Dubai Development Authority). It is a highly streamlined, VIP process compared to standard work visas.'
            ]
          }
        }
      }
    ]
  }
,
  {
    id: 'cud-ae',
    name: 'Canadian University Dubai (CUD)',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 550,
    acceptanceRate: 70,
    tuition: 22000,
    courses: ['Business', 'Architecture', 'Engineering', 'Cybersecurity'],
    image: '/images/universities/canadian-university-dubai-cud.webp',
    photoCredit: {
      author: 'Ali_Dubai_2015',
      source: 'https://commons.wikimedia.org/wiki/File:Canadian_University_Dubai_Graduation.jpeg',
      license: 'CC0',
      licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
      context: 'University graduation · 2015',
    },
    description: 'Located in the heart of City Walk Dubai, offering a unique portal to Canada. CUD allows students to start in Dubai and seamlessly transfer to top Canadian universities.',
    programs: [
      {
        id: 'cud-mba',
        name: 'Master of Business Administration (MBA)',
        category: 'Business',
        language: 'English',
        duration: '1.5 Years',
        tuition: 26000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'CUD Online Portal',
            portalUrl: 'https://www.cud.ac.ae/apply',
            applicationFee: '525 AED (Approx $145 USD)',
            deadlines: [
              { intake: 'Fall', date: 'August' },
              { intake: 'Spring', date: 'January' }
            ],
            steps: [
              { step: 1, title: 'Submit Online', description: 'Provide passport and academic credentials.' },
              { step: 2, title: 'MOE Equivalency', description: 'Required for all post-graduate admissions if your bachelor\'s is from outside the UAE.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts & Degree', isMandatory: true, notes: 'Must be attested by UAE Embassy and MOFA.' },
            { name: 'Emirates ID', isMandatory: false, notes: 'Required only if you are already a resident.' },
            { name: 'IELTS/TOEFL', isMandatory: true, notes: 'IELTS 6.0 minimum for MBA.' }
          ],
          scholarships: [
            { name: 'Academic Excellence Scholarship', amount: 'Up to 50%', chance: 'Medium', description: 'Must maintain a high CGPA each semester to retain.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$800 USD',
            steps: [
              { step: 1, title: 'CUD Visa Sponsorship', description: 'CUD acts as your visa sponsor for the duration of the degree.' },
              { step: 2, title: 'Medical Test', description: 'Required for all UAE residence visas.' }
            ],
            tips: [
              'If you plan to use CUD as a transfer portal to Canada, ensure you take courses that match the exact credit articulation agreements with partner Canadian universities. Transferring means applying for a Canadian Study Permit from the UAE later.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'amity-dubai',
    name: 'Amity University Dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 800,
    acceptanceRate: 85,
    tuition: 12000,
    courses: ['Business', 'Forensic Science', 'Computer Science', 'Nanotechnology'],
    image: '/images/universities/amity-university-dubai.webp',
    photoCredit: {
      author: 'Mahmoud Farrag',
      source: 'https://commons.wikimedia.org/wiki/File:Academic_City_-_Dubai_-_United_Arab_Emirates_-_panoramio.jpg',
      license: 'CC BY 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/3.0',
      context: 'Dubai Academic City area',
    },
    description: 'A massive 700,000 sq ft campus in DIAC. Highly popular among South Asian expats for its incredibly affordable fees, huge infrastructure, and incubator programs.',
    programs: [
      {
        id: 'amity-msc-forensic',
        name: 'MSc Forensic Science',
        category: 'Science',
        language: 'English',
        duration: '2 Years',
        tuition: 13000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Amity Apply',
            portalUrl: 'https://amityuniversity.ae/apply-now',
            applicationFee: 'None',
            deadlines: [
              { intake: 'September', date: 'August' },
              { intake: 'February', date: 'January' }
            ],
            steps: [
              { step: 1, title: 'Apply', description: 'Upload all basic credentials.' },
              { step: 2, title: 'Interview', description: 'Sometimes required to assess English proficiency if no IELTS.' }
            ]
          },
          requiredDocuments: [
            { name: 'Bachelor\'s Degree', isMandatory: true, notes: 'Must be in a relevant science field.' },
            { name: 'Passport Copy', isMandatory: true, notes: 'Needed for visa initiation.' }
          ],
          scholarships: [
            { name: 'Merit Scholarship', amount: '15-50%', chance: 'High', description: 'Amity is very generous with entrance scholarships based on academic grades.' },
            { name: 'Sibling/Alumni Grant', amount: '10%', chance: 'High', description: 'If a family member studies/studied at Amity.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2 weeks',
            cost: '~$750 USD',
            steps: [
              { step: 1, title: 'Sponsorship via DIAC', description: 'Amity uses the Dubai International Academic City freezone for your visa sponsorship.' }
            ],
            tips: [
              'Because Amity is in a Freezone (DIAC), your visa allows for internships across Dubai. You simply need to request a Student NOC from the university\'s student services.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'murdoch-ae',
    name: 'Murdoch University Dubai',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 431,
    acceptanceRate: 75,
    tuition: 16000,
    courses: ['Cybersecurity', 'Business', 'Communications', 'Psychology'],
    image: '/images/universities/murdoch-university-dubai.webp',
    photoCredit: {
      author: 'Cezary Filip Krzymowski',
      source: 'https://commons.wikimedia.org/wiki/File:Murdoch_University_Dubai.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
    description: 'An Australian university campus located in Dubai Knowledge Park. Offers strong pathway programs and highly recognized double major options.',
    programs: [
      {
        id: 'murdoch-mit',
        name: 'Master of Information Technology (Cybersecurity)',
        category: 'Computer Science',
        language: 'English',
        duration: '16 Months',
        tuition: 20000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Murdoch Application',
            portalUrl: 'https://www.murdochuniversitydubai.com/apply',
            applicationFee: 'None',
            deadlines: [
              { intake: 'January', date: 'December' },
              { intake: 'May', date: 'April' },
              { intake: 'September', date: 'August' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Apply via the website.' },
              { step: 2, title: 'Offer Letter', description: 'Typically issued within 48-72 hours if documents are complete.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree and Transcripts', isMandatory: true, notes: 'Attestation is mandatory for graduation, not necessarily for admission.' },
            { name: 'English Proficiency', isMandatory: true, notes: 'IELTS 6.0 (no band below 6.0).' }
          ],
          scholarships: [
            { name: 'Academic Merit Scholarship', amount: '20-40%', chance: 'Medium', description: 'Given automatically upon assessment of undergraduate GPA.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$800 USD',
            steps: [
              { step: 1, title: 'Tuition Deposit', description: 'Usually 25-50% of the first semester fees to initiate the visa.' },
              { step: 2, title: 'Pink Slip', description: 'Enter Dubai using the e-visa (Pink Slip) and finish medicals.' }
            ],
            tips: [
              'The visa is sponsored by Dubai Knowledge Park. This gives you access to thousands of media, tech, and educational companies right outside your campus door for internships.'
            ]
          }
        }
      },
      {
        id: 'murdoch-mba',
        name: 'Master of Business Administration (MBA)',
        category: 'Business',
        language: 'English',
        duration: '1-2 Years',
        tuition: 22000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Murdoch Application',
            portalUrl: 'https://www.murdochuniversitydubai.com/apply',
            applicationFee: 'None',
            deadlines: [
              { intake: 'January', date: 'December' },
              { intake: 'May', date: 'April' },
              { intake: 'September', date: 'August' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Apply via the website.' },
              { step: 2, title: 'Offer Letter', description: 'Typically issued within 48-72 hours if documents are complete.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree and Transcripts', isMandatory: true, notes: 'Must be from a recognized university.' },
            { name: 'Work Experience', isMandatory: false, notes: '2 years of professional experience is highly recommended.' },
            { name: 'English Proficiency', isMandatory: true, notes: 'IELTS 6.0 (no band below 6.0).' }
          ],
          scholarships: [
            { name: 'Academic Merit Scholarship', amount: '20-40%', chance: 'Medium', description: 'Given automatically upon assessment of undergraduate GPA.' },
            { name: 'Corporate Discount', amount: '10-15%', chance: 'High', description: 'If your employer is partnered with Murdoch.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$800 USD',
            steps: [
              { step: 1, title: 'Tuition Deposit', description: 'Usually 25-50% of the first semester fees to initiate the visa.' },
              { step: 2, title: 'Pink Slip', description: 'Enter Dubai using the e-visa (Pink Slip) and finish medicals.' }
            ],
            tips: [
              'If you are already employed in the UAE, you do not need a student visa. Murdoch offers flexible evening classes for MBA students.'
            ]
          }
        }
      },
      {
        id: 'murdoch-med',
        name: 'Master of Education (MEd)',
        category: 'Education',
        language: 'English',
        duration: '1 Year',
        tuition: 18000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'Murdoch Application',
            portalUrl: 'https://www.murdochuniversitydubai.com/apply',
            applicationFee: 'None',
            deadlines: [
              { intake: 'January', date: 'December' },
              { intake: 'May', date: 'April' },
              { intake: 'September', date: 'August' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Apply via the website.' },
              { step: 2, title: 'Offer Letter', description: 'Typically issued within 48-72 hours if documents are complete.' }
            ]
          },
          requiredDocuments: [
            { name: 'Degree and Transcripts', isMandatory: true, notes: "A relevant bachelor\'s degree." },
            { name: 'English Proficiency', isMandatory: true, notes: 'IELTS 6.5 (no band below 6.0) required for Education programs.' }
          ],
          scholarships: [
            { name: 'Academic Merit Scholarship', amount: '20-40%', chance: 'Medium', description: 'Given automatically upon assessment of undergraduate GPA.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '2-3 weeks',
            cost: '~$800 USD',
            steps: [
              { step: 1, title: 'Tuition Deposit', description: 'Usually 25-50% of the first semester fees to initiate the visa.' },
              { step: 2, title: 'Pink Slip', description: 'Enter Dubai using the e-visa (Pink Slip) and finish medicals.' }
            ],
            tips: [
              'The UAE has a massive demand for Western-educated teachers. Murdoch\'s MEd strongly positions you for jobs in international schools across Dubai.'
            ]
          }
        }
      }
    ]
  },
  {
    id: 'adu-ae',
    name: 'Abu Dhabi University (ADU) - Dubai Campus',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 580,
    acceptanceRate: 65,
    tuition: 19000,
    courses: ['Engineering', 'Business', 'Public Health', 'IT'],
    image: '/images/universities/abu-dhabi-university-adu-dubai-campus.webp',
    photoCredit: {
      author: 'Nowitscorrect',
      source: 'https://commons.wikimedia.org/wiki/File:Dubai_Internet_City_Amphitheater.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
      context: 'Nearby Dubai Internet City',
    },
    description: 'One of the UAE\'s top locally-founded universities. While the main campus is in Abu Dhabi, its Dubai campus in Knowledge Park is massively expanding.',
    programs: [
      {
        id: 'adu-mba',
        name: 'MBA (Master of Business Administration)',
        category: 'Business',
        language: 'English',
        duration: '1-2 Years',
        tuition: 24000,
        detailedInfo: {
          applicationInfo: {
            portalName: 'ADU Portal',
            portalUrl: 'https://www.adu.ac.ae/study/apply',
            applicationFee: '315 AED',
            deadlines: [
              { intake: 'Fall', date: 'August' },
              { intake: 'Spring', date: 'January' }
            ],
            steps: [
              { step: 1, title: 'Submit Documents', description: 'Full application online.' },
              { step: 2, title: 'Equivalency', description: 'MOE Equivalency is heavily strictly enforced by ADU.' }
            ]
          },
          requiredDocuments: [
            { name: 'Transcripts', isMandatory: true, notes: 'Must be officially translated to English or Arabic.' },
            { name: 'MOE Equivalency', isMandatory: true, notes: 'Required prior to admission.' },
            { name: 'IELTS/TOEFL', isMandatory: true, notes: 'IELTS 6.0 or EmSAT English.' }
          ],
          scholarships: [
            { name: 'Chancellor\'s Scholarship', amount: '100%', chance: 'Low', description: 'Extremely competitive for local and international students.' },
            { name: 'University Scholarship', amount: '10-30%', chance: 'High', description: 'Based on CGPA.' }
          ],
          visaProcess: {
            financialProofRequired: 'None',
            processingTime: '3 weeks',
            cost: '~$850 USD',
            steps: [
              { step: 1, title: 'University Sponsorship', description: 'ADU sponsors your visa.' },
              { step: 2, title: 'Emirates ID', description: 'Biometrics and medical in Dubai.' }
            ],
            tips: [
              'If you switch campuses between Abu Dhabi and Dubai, your visa regulations change slightly due to different emirate laws. Make sure you apply specifically to the Dubai Campus.'
            ]
          }
        }
      }
    ]
  }
];