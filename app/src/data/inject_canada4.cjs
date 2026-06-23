const fs = require('fs');

const data = fs.readFileSync('src/data/universities.ts', 'utf8');

const canadaUnis = `,
  {
    id: 'mcmaster-ca',
    name: 'McMaster University',
    country: 'Canada',
    city: 'Hamilton',
    ranking: 189,
    acceptanceRate: 59,
    tuition: 40000,
    courses: ['Medicine', 'Health Sciences', 'Engineering', 'Business'],
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&q=80&w=800',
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
    image: 'https://images.unsplash.com/photo-1581345914102-140b991b1c74?auto=format&fit=crop&q=80&w=800',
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
              { step: 1, title: 'Apply for CAQ', description: 'MANDATORY. You must obtain the Certificat d\\'acceptation du Québec.' },
              { step: 2, title: 'Study Permit', description: 'Apply to IRCC using your CAQ and Concordia LOA.' }
            ],
            tips: [
              'Concordia has recently faced tuition hikes for international students set by the Quebec government. However, thesis-based Master\\'s students are sometimes exempt. For course-based, prepare the full financial proof.'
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
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800',
    description: 'Canada\\'s third-largest university, located in Toronto. Globally recognized for its Schulich School of Business and Osgoode Hall Law School.',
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
    image: 'https://images.unsplash.com/photo-1590424558550-9d1a3c773950?auto=format&fit=crop&q=80&w=800',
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
              { step: 1, title: 'PAL Exception Check', description: 'Master\\'s and PhD students are generally exempt from PALs, but verify this on your LOA.' },
              { step: 2, title: 'IRCC Application', description: 'Submit application using your funding letter as partial financial proof.' }
            ],
            tips: [
              'Because the MASc is funded, you can subtract your RA stipend from the total financial proof required by the IRCC. Ensure your funding letter is officially stamped.'
            ]
          }
        }
      }
    ]
  }`;

const result = data.replace(/\];\s*$/, canadaUnis + '\n];');

fs.writeFileSync('src/data/universities.ts', result);
console.log('Successfully injected Canada part 4.');
