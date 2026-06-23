const fs = require('fs');
const path = 'e:/download1/Kimi_Agent_UXPilot Style Website Design/app/src/data/universities.ts';
let content = fs.readFileSync(path, 'utf8');

function injectPrograms(universityName, nextUniversityName, newPrograms) {
  // Find the exact closing bracket for the university's programs array
  const uIndex = content.indexOf(`name: '${universityName}'`);
  const nextIndex = content.indexOf(`name: '${nextUniversityName}'`);
  if (uIndex === -1 || nextIndex === -1) {
    console.error('Could not find', universityName, 'or', nextUniversityName);
    return;
  }
  
  const chunk = content.substring(uIndex, nextIndex);
  const insertIndex = chunk.lastIndexOf('    ]\n  },');
  if (insertIndex === -1) {
    console.error('Could not find insert point for', universityName);
    return;
  }

  const absoluteInsertIndex = uIndex + insertIndex;
  
  content = content.substring(0, absoluteInsertIndex) + newPrograms + '\n' + content.substring(absoluteInsertIndex);
}

// 1. MIT
const mitPrograms = `,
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
      }`;

// 2. Harvard
const harvardPrograms = `,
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
      }`;

// 3. Columbia
const columbiaPrograms = `,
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
      }`;

// 4. UPenn
const upennPrograms = `,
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
      }`;

// 5. CMU
const cmuPrograms = `,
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
      }`;

// 6. NYU
const nyuPrograms = `,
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
      }`;

injectPrograms('Massachusetts Institute of Technology (MIT)', 'Stanford University', mitPrograms);
injectPrograms('Harvard University', 'Columbia University', harvardPrograms);
injectPrograms('Columbia University', 'University of Pennsylvania (UPenn)', columbiaPrograms);
injectPrograms('University of Pennsylvania (UPenn)', 'Georgia Institute of Technology (Georgia Tech)', upennPrograms);
injectPrograms('New York University (NYU)', 'University of Southern California (USC)', nyuPrograms);
injectPrograms('Carnegie Mellon University (CMU)', 'University of California, Berkeley (UC Berkeley)', cmuPrograms);

fs.writeFileSync(path, content, 'utf8');
console.log('Batch 1 injected successfully.');
