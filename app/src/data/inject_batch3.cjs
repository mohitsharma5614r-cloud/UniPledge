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

// 1. Georgia Tech
const gatechPrograms = `,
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
      }`;

// 2. Purdue
const purduePrograms = `,
      {
        id: 'purdue-bsme-1', name: 'B.S. in Mechanical Engineering', category: 'Engineering', tuition: 31000, duration: '4 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Common App', portalUrl: 'https://www.admissions.purdue.edu/', applicationFee: '$60', deadlines: [{ intake: 'Fall', date: 'Jan 15' }], steps: [{ step: 1, title: 'Apply', description: 'First-Year Engineering (FYE) program.' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'Elite', isMandatory: true }, { name: 'SAT', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'Merit', amount: 'Small', deadline: 'Nov 1', chance: 'Low', description: 'Must apply early action.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$45,000', steps: [{ step: 1, title: 'Proof', description: 'Low cost' }], tips: ['Easy visa.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'West Lafayette is cheap.', insurance: 'Mandatory.', residencePermit: 'F-1.' }
        }
      },
      {
        id: 'purdue-mscs-1', name: 'M.S. in Computer Science', category: 'Computer Science', tuition: 29000, duration: '2 Years', language: 'English',
        detailedInfo: {
          applicationInfo: { portalName: 'Purdue Grad', portalUrl: 'https://www.cs.purdue.edu/', applicationFee: '$75', deadlines: [{ intake: 'Fall', date: 'Dec 20' }], steps: [{ step: 1, title: 'Apply', description: 'Thesis or Non-Thesis' }] },
          requiredDocuments: [{ name: 'Transcript', notes: 'CS Background', isMandatory: true }, { name: 'GRE', notes: 'Required', isMandatory: true }],
          scholarships: [{ name: 'TA/RA', amount: 'Full Tuition + Stipend', deadline: 'Auto', chance: 'High', description: 'Purdue gives massive TA/RA funding.' }],
          visaProcess: { cost: '$185', processingTime: '2-4 weeks', financialProofRequired: '~$45,000', steps: [{ step: 1, title: 'Proof', description: 'If funded, I-20 shows $0.' }], tips: ['Guaranteed visa if fully funded.'], embassyLink: 'https://ceac.state.gov/genniv/' },
          postArrival: { housingTips: 'Lafayette.', insurance: 'Mandatory.', residencePermit: 'F-1 STEM.' }
        }
      }`;

// 3. UIUC
const uiucPrograms = `,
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
      }`;

// 4. UMich
const umichPrograms = `,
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
      }`;

// 5. UT Austin
const utaPrograms = `,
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
      }`;

// 6. TAMU
const tamuPrograms = `,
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
      }`;

injectPrograms('Georgia Institute of Technology (Georgia Tech)', `name: 'University of Washington (UW)'`, gatechPrograms);
injectPrograms('Purdue University', `name: 'University of Illinois Urbana-Champaign (UIUC)'`, purduePrograms);
injectPrograms('University of Illinois Urbana-Champaign (UIUC)', `name: 'Texas A&M University (TAMU)'`, uiucPrograms);
injectPrograms('University of Michigan, Ann Arbor (UMich)', `name: 'University of Texas at Austin (UT Austin)'`, umichPrograms);
injectPrograms('University of Texas at Austin (UT Austin)', `name: 'New York University (NYU)'`, utaPrograms);
injectPrograms('Texas A&M University (TAMU)', `name: 'University of California, San Diego (UCSD)'`, tamuPrograms);

fs.writeFileSync(path, content, 'utf8');
console.log('Batch 3 injected successfully.');
