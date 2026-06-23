const fs = require('fs');
const path = require('path');

const absPath = "e:\\download1\\Kimi_Agent_UXPilot Style Website Design\\app\\src\\data\\universities.ts";
let content = fs.readFileSync(absPath, 'utf8');

const irelandUniversities = `
  {
    id: 'tcd-01',
    name: 'Trinity College Dublin (TCD)',
    country: 'Ireland',
    city: 'Dublin',
    rank: 81,
    type: 'Public',
    established: 1592,
    image: 'https://images.unsplash.com/photo-1584614272183-b91d904b7b21?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    description: 'Ireland\\'s most prestigious and historic university, located in the heart of Dublin. A global hub for research and the alma mater of Oscar Wilde and Samuel Beckett.',
    tuitionRange: { min: 20000, max: 27000 },
    livingCost: { min: 14000, max: 18000 },
    stats: { studentCount: 19000, intlPercentage: 28, acceptanceRate: 33, employRate: 94 },
    programs: [
      {
        id: 'tcd-msc-cs',
        name: 'MSc Computer Science (Data Science/Intelligent Systems)',
        degree: 'Master\\'s',
        duration: '1 Year',
        tuition: 25500,
        currency: 'EUR',
        deadline: '2025-06-30',
        requirements: { gpa: '3.3/4.0 or First Class Honours', ielts: 6.5, toefl: 90 },
        tags: ['CS', 'Data Science', 'AI'],
        applicationInfo: {
          fee: 55,
          portal: 'TCD my.tcd.ie Portal',
          tips: [
            'TCD places a massive emphasis on your undergraduate prestige and strict academic grades.',
            'Apply extremely early (November/December). TCD operates on rolling admissions, and popular courses like CS fill up by February.'
          ]
        },
        requiredDocuments: [
          { name: 'Transcripts (First Class Honours required)', mandatory: true },
          { name: '2 Academic References', mandatory: true },
          { name: 'CV/Resume', mandatory: true },
          { name: 'Statement of Purpose (500 words)', mandatory: true },
          { name: 'Programming Competency Test (for some tracks)', mandatory: false }
        ],
        scholarships: [
          {
            name: 'Global Excellence Postgraduate Scholarship',
            amount: '€2,000 to €5,000',
            type: 'Merit-Based',
            deadline: '2025-05-01',
            details: 'Automatically considered for high-achieving offer holders. Very competitive.'
          },
          {
            name: 'Government of Ireland (GOI-IES)',
            amount: '€10,000 + Full Tuition',
            type: 'Government',
            deadline: '2025-03-13',
            details: 'Requires a separate HEA application after receiving your TCD offer.'
          }
        ],
        visaProcess: [
          { step: 1, title: 'Pay Minimum 50% Tuition', description: 'To apply for the Irish Study Visa, you MUST pay at least 50% of your tuition fees upfront to TCD. TCD will then issue an Electronic Fee Receipt (EFT).' },
          { step: 2, title: 'Show Living Expenses (€10,000)', description: 'The Irish government requires you to show €10,000 in your bank account, held for at least 6 months, OR an approved education loan.' },
          { step: 3, title: 'Submit AVATS Application', description: 'Apply via the Irish Naturalisation and Immigration Service (INIS) AVATS portal. VFS Global handles biometrics in many countries.' },
          { step: 4, title: 'IRP Registration (Post-Arrival)', description: 'Within 90 days of arriving, you must register for your Irish Residence Permit (IRP) in Dublin (costs €300).' }
        ],
        postArrival: {
          housing: 'Dublin has a severe housing crisis. Do NOT arrive without securing accommodation. Look at TCD Graduate housing, Yugo, or aparto. Rent is typically €800-€1,200/month.',
          bankAccount: 'Open an AIB or Bank of Ireland account. TCD provides a letter to expedite this.',
          partTimeWork: 'Stamp 2 visa allows 20 hours/week during term, and 40 hours/week during designated holidays (June-Sept, Dec-Jan). Minimum wage is €12.70/hr.',
          postStudyVisa: 'Master\\'s graduates get the Third Level Graduate Scheme (Stamp 1G), allowing 2 years of full-time work. This is the ultimate path to the Critical Skills Employment Permit.'
        }
      }
    ]
  },
  {
    id: 'ucd-01',
    name: 'University College Dublin (UCD)',
    country: 'Ireland',
    city: 'Dublin',
    rank: 171,
    type: 'Public',
    established: 1854,
    image: 'https://images.unsplash.com/photo-1581446825134-2e92c20696f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    description: 'Ireland\\'s Global University. UCD has the largest international student population in Ireland and is known for its sprawling modern campus and strong business/engineering ties.',
    tuitionRange: { min: 20500, max: 27720 },
    livingCost: { min: 14000, max: 18000 },
    stats: { studentCount: 33000, intlPercentage: 30, acceptanceRate: 40, employRate: 93 },
    programs: [
      {
        id: 'ucd-msc-fin',
        name: 'MSc Finance (Smurfit Business School)',
        degree: 'Master\\'s',
        duration: '1 Year',
        tuition: 27720,
        currency: 'EUR',
        deadline: '2025-07-15',
        requirements: { gpa: '2:1 Honours or higher', ielts: 7.0, toefl: 100 },
        tags: ['Finance', 'Business', 'Quantitative'],
        applicationInfo: {
          fee: 60,
          portal: 'UCD Applications Portal',
          tips: [
            'Smurfit is highly competitive. For Finance, strong quantitative grades in your undergrad are mandatory.',
            'UCD responds very quickly (often within 2-3 weeks) if you apply early in the cycle.'
          ]
        },
        requiredDocuments: [
          { name: 'Transcripts', mandatory: true },
          { name: '2 Academic/Professional References', mandatory: true },
          { name: 'CV (Max 2 pages)', mandatory: true },
          { name: 'Short Essay Questions (in portal)', mandatory: true }
        ],
        scholarships: [
          {
            name: 'UCD Global Excellence Scholarship',
            amount: '50% or 100% Tuition Waiver',
            type: 'Merit-Based',
            deadline: '2025-02-28',
            details: 'Highly competitive. You must hold an offer to apply. Requires a separate, stellar motivation video/essay.'
          }
        ],
        visaProcess: [
          { step: 1, title: 'Pay the €500 Deposit + 50% Tuition', description: 'Secure your seat at Smurfit with a deposit, then pay 50% of the tuition to meet visa rules.' },
          { step: 2, title: 'Financial Proof', description: 'Provide €10,000 in a 6-month bank statement.' },
          { step: 3, title: 'Health Insurance', description: 'UCD strongly recommends buying Irish health insurance (like VHI or Irish Life) before applying for the visa.' }
        ],
        postArrival: {
          housing: 'UCD has a massive on-campus residence, but you must apply the SECOND the portal opens (usually May). Off-campus, look in Dublin 4 or Dublin 6 (expensive areas).',
          bankAccount: 'AIB has a branch directly on the UCD campus, making it the easiest option for students.',
          partTimeWork: 'Stamp 2 visa allows 20 hours/week. Many Smurfit students work in finance internships during the summer.',
          postStudyVisa: 'Stamp 1G provides 2 years of post-study work rights, giving you ample time to secure a sponsor for a Critical Skills Permit in Dublin\\'s financial hub.'
        }
      }
    ]
  },
  {
    id: 'galway-01',
    name: 'University of Galway',
    country: 'Ireland',
    city: 'Galway',
    rank: 289,
    type: 'Public',
    established: 1845,
    image: 'https://images.unsplash.com/photo-1590059344406-0368b5a03bc5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80',
    description: 'Located in the cultural heart of Ireland, Galway is renowned for its MedTech industry connections, vibrant student life, and more affordable living costs compared to Dublin.',
    tuitionRange: { min: 17500, max: 24000 },
    livingCost: { min: 10000, max: 14000 },
    stats: { studentCount: 19000, intlPercentage: 20, acceptanceRate: 50, employRate: 96 },
    programs: [
      {
        id: 'galway-msc-medtech',
        name: 'MSc Biomedical Science (MedTech)',
        degree: 'Master\\'s',
        duration: '1 Year',
        tuition: 18500,
        currency: 'EUR',
        deadline: '2025-07-31',
        requirements: { gpa: '2:2 Honours or higher', ielts: 6.5, toefl: 88 },
        tags: ['MedTech', 'Biomedical', 'Engineering'],
        applicationInfo: {
          fee: 35,
          portal: 'Galway CRM Portal',
          tips: [
            'Galway is one of the world\\'s top 5 MedTech hubs (Boston Scientific, Medtronic are here). Mentioning an intention to stay and work in Galway\\'s MedTech sector boosts your application.'
          ]
        },
        requiredDocuments: [
          { name: 'Transcripts', mandatory: true },
          { name: '1 Academic Reference', mandatory: true },
          { name: 'Personal Statement', mandatory: true }
        ],
        scholarships: [
          {
            name: 'Global Achievement Scholarship',
            amount: '€2,000',
            type: 'Merit-Based',
            deadline: 'No strict deadline',
            details: 'Automatic deduction from tuition for non-EU students who meet the academic entry requirements.'
          },
          {
            name: 'Excellence Scholarship',
            amount: '€5,000',
            type: 'Merit-Based',
            deadline: '2025-03-31',
            details: 'Requires a separate application and an essay detailing your leadership and academic prowess.'
          }
        ],
        visaProcess: [
          { step: 1, title: 'Fee Payment', description: 'Pay the mandatory 50% tuition deposit for visa purposes.' },
          { step: 2, title: 'AVATS Visa Application', description: 'Apply via the Irish INIS portal. Ensure your €10,000 financial proof is airtight.' },
          { step: 3, title: 'IRP in Galway', description: 'Register with the local Garda National Immigration Bureau in Galway City upon arrival.' }
        ],
        postArrival: {
          housing: 'Galway is cheaper than Dublin, but housing is still very scarce. Rent is around €600-€900. Use Studentpad or Daft.ie.',
          bankAccount: 'Bank of Ireland or AIB in Eyre Square.',
          partTimeWork: 'Galway has a booming hospitality sector, making it very easy to find 20hr/week part-time jobs in pubs and restaurants.',
          postStudyVisa: 'Stamp 1G (2 years). Most Biomedical graduates transition directly into roles at Medtronic or Boston Scientific right there in Galway.'
        }
      }
    ]
  }
`;

// Insert the objects before the final closing bracket
const lastBracketIndex = content.lastIndexOf(']');
if (lastBracketIndex !== -1) {
  content = content.slice(0, lastBracketIndex) + ',\n' + irelandUniversities + '\n' + content.slice(lastBracketIndex);
  fs.writeFileSync(absPath, content, 'utf8');
  console.log('Successfully injected Ireland university data!');
} else {
  console.error('Could not find the end of the array');
}
