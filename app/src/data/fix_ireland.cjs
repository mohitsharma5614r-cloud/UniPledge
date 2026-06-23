const fs = require('fs');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts";
let content = fs.readFileSync(absPath, 'utf8');

// Find where TCD starts
const tcdIndex = content.indexOf("{ id: 'tcd-01',");
if (tcdIndex === -1) {
  const tcdIndex2 = content.indexOf("{\n    id: 'tcd-01',");
  if (tcdIndex2 !== -1) {
    // Cut the file right before TCD
    content = content.slice(0, tcdIndex2 - 3); // Remove the ",\n  " before it
  } else {
    console.error("Could not find TCD");
    process.exit(1);
  }
}

const correctedIreland = `
  {
    id: 'tcd-01', name: 'Trinity College Dublin (TCD)', country: 'Ireland', city: 'Dublin',
    ranking: 81, acceptanceRate: 33, tuition: 25500,
    courses: ['Computer Science', 'Data Science', 'AI', 'Business', 'Law'],
    image: 'https://images.unsplash.com/photo-1584614272183-b91d904b7b21?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    description: 'Ireland\\'s most prestigious and historic university, located in the heart of Dublin. A global hub for research and the alma mater of Oscar Wilde and Samuel Beckett.',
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
    image: 'https://images.unsplash.com/photo-1581446825134-2e92c20696f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    description: 'Ireland\\'s Global University. UCD has the largest international student population in Ireland and is known for its sprawling modern campus and strong business/engineering ties.',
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
            residencePermit: 'Stamp 1G provides 2 years of post-study work rights, giving you ample time to secure a sponsor for a Critical Skills Permit in Dublin\\'s financial hub.'
          }
        }
      }
    ]
  },
  {
    id: 'galway-01', name: 'University of Galway', country: 'Ireland', city: 'Galway',
    ranking: 289, acceptanceRate: 50, tuition: 18500,
    courses: ['MedTech', 'Biomedical', 'Engineering', 'Science'],
    image: 'https://images.unsplash.com/photo-1590059344406-0368b5a03bc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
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
              { step: 1, title: 'Submit Application', description: 'Apply via the CRM portal.', crucialTip: 'Galway is one of the world\\'s top 5 MedTech hubs (Boston Scientific, Medtronic are here). Mentioning an intention to stay and work in Galway\\'s MedTech sector boosts your application.' }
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
];
`;

content += ',\n' + correctedIreland;

fs.writeFileSync(absPath, content, 'utf8');
console.log("Successfully fixed Irish universities!");
