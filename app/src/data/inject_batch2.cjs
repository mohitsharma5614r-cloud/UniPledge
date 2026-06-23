const fs = require('fs');
const path = 'e:/download1/Kimi_Agent_UXPilot Style Website Design/app/src/data/universities.ts';
let content = fs.readFileSync(path, 'utf8');

function injectPrograms(universityName, nextTargetString, newPrograms) {
  const uIndex = content.indexOf(`name: '${universityName}'`);
  const nextIndex = content.indexOf(nextTargetString, uIndex);
  
  if (uIndex === -1 || nextIndex === -1) {
    console.error('Could not find', universityName, 'or the next target.');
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

// 1. Stanford
const stanfordPrograms = `,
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
      }`;

// 2. UC Berkeley
const berkeleyPrograms = `,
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
      }`;

// 3. UCLA
const uclaPrograms = `,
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
      }`;

// 4. USC
const uscPrograms = `,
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
      }`;

// 5. UW Seattle
const uwPrograms = `,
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
      }`;

// 6. UCSD
const ucsdPrograms = `,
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
      }`;

injectPrograms('Stanford University', `name: 'Carnegie Mellon University (CMU)'`, stanfordPrograms);
injectPrograms('University of California, Berkeley (UC Berkeley)', `name: 'Harvard University'`, berkeleyPrograms);
injectPrograms('University of California, Los Angeles (UCLA)', `name: 'University of Michigan, Ann Arbor (UMich)'`, uclaPrograms);
injectPrograms('University of Southern California (USC)', `name: 'Purdue University'`, uscPrograms);
injectPrograms('University of Washington (UW)', `name: 'University of California, Los Angeles (UCLA)'`, uwPrograms);

// UCSD is the last one in the file
function injectLast(universityName, newPrograms) {
  const uIndex = content.indexOf(`name: '${universityName}'`);
  const chunk = content.substring(uIndex);
  const insertIndex = chunk.lastIndexOf('    ]\n  }');
  if (insertIndex === -1) {
    console.error('Could not find insert point for', universityName);
    return;
  }
  const absoluteInsertIndex = uIndex + insertIndex;
  content = content.substring(0, absoluteInsertIndex) + newPrograms + '\n' + content.substring(absoluteInsertIndex);
}
injectLast('University of California, San Diego (UCSD)', ucsdPrograms);

fs.writeFileSync(path, content, 'utf8');
console.log('Batch 2 injected successfully.');
