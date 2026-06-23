const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const dubaiUnis2 = `,
  {
    id: 'cud-ae',
    name: 'Canadian University Dubai (CUD)',
    country: 'United Arab Emirates',
    city: 'Dubai',
    ranking: 550,
    acceptanceRate: 70,
    tuition: 22000,
    courses: ['Business', 'Architecture', 'Engineering', 'Cybersecurity'],
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800',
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
              { step: 2, title: 'MOE Equivalency', description: 'Required for all post-graduate admissions if your bachelor\\'s is from outside the UAE.' }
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
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=800',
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
            { name: 'Bachelor\\'s Degree', isMandatory: true, notes: 'Must be in a relevant science field.' },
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
              'Because Amity is in a Freezone (DIAC), your visa allows for internships across Dubai. You simply need to request a Student NOC from the university\\'s student services.'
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
    image: 'https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?auto=format&fit=crop&q=80&w=800',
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
    image: 'https://images.unsplash.com/photo-1512453979436-5a50ce8c8d20?auto=format&fit=crop&q=80&w=800',
    description: 'One of the UAE\\'s top locally-founded universities. While the main campus is in Abu Dhabi, its Dubai campus in Knowledge Park is massively expanding.',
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
            { name: 'Chancellor\\'s Scholarship', amount: '100%', chance: 'Low', description: 'Extremely competitive for local and international students.' },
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
  }`;

const result = data.replace(/\];\s*$/, dubaiUnis2 + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Dubai Universities Part 2.');
