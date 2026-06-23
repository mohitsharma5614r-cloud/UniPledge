const fs = require('fs');

let data = fs.readFileSync('src/data/universities.ts', 'utf8');

// We want to insert into murdoch-ae's programs array.
// Let's find the string: `id: 'murdoch-ae',`
// and then find the first `programs: [` after that.

const murdochIndex = data.indexOf("id: 'murdoch-ae',");
if (murdochIndex === -1) {
  console.log("Could not find murdoch-ae");
  process.exit(1);
}

const programsIndex = data.indexOf("programs: [", murdochIndex);
if (programsIndex === -1) {
  console.log("Could not find programs array for murdoch-ae");
  process.exit(1);
}

// The insertion point is right after `programs: [`
const insertIndex = programsIndex + "programs: [".length;

const newCourses = `
      {
        id: 'murdoch-mba',
        name: 'Master of Business Administration (MBA)',
        category: 'Business',
        language: 'English',
        duration: '1 Year',
        tuition: 28000,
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
            { name: 'Degree and Transcripts', isMandatory: true, notes: 'A relevant bachelor\\'s degree.' },
            { name: 'Work Experience', isMandatory: true, notes: '2 years of relevant managerial/professional work experience required.' },
            { name: 'English Proficiency', isMandatory: true, notes: 'IELTS 6.0 (no band below 6.0).' }
          ],
          scholarships: [
            { name: 'Corporate Partner Grant', amount: '20%', chance: 'High', description: 'If your employer is partnered with Dubai Knowledge Park.' }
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
              'The MBA gives you excellent networking opportunities within Dubai Knowledge Park. Start attending DKP networking events immediately upon getting your Emirates ID.'
            ]
          }
        }
      },
      {
        id: 'murdoch-health',
        name: 'Master of Health Care Management',
        category: 'Medicine',
        language: 'English',
        duration: '1 Year',
        tuition: 25000,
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
            { name: 'Degree and Transcripts', isMandatory: true, notes: 'A bachelor\\'s degree in a health-related discipline.' },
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
              'Dubai Health Authority (DHA) licensing can be rigorous. While this degree prepares you for management, ensure your previous clinical degrees are verified by DHA if you plan to practice clinically.'
            ]
          }
        }
      },`;

data = data.slice(0, insertIndex) + newCourses + data.slice(insertIndex);

fs.writeFileSync('src/data/universities.ts', data);
console.log('Successfully injected Murdoch courses.');
