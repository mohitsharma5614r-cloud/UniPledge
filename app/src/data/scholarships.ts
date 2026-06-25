import type { Scholarship } from '@/types';

export const scholarships: Scholarship[] = [
  {
    id: '1', name: 'DSU Toscana', amount: 'Up to €7,655/yr', amountValue: 7655,
    description: 'Full regional scholarship for students at Univ of Florence, Pisa, and Siena. Covers cash, meals, and dorm.',
    deadline: '2025-09-06 (Expected)', requiredDocs: ['ISEE Parificato', 'Legalized Income', 'Apostilled Property Docs'],
    previousWinners: 4500, acceptanceRate: 85, eligibility: 'eligible', matchPercent: 87,
    country: 'Italy',
    eligibleUniversities: ['University of Florence', 'University of Pisa', 'University of Siena', 'Scuola Normale Superiore'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Computer Science', 'Engineering', 'Business', 'Architecture'],
    financialBreakdown: [
      { label: 'Cash Stipend (Non-Resident)', amount: '€3,355/yr', type: 'upfront' },
      { label: 'Accommodation Value', amount: '€3,000/yr', type: 'waiver' },
      { label: 'Canteen Meals (2/day)', amount: '€1,300/yr', type: 'waiver' }
    ],
    consultantSecret: 'CRITICAL: First-year bachelor/master students get the scholarship based PURELY on their ISEE Parificato value (must be under €26,306 for 2025). Your grades do not matter for the 1st year! However, to keep the money, you MUST pass at least 20 ECTS credits by August 10th of your first year. If you fail, they will revoke the scholarship and ask you to return the cash.',
    applicationSteps: [
      { step: 1, title: 'Gather Income Documents (Jan-May)', description: 'Collect family income, bank balance (on Dec 31 of previous year), and property documents (in sq meters).' },
      { step: 2, title: 'Apostille & Legalization (June)', description: 'Translate all documents into Italian via a sworn translator and get them apostilled/legalized by the Italian Embassy/Consulate in your home country.' },
      { step: 3, title: 'Get ISEE Parificato (July)', description: 'Send legalized documents to an Italian CAAF (e.g., CGIL, CISL) or use online services to calculate your ISEE Parificato. Do not wait for visa!' },
      { step: 4, title: 'Apply on DSU Portal (August)', description: 'Submit your ISEE protocol number on the DSU Toscana portal. You must select "Non-Resident" to get the maximum cash amount if you are renting.', link: 'https://www.dsu.toscana.it/' },
      { step: 5, title: 'Open Italian Bank Account', description: 'To receive the cash disbursement in December, you must open an Italian bank account (Intesa Sanpaolo or Unicredit) with an Italian IBAN.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July 10', event: 'Application Opens' },
      { date: 'September 6', event: 'Application Deadline' },
      { date: 'October 31', event: 'Provisional Rankings Published' },
      { date: 'Late December', event: 'First Installment Disbursed (50%)' },
      { date: 'Late June', event: 'Second Installment Disbursed (50%)' }
    ],
    maintenanceRules: [
      'Year 1: Must pass 20 ECTS credits by August 10th to keep the money.',
      'Year 2: Must pass 80 ECTS credits to renew for the second year.',
      'Bonus: An extra 15 "Bonus Credits" can be used across your degree if you fall short.'
    ],
    disbursementMethod: 'Bank transfer strictly to an Italian IBAN (e.g., Intesa Sanpaolo XME, Buddybank, or a prepaid card with IBAN like PostePay Evolution).'
  },
  {
    id: '2', name: 'Veneto Scholarship (ESU)', amount: 'Up to €7,013/yr', amountValue: 7013,
    description: 'Regional funding for Univ of Padua, Verona, and Ca\' Foscari Venice. Highly dependent on ISEE.',
    deadline: '2025-08-30', requiredDocs: ['ISEE Parificato', 'Admission Letter', 'Passport'],
    previousWinners: 2800, acceptanceRate: 65, eligibility: 'eligible', matchPercent: 78,
    country: 'Italy',
    eligibleUniversities: ['University of Padua', 'Ca\' Foscari University of Venice', 'University of Verona'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Computer Science', 'Data Science', 'Business', 'Psychology'],
    financialBreakdown: [
      { label: 'Off-site Student Cash', amount: '€3,513/yr', type: 'upfront' },
      { label: 'Housing Value', amount: '€2,500/yr', type: 'waiver' },
      { label: 'Free Meals', amount: '€1,000/yr', type: 'waiver' }
    ],
    consultantSecret: 'Unlike Tuscany, Veneto factors in your academic merit (30%) alongside your ISEE (70%) for first-year master\'s students. Also, the Veneto region often runs out of funds. You might be declared "Eligible but not beneficiary" (Idoneo non beneficiario), meaning you get free tuition and meals, but NO cash until more regional funds are unlocked in Spring.',
    applicationSteps: [
      { step: 1, title: 'Legalize Financials', description: 'Same process as all Italian regional scholarships: get income/property docs legalized.' },
      { step: 2, title: 'Request ISEE Parificato at CAF', description: 'Padua provides a specific list of affiliated CAF offices (like CAF CISL Veneto). Use their specific portal.' },
      { step: 3, title: 'Apply via UNIWEB', description: 'Padua students must apply through the UNIWEB portal, not a separate ESU portal.', link: 'https://uniweb.unipd.it/' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'Mid July', event: 'UNIWEB Application Opens' },
      { date: 'August 30', event: 'Application Deadline' },
      { date: 'November 15', event: 'Deadline to submit Rental Contract' },
      { date: 'December', event: 'First Installment (if funds are available)' }
    ],
    maintenanceRules: [
      'Year 1: 20 ECTS by August 10th.',
      'Year 2: 80 ECTS by August 10th.',
      'Failure to meet first-year credits will trigger an automatic debt collection procedure from the university.'
    ],
    disbursementMethod: 'Direct deposit into an Italian bank account. The University of Padua often issues a student ID card that doubles as a prepaid FlashUp Studio card with an IBAN.'
  },
  {
    id: '3', name: 'Lazio DiSCo', amount: 'Up to €6,656/yr', amountValue: 6656,
    description: 'Regional scholarship for Sapienza, Tor Vergata, and Roma Tre. Vital for living in Rome.',
    deadline: '2025-07-20 (Expected)', requiredDocs: ['ISEE Parificato', 'Codice Fiscale', 'Legalized Docs'],
    previousWinners: 4100, acceptanceRate: 72, eligibility: 'eligible', matchPercent: 82,
    country: 'Italy',
    eligibleUniversities: ['Sapienza University of Rome', 'Tor Vergata', 'Roma Tre University'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Artificial Intelligence', 'Architecture', 'Economics'],
    financialBreakdown: [
      { label: 'Cash Stipend', amount: '€6,656/yr', type: 'upfront' },
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Lazio DiSCo has the earliest deadline in Italy (usually July). You MUST apply even if you haven\'t received your visa or admission yet. Furthermore, Lazio DiSCo pays the first installment very late (often late December). You must have enough personal savings to survive in Rome from September to December.',
    applicationSteps: [
      { step: 1, title: 'Pre-register on DiSCo Portal', description: 'You can register using just your passport and temporary Codice Fiscale.', link: 'http://www.laziodisco.it/' },
      { step: 2, title: 'Submit Application (July)', description: 'Fill out the online application before the July deadline. You can upload the ISEE later.' },
      { step: 3, title: 'Submit Legalized Documents (December)', description: 'Lazio requires you to physically mail or hand-deliver your legalized consular documents to their Rome office by December.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'June', event: 'Bando (Call for applications) published' },
      { date: 'July 20', event: 'Application Deadline (Very Early!)' },
      { date: 'October', event: 'Rankings Published' },
      { date: 'Late December', event: 'First Installment Paid' }
    ],
    maintenanceRules: [
      'First year: 20 ECTS required to retain the scholarship.',
      'Second year: 80 ECTS.',
      'Strict verification of original legalized documents; failure to mail them results in immediate cancellation.'
    ],
    disbursementMethod: 'Wire transfer to a SEPA bank account. Italian bank account is highly recommended.'
  },
  {
    id: '4', name: 'MAECI (Invest Your Talent)', amount: '€8,100/yr', amountValue: 8100,
    description: 'Prestigious Italian government scholarship covering tuition, €900/month stipend, and an internship.',
    deadline: '2025-03-01', requiredDocs: ['Transcript', 'IELTS Score', 'SOP', 'Video Introduction'],
    previousWinners: 300, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 45,
    country: 'Italy',
    eligibleUniversities: ['Politecnico di Milano', 'Politecnico di Torino', 'Bocconi', 'Luiss', 'Padua', 'Sapienza'],
    eligibleCourses: ['Engineering', 'Advanced Technologies', 'Architecture', 'Design', 'Economics', 'Management'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '€900/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'IYT is highly competitive. The secret weapon is the 1-minute video introduction. Do not just read your SOP. Talk about how your specific engineering/business skills will foster trade relations between Italy and your home country. That is the true goal of MAECI.',
    applicationSteps: [
      { step: 1, title: 'Check University Eligibility', description: 'Only specific English-taught Master\'s degrees at specific universities are part of the IYT program.' },
      { step: 2, title: 'Apply for Admission', description: 'You must apply for university admission FIRST.' },
      { step: 3, title: 'Submit IYT Application', description: 'Apply on the Invest Your Talent in Italy portal with your application receipt.', link: 'https://investyourtalentapplication.esteri.it/' }
    ],
    documentChecklist: [
      { name: '1-Minute Video', consultantTip: 'Keep it professional, well-lit, and focus heavily on Italy-Home Country economic/academic relations.', isMandatory: true },
      { name: 'Academic Transcript', consultantTip: 'GPA must be very high.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Call opens' },
      { date: 'March 1', event: 'Application Deadline' },
      { date: 'June', event: 'Winners Announced' },
      { date: 'October', event: 'Monthly payments begin' }
    ],
    maintenanceRules: [
      'You must pass all exams on time with excellent grades.',
      'You MUST complete a 3-month full-time internship at an Italian company (the program will help match you).'
    ],
    disbursementMethod: 'Paid monthly (€900) directly to an Italian bank account. Usually processed every 2-3 months in bulk.'
  },
  {
    id: '5', name: 'EDISU Piemonte', amount: 'Up to €7,222/yr', amountValue: 7222,
    description: 'Regional scholarship for Politecnico di Torino and Univ of Turin.',
    deadline: '2025-08-25', requiredDocs: ['ISEE Parificato', 'Transcript', 'Rental Contract'],
    previousWinners: 3500, acceptanceRate: 65, eligibility: 'eligible', matchPercent: 80,
    country: 'Italy',
    eligibleUniversities: ['Politecnico di Torino', 'University of Turin', 'University of Eastern Piedmont'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Engineering', 'Architecture', 'Computer Science'],
    financialBreakdown: [
      { label: 'Cash Stipend', amount: '€3,611/yr', type: 'upfront' },
      { label: 'Housing Value (if won)', amount: '€2,500/yr', type: 'waiver' }
    ],
    consultantSecret: 'For PoliTo students: EDISU prioritizes housing for first-year students, but they almost never have enough rooms. If you don\'t get a dorm, you must secure a private registered rental contract in Turin by November 15th to get the "Off-site" cash. If you stay in an Airbnb, you will be downgraded to "Commuter" status (€3,598/yr).',
    applicationSteps: [
      { step: 1, title: 'CAF ISEE Calculation', description: 'Use an authorized CAF in Turin (e.g., CAF CISL Torino).' },
      { step: 2, title: 'EDISU Portal Application', description: 'Submit the application online and declare if you are applying for housing.', link: 'https://www.edisu.piemonte.it/' },
      { step: 3, title: 'Submit Lease Agreement', description: 'Upload your "Contratto di Locazione Registrato" before the November deadline.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July', event: 'Application Opens' },
      { date: 'August 25', event: 'Application Deadline' },
      { date: 'November 15', event: 'Rental Contract Deadline' },
      { date: 'Late December', event: 'First Payment' }
    ],
    maintenanceRules: [
      'Year 1: 20 ECTS required by August 10th.',
      'Failure to meet this triggers immediate debt collection and blocks university graduation.'
    ],
    disbursementMethod: 'Bank transfer to an Italian IBAN.'
  },
  {
    id: '6', name: 'DAAD EPOS Scholarship', amount: '€11,208/yr', amountValue: 11208,
    description: 'Prestigious German scholarship for development-related postgraduate courses.',
    deadline: '2025-09-30 (Varies by Univ)', requiredDocs: ['Europass CV', 'Employer Ref', 'DAAD Form'],
    previousWinners: 2000, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 52,
    country: 'Germany',
    eligibleUniversities: ['RWTH Aachen', 'TU Berlin', 'University of Bonn', 'TU Munich (Specific Programs)'],
    eligibleCourses: ['Development Economics', 'Engineering', 'Public Health', 'Environmental Science', 'Mathematics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '€934/mo', type: 'monthly' },
      { label: 'Flight Allowance', amount: '€1,000', type: 'upfront' },
      { label: 'Health Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'DAAD EPOS strictly requires exactly TWO YEARS of relevant professional work experience. If you have 1 year and 11 months, you will be rejected automatically. Your employer reference letter must explicitly state your dates of employment to the exact day.',
    applicationSteps: [
      { step: 1, title: 'Find EPOS Program', description: 'You can only apply to courses listed in the official DAAD EPOS brochure.' },
      { step: 2, title: 'Prepare DAAD Forms', description: 'Download the DAAD application form. Must be hand-signed with the current date.' },
      { step: 3, title: 'Apply via University', description: 'Do NOT send documents to DAAD. You apply directly to the specific university coordinator.' }
    ],
    documentChecklist: [{ name: 'Hand-signed DAAD Application Form', consultantTip: 'Must be downloaded from the DAAD portal, filled out, and physically hand-signed with the current date.', isMandatory: true },{ name: 'Hand-signed Europass CV', consultantTip: 'Must use the official European Europass format. MUST be hand-signed and dated on the last page. Any other CV format is instantly rejected.', isMandatory: true },{ name: 'Hand-signed Letter of Motivation (Max 2 pages)', consultantTip: 'Must explicitly detail why you chose the specific EPOS program and how it relates to development issues in your home country.', isMandatory: true },{ name: 'Employer Reference Letter', consultantTip: 'MUST be on company letterhead, hand-signed, and stamped. It MUST state your exact role and dates of employment (DAAD strictly requires exactly 2 years of professional experience).', isMandatory: true },{ name: 'Certificate of Employment', consultantTip: 'Official proof of your current employment status. Some programs require a guarantee of re-employment after your return.', isMandatory: true },{ name: 'Academic Transcripts & Degree Certificate', consultantTip: 'Certified copies with English/German translations.', isMandatory: true },{ name: 'English/German Language Certificate', consultantTip: 'IELTS (usually 6.0+) or German test scores, depending on the program language.', isMandatory: true }],
    timeline: [
      { date: 'Varies', event: 'Depends entirely on the specific university program.' },
      { date: 'September - December', event: 'Typical deadlines for the next year\'s intake.' },
      { date: 'February', event: 'Selection results announced.' }
    ],
    maintenanceRules: [
      'Maintain standard academic progress.',
      'Must complete a mandatory German language course (often funded by DAAD prior to the start of the master\'s).'
    ],
    disbursementMethod: 'Monthly direct deposits into a German bank account (e.g., Sparkasse, N26, Deutsche Bank).'
  },
  {
    id: '7', name: 'Erasmus Mundus Joint Masters (EMJM)', amount: '€24,000/yr', amountValue: 24000,
    description: 'The holy grail of European scholarships. Full ride to study in 2+ European countries.',
    deadline: '2025-01-15', requiredDocs: ['Transcript', 'IELTS', 'SOP', '2 LORs', 'Proof of Residence'],
    previousWinners: 2750, acceptanceRate: 5, eligibility: 'not-eligible', matchPercent: 15,
    country: 'Europe (Multiple)',
    eligibleUniversities: ['Sorbonne', 'PoliMi', 'KU Leuven', 'KTH Royal', 'And hundreds more in consortiums'],
    eligibleCourses: ['Joint Masters', 'Data Science', 'Materials Engineering', 'Marine Biology', 'Public Policy'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '€1,400/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'Erasmus Mundus evaluates your "Proof of Residence" very strictly to ensure geographic diversity (they cannot give all scholarships to one nationality). Provide a highly compelling Motivation Letter that connects your past research to the specific consortium\'s goals. Publish a research paper if possible—it acts as a massive multiplier for your application score.',
    applicationSteps: [
      { step: 1, title: 'Browse EMJM Catalogue', description: 'Find up to 3 programs that match your bachelor\'s degree perfectly.', link: 'https://www.eacea.ec.europa.eu/scholarships/erasmus-mundus-catalogue_en' },
      { step: 2, title: 'Prepare Documents', description: 'Each program has a different consortium website and different document requirements.' },
      { step: 3, title: 'Submit Application', description: 'Apply directly on the consortium\'s website by January.' }
    ],
    documentChecklist: [{ name: 'Proof of Residence (CRITICAL)', consultantTip: 'Must be issued within 12 months of the deadline. Usually a certificate from your municipality, employer, or university. EMJM uses this to ensure geographic diversity quotas. If invalid, you are instantly disqualified.', isMandatory: true },{ name: 'Curriculum Vitae (Europass format)', consultantTip: 'Highly recommended to use the Europass format.', isMandatory: true },{ name: 'Motivation Letter', consultantTip: 'Tailor it to the specific consortium. Explain why you want to study in the exact 2 or 3 countries the program operates in.', isMandatory: true },{ name: 'Two Recommendation Letters', consultantTip: 'From professors or employers.', isMandatory: true },{ name: 'English Language Certificate', consultantTip: 'Usually IELTS 6.5+ or TOEFL equivalent.', isMandatory: true },{ name: 'Academic Transcripts & Diploma', consultantTip: 'Original and translated copies.', isMandatory: true }],
    timeline: [
      { date: 'October', event: 'Catalogue Updated and Applications Open' },
      { date: 'Jan - Feb', event: 'Deadlines (varies by consortium)' },
      { date: 'April', event: 'Selection results and main list published' },
      { date: 'September', event: 'Program starts and first stipend paid' }
    ],
    maintenanceRules: [
      'You must successfully pass all modules in the mobility path.',
      'You must not hold any other EU-funded scholarship concurrently.'
    ],
    disbursementMethod: 'Usually paid via a pre-loaded bank card provided by the consortium or directly into a European SEPA bank account you open upon arrival.'
  },
  {
    id: '8', name: 'ER.GO Scholarship', amount: '€7,000/yr', amountValue: 7000,
    description: 'Regional scholarship for Emilia-Romagna (University of Bologna, Parma, Modena).',
    deadline: '2025-09-04', requiredDocs: ['Legalized Income', 'Codice Fiscale'],
    previousWinners: 3500, acceptanceRate: 75, eligibility: 'eligible', matchPercent: 85,
    country: 'Italy',
    eligibleUniversities: ['University of Bologna', 'University of Parma', 'University of Modena and Reggio Emilia', 'University of Ferrara'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Data Science', 'Automotive Engineering', 'Architecture'],
    financialBreakdown: [
      { label: 'Cash Stipend', amount: '€3,500/yr', type: 'upfront' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'ER.GO is one of the strictest regions regarding document translation. If you are from India, Pakistan, or Bangladesh, ER.GO absolutely REQUIRES the income translation to be done by the Italian Embassy itself (Legalization + Translation). Do not use local translators, they will reject your application in November, leaving you to pay full tuition.',
    applicationSteps: [
      { step: 1, title: 'Consular Legalization', description: 'Get all family financial documents legalized strictly by the Italian Embassy.' },
      { step: 2, title: 'ER.GO Portal', description: 'Register on the ER.GO Dossier Utente portal.', link: 'https://www.er-go.it/' },
      { step: 3, title: 'Submit Economic Benefits Form', description: 'Complete the online application and upload the legalized dossier.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July', event: 'Application Opens' },
      { date: 'September 4', event: 'Application Deadline' },
      { date: 'Late October', event: 'Rankings Published' },
      { date: 'Late December', event: 'First Payment' }
    ],
    maintenanceRules: [
      'Year 1: 20 ECTS required by August 10th.',
      'Uncertified translations lead to automatic revocation of the scholarship.'
    ],
    disbursementMethod: 'Bank transfer strictly to an Italian IBAN.'
  }
,

  {
    id: '9', name: 'Fulbright Foreign Student Program', amount: 'Full Ride (Tuition + Living)', amountValue: 60000,
    description: 'The most prestigious US government scholarship covering full tuition, airfare, living stipend, and health insurance.',
    deadline: '2025-05-15 (Varies by country)', requiredDocs: ['GRE/TOEFL', 'SOP', 'Personal Statement', '3 LORs'],
    previousWinners: 4000, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 25,
    country: 'USA',
    eligibleUniversities: ['All US Universities (Placed by Fulbright)'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Engineering', 'Humanities', 'Public Policy', 'Data Science'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '~$1,500 - $2,500/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Airfare & Health', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Fulbright requires a strict 2-year home-country physical presence requirement (J-1 Visa Section 212(e)). You MUST return to your home country for 2 years after graduating before you can apply for an H-1B or Green Card. Also, you do NOT apply to universities yourself; the Institute of International Education (IIE) places you based on your profile.',
    applicationSteps: [
      { step: 1, title: 'Find Country Deadline', description: 'Deadlines vary wildly depending on your home country (between Feb and Oct).' },
      { step: 2, title: 'Submit Initial Application', description: 'Requires an extensive Personal Statement detailing your leadership potential and cultural ambassador capabilities.' },
      { step: 3, title: 'Embassy Interview', description: 'Shortlisted candidates are interviewed by a panel at the US Embassy.', link: 'https://foreign.fulbrightonline.org/' }
    ],
    documentChecklist: [{ name: 'Study/Research Objective (SOP)', consultantTip: 'Must clearly outline what you plan to study and EXACTLY how it will benefit your home country upon your mandatory return. Be highly specific.', isMandatory: true },{ name: 'Personal Statement', consultantTip: 'A narrative essay detailing your personal history, family background, influences, and what drives you. Focus on resilience and cultural ambassadorship.', isMandatory: true },{ name: 'Three Letters of Recommendation', consultantTip: 'At least one academic and one professional. They must attest to your leadership potential.', isMandatory: true },{ name: 'Official Academic Transcripts', consultantTip: 'Include diplomas and mark sheets from all post-secondary institutions.', isMandatory: true },{ name: 'GRE/GMAT and TOEFL/IELTS Scores', consultantTip: 'Required by almost all US universities for placement. Fulbright may provide a voucher to take these tests if you pass the initial stage.', isMandatory: true },{ name: 'Writing Sample', consultantTip: 'Required mostly for PhD or Humanities/Arts Master\'s applicants.', isMandatory: false }],
    timeline: [
      { date: 'March - May', event: 'Application Deadlines' },
      { date: 'August - October', event: 'Interviews at US Embassy' },
      { date: 'Next Fall', event: 'Depart for the US' }
    ],
    maintenanceRules: [
      'Maintain excellent academic standing.',
      'Must act as a cultural ambassador.'
    ],
    disbursementMethod: 'Direct deposit via IIE.'
  },
  {
    id: '10', name: 'Chevening Scholarship', amount: 'Full Ride (Tuition + Living)', amountValue: 35000,
    description: 'UK Government’s global scholarship program for outstanding emerging leaders to pursue a one-year Master’s.',
    deadline: '2024-11-05 (Reopens Aug 2025)', requiredDocs: ['Unconditional Offer', '4 Essays', '2 LORs'],
    previousWinners: 1500, acceptanceRate: 2, eligibility: 'maybe', matchPercent: 30,
    country: 'UK',
    eligibleUniversities: ['Oxford', 'Cambridge', 'Imperial College', 'UCL', 'LSE', 'All UK Universities'],
    eligibleCourses: ['All 1-Year Masters', 'Public Policy', 'Law', 'Engineering', 'Economics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '£1,300 - £1,600/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Chevening is purely about LEADERSHIP and NETWORKING. Your 4 essays (Leadership, Networking, Studying in the UK, Career Plan) make or break the application. You must prove exactly how you will lead change in your home country. Like Fulbright, there is a mandatory 2-year return requirement.',
    applicationSteps: [
      { step: 1, title: 'Apply via Chevening Portal', description: 'Submit your 4 essays. You must select 3 eligible UK Master\'s courses.' },
      { step: 2, title: 'Apply to UK Universities', description: 'You must apply independently to your 3 chosen courses and secure an unconditional offer by July.' },
      { step: 3, title: 'Embassy Interview', description: 'If shortlisted, you will interview at the British High Commission.' }
    ],
    documentChecklist: [{ name: 'Valid Passport/National ID', consultantTip: 'Must be valid for the duration of the scholarship.', isMandatory: true },{ name: 'University Transcripts and Degree Certificates', consultantTip: 'Original copies, translated to English if necessary.', isMandatory: true },{ name: 'Three Chosen Master\'s Course Choices', consultantTip: 'You must select three eligible UK Master\'s courses. You cannot change these later!', isMandatory: true },{ name: 'Two Reference Letters (Professional/Academic)', consultantTip: 'Must be written in English. They should specifically address your leadership and networking skills, not just academic ability.', isMandatory: true },{ name: 'Four Chevening Essays (500 words each)', consultantTip: 'Leadership & Influence, Networking, Studying in the UK, and Career Plan. Use the STAR framework (Situation, Task, Action, Result) for the leadership essay.', isMandatory: true },{ name: 'Unconditional Offer Letter from UK University', consultantTip: 'You must secure at least one unconditional offer from your three course choices by mid-July.', isMandatory: true }],
    timeline: [
      { date: 'August', event: 'Applications Open' },
      { date: 'November', event: 'Applications Close' },
      { date: 'Feb - April', event: 'Interviews' },
      { date: 'June', event: 'Final Results' }
    ],
    maintenanceRules: [
      'Pass the 1-year Master\'s degree.',
      'Return to home country for 2 years immediately after.'
    ],
    disbursementMethod: 'Monthly direct debit to a UK bank account.'
  },
  {
    id: '11', name: 'Vanier Canada Graduate Scholarships', amount: 'CAD $50,000/yr', amountValue: 50000,
    description: 'Canada’s most prestigious PhD scholarship, designed to attract world-class doctoral students.',
    deadline: '2025-10-30', requiredDocs: ['Research Proposal', 'Leadership Statement', 'Transcripts'],
    previousWinners: 166, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 10,
    country: 'Canada',
    eligibleUniversities: ['University of Toronto', 'UBC', 'McGill', 'University of Waterloo'],
    eligibleCourses: ['PhD Programs only', 'Health Research', 'Natural Sciences', 'Engineering'],
    financialBreakdown: [
      { label: 'Stipend', amount: 'CAD $50,000/yr for 3 years', type: 'upfront' }
    ],
    consultantSecret: 'You cannot apply directly to the Vanier CGS. You must be NOMINATED by the Canadian university you are applying to. Therefore, you must contact potential supervisors 6-8 months in advance and convince them that your research profile is worthy of a Vanier nomination.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Secure support from a faculty member at a Canadian university with a Vanier quota.' },
      { step: 2, title: 'Internal Nomination', description: 'Complete the internal university application. The university selects the best to forward to the national committee.' },
      { step: 3, title: 'Final Review', description: 'The tri-agency committee reviews nominees.' }
    ],
    documentChecklist: [
      { name: 'Personal Leadership Statement', consultantTip: 'They look for "academic excellence, research potential, and leadership". Your leadership narrative must be as strong as your publications.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Maximum 2 pages detailing the exact methodology and impact of your PhD.', isMandatory: true }
    ],
    timeline: [
      { date: 'Summer', event: 'Contact Supervisors' },
      { date: 'September', event: 'Internal University Deadlines' },
      { date: 'November', event: 'National Deadline' },
      { date: 'April', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain outstanding progress in PhD research.',
      'Live in Canada for the duration of the scholarship.'
    ],
    disbursementMethod: 'Administered via the university\'s graduate funding office.'
  },
  {
    id: '12', name: 'Swiss Government Excellence Scholarships', amount: 'CHF 1,920/mo', amountValue: 23000,
    description: 'Promotes international exchange and research cooperation between Switzerland and over 180 other countries.',
    deadline: '2025-11-30 (Varies by country)', requiredDocs: ['Research Proposal', 'Host Professor Letter', 'CV'],
    previousWinners: 350, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 40,
    country: 'Switzerland',
    eligibleUniversities: ['ETH Zurich', 'EPFL', 'University of Zurich', 'University of Geneva'],
    eligibleCourses: ['PhD', 'Postdocs', 'Research Fellowships', 'Arts Masters (specific countries)'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'CHF 1,920/mo', type: 'monthly' },
      { label: 'Health Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship is primarily for PhDs and Researchers, NOT for standard Master\'s degrees (except for Arts students). The absolute most critical document is the "Letter of Invitation" from a Swiss professor who agrees to host and supervise your research.',
    applicationSteps: [
      { step: 1, title: 'Contact a Swiss Professor', description: 'You must secure a host professor willing to supervise your research BEFORE applying.' },
      { step: 2, title: 'Obtain Application Package', description: 'You must email the Swiss Embassy in your home country to get the official application forms.' },
      { step: 3, title: 'Submit Physical Dossier', description: 'Applications must often be submitted physically in duplicate to the Swiss Embassy.' }
    ],
    documentChecklist: [
      { name: 'Invitation Letter from Host Professor', consultantTip: 'Must be on official university letterhead stating they will provide lab space and supervision.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Must use the official FCS proposal form (max 5 pages).', isMandatory: true }
    ],
    timeline: [
      { date: 'August', event: 'Call for Proposals opens' },
      { date: 'Oct - Dec', event: 'Submission Deadlines at Embassies' },
      { date: 'May', event: 'Final Selection by FCS' }
    ],
    maintenanceRules: [
      'Research progress must be satisfactory.',
      'Must reside in Switzerland.'
    ],
    disbursementMethod: 'Paid monthly into a Swiss bank account.'
  },
  {
    id: '13', name: 'Australia Awards Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 45000,
    description: 'Funded by the Australian Government to contribute to the development needs of partner countries.',
    deadline: '2025-04-30', requiredDocs: ['OAS Application', 'Birth Certificate', 'English Score'],
    previousWinners: 1000, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 35,
    country: 'Australia',
    eligibleUniversities: ['University of Melbourne', 'UNSW', 'University of Sydney', 'Monash University'],
    eligibleCourses: ['Masters', 'Bachelors (some countries)', 'Agriculture', 'Public Health', 'Education'],
    financialBreakdown: [
      { label: 'CLE (Contribution to Living Exp)', amount: 'AUD $30,000/yr', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Like Fulbright and Chevening, the Australia Awards mandate a 2-year return home policy. The key to winning is aligning your proposed study explicitly with the bilateral development goals between Australia and your home country (e.g., climate change, gender equality, health).',
    applicationSteps: [
      { step: 1, title: 'Check Country Eligibility', description: 'Available mostly to developing nations in the Indo-Pacific, Africa, and Middle East.' },
      { step: 2, title: 'Apply via OASIS', description: 'Submit via the Online Australia Scholarships Information System.' },
      { step: 3, title: 'Interview', description: 'Shortlisted candidates attend an interview and writing test.' }
    ],
    documentChecklist: [
      { name: 'Development Impact Plan', consultantTip: 'Must clearly outline how you will use the skills to develop your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1', event: 'Applications Open' },
      { date: 'April 30', event: 'Applications Close' },
      { date: 'June - July', event: 'Interviews' },
      { date: 'August', event: 'Results' }
    ],
    maintenanceRules: [
      'Maintain satisfactory academic progress.',
      'Return home for 2 years post-graduation.'
    ],
    disbursementMethod: 'Fortnightly direct deposit.'
  }

,

  {
    id: '14', name: 'Eiffel Excellence Scholarship', amount: '€1,181/mo + Flights', amountValue: 14172,
    description: 'Prestigious French government scholarship to attract top foreign students for Master\'s and PhD programs.',
    deadline: '2025-01-10', requiredDocs: ['Academic Excellence Proof', 'Motivation Letter', 'Language Certificate'],
    previousWinners: 350, acceptanceRate: 6, eligibility: 'maybe', matchPercent: 40,
    country: 'France',
    eligibleUniversities: ['Sciences Po', 'Sorbonne', 'Ecole Polytechnique', 'All French Universities'],
    eligibleCourses: ['Engineering', 'Management', 'Law', 'Political Science'],
    financialBreakdown: [
      { label: 'Monthly Allowance', amount: '€1,181/mo', type: 'monthly' },
      { label: 'International Return Flight', amount: 'Covered', type: 'upfront' },
      { label: 'Health Insurance', amount: 'Campus France Coverage', type: 'waiver' }
    ],
    consultantSecret: 'You CANNOT apply for the Eiffel Scholarship directly. Your chosen French university must nominate you. If you apply to two different French universities and they BOTH nominate you for the Eiffel Scholarship, you will be instantly disqualified! Pick one university to back you.',
    applicationSteps: [
      { step: 1, title: 'Apply to a French University', description: 'Apply early (Oct/Nov) and explicitly tell the admissions office you want to be nominated for Eiffel.' },
      { step: 2, title: 'University Nomination', description: 'The university reviews your profile and submits the application to Campus France on your behalf.' },
      { step: 3, title: 'Campus France Evaluation', description: 'Jury evaluates based purely on academic excellence (top 10% of class minimum).' }
    ],
    documentChecklist: [
      { name: 'Transcripts & Ranking', consultantTip: 'If your university does not provide a ranking, get a signed letter from the Dean stating you are in the top X% of your cohort. This is crucial for Eiffel.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Contact French universities for nomination' },
      { date: 'January 10', event: 'Campus France Deadline' },
      { date: 'April', event: 'Results published' }
    ],
    maintenanceRules: ['Must maintain full-time enrollment.'],
    disbursementMethod: 'Managed by Campus France via a French bank account.'
  },
  {
    id: '15', name: 'Knight-Hennessy Scholars', amount: 'Full Ride to Stanford', amountValue: 90000,
    description: 'A fully endowed graduate fellowship at Stanford University aiming to develop a multidisciplinary community of global leaders.',
    deadline: '2024-10-09 (Reopens Summer 2025)', requiredDocs: ['Stanford Grad Application', 'KHS Application', 'Video Story'],
    previousWinners: 90, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'USA',
    eligibleUniversities: ['Stanford University'],
    eligibleCourses: ['All Graduate Degrees (JD, MA, MBA, MD, MFA, MS, PhD)'],
    financialBreakdown: [
      { label: 'Tuition & Fees', amount: 'Full Coverage', type: 'waiver' },
      { label: 'Living & Academic Stipend', amount: '~$40,000/yr', type: 'upfront' },
      { label: 'Travel Ticket', amount: '1 Annual Trip Home', type: 'upfront' }
    ],
    consultantSecret: 'You must submit TWO separate applications: one to the specific Stanford degree program, and one to Knight-Hennessy. If Stanford rejects your degree application, your KHS application is automatically dead. The KHS "Video Story" (where you teach the committee something in 2 minutes) is where most applicants fail by being too academic instead of showing personality.',
    applicationSteps: [
      { step: 1, title: 'Apply to KHS', description: 'Submit the separate Knight-Hennessy application by October.' },
      { step: 2, title: 'Apply to Stanford Degree', description: 'Submit the standard graduate application to your chosen department.' },
      { step: 3, title: 'Immersion Weekend', description: 'Finalists are invited to Stanford for an intense weekend of interviews and group activities.' }
    ],
    documentChecklist: [
      { name: 'Connect the Dots Essay', consultantTip: 'They want to know exactly how your past experiences connect to your future goals of driving global change.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'KHS Deadline' },
      { date: 'January', event: 'Finalist Notifications' },
      { date: 'March', event: 'Immersion Weekend' }
    ],
    maintenanceRules: ['Must remain in good academic standing and participate in KHS leadership programming.'],
    disbursementMethod: 'Administered by Stanford University Financial Aid Office.'
  },
  {
    id: '16', name: 'MEXT Scholarship (Monbukagakusho)', amount: '¥144,000/mo + Flights', amountValue: 12000,
    description: 'Funded by the Japanese Government for international students. Covers everything and requires no prior Japanese language skills.',
    deadline: '2025-05-30 (Embassy Track)', requiredDocs: ['Research Proposal', 'Medical Certificate', 'Field of Study form'],
    previousWinners: 5000, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 35,
    country: 'Japan',
    eligibleUniversities: ['University of Tokyo', 'Kyoto University', 'Osaka University', 'Tohoku University'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Undergraduate (Separate Track)'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '¥144,000/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Airfare', amount: 'Round-trip covered', type: 'upfront' }
    ],
    consultantSecret: 'The "Embassy Track" requires you to pass written exams at the Japanese Embassy in your home country (English and sometimes Japanese/Math). If you pass, you get a "Preliminary Certificate" and MUST contact Japanese professors to secure a Letter of Provisional Acceptance. Do NOT mass email professors before passing the embassy stage.',
    applicationSteps: [
      { step: 1, title: 'Embassy Application', description: 'Submit hard copies of documents to your local Japanese embassy.' },
      { step: 2, title: 'Written Exams & Interview', description: 'Take exams at the embassy. Past papers are available online.' },
      { step: 3, title: 'Contact Universities', description: 'If you pass, contact professors to get maximum 2 Letters of Provisional Acceptance.' }
    ],
    documentChecklist: [
      { name: 'Placement Preference Form', consultantTip: 'You must list 3 universities. Pick at least one lower-ranked National University to maximize chances.', isMandatory: true },
      { name: 'Research Plan', consultantTip: 'Japanese professors love highly detailed methodology. Do not be vague.', isMandatory: true }
    ],
    timeline: [
      { date: 'May', event: 'Application opens at Embassy' },
      { date: 'June/July', event: 'Exams and Interviews' },
      { date: 'August', event: 'Contact Japanese Universities' },
      { date: 'April or October (Next Year)', event: 'Arrival in Japan' }
    ],
    maintenanceRules: ['Must pass a mandatory 6-month Japanese language preparatory course upon arrival.'],
    disbursementMethod: 'Paid monthly via Japan Post Bank (Yucho).'
  },
  {
    id: '17', name: 'Commonwealth Master’s Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 30000,
    description: 'For candidates from eligible lower and upper middle income Commonwealth countries to study in the UK.',
    deadline: '2024-10-15 (Reopens Sept 2025)', requiredDocs: ['Nominating Agency Proof', 'References', 'Transcripts'],
    previousWinners: 800, acceptanceRate: 4, eligibility: 'maybe', matchPercent: 20,
    country: 'UK',
    eligibleUniversities: ['All UK Universities participating in the scheme'],
    eligibleCourses: ['Science & Tech', 'Health Systems', 'Global Prosperity', 'Peace & Governance'],
    financialBreakdown: [
      { label: 'Stipend', amount: '£1,347/mo (£1,652 in London)', type: 'monthly' },
      { label: 'Tuition', amount: 'Full Waiver', type: 'waiver' },
      { label: 'Warm Clothing Allowance', amount: 'Once upon arrival', type: 'upfront' }
    ],
    consultantSecret: 'You must apply through a Nominating Agency in your home country (e.g., the Ministry of Education) OR selected NGOs. They act as gatekeepers. If your country\'s agency doesn\'t nominate you, the UK commission won\'t even see your application.',
    applicationSteps: [
      { step: 1, title: 'Check Agency Deadlines', description: 'Your national nominating agency may have a deadline WEEKS before the official UK portal deadline.' },
      { step: 2, title: 'Apply to UK Portal', description: 'Submit the application on the CSC system.' },
      { step: 3, title: 'Apply to Universities', description: 'Secure admission to UK universities simultaneously.' }
    ],
    documentChecklist: [
      { name: 'Development Impact Essay', consultantTip: 'You must map your study strictly to the UN Sustainable Development Goals (SDGs).', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Portal Opens' },
      { date: 'October', event: 'Portal Closes' },
      { date: 'March', event: 'Nominations Sent to UK' }
    ],
    maintenanceRules: ['Must return to your home country immediately after the scholarship ends.'],
    disbursementMethod: 'Directly to a UK bank account.'
  },
  {
    id: '18', name: 'Swedish Institute Scholarships (SISGP)', amount: 'SEK 12,000/mo', amountValue: 15000,
    description: 'Aimed at global professionals to pursue a Master\'s in Sweden and become future leaders.',
    deadline: '2025-02-28', requiredDocs: ['Proof of Work Experience', 'CV', 'Motivation Letter'],
    previousWinners: 300, acceptanceRate: 6, eligibility: 'maybe', matchPercent: 45,
    country: 'Sweden',
    eligibleUniversities: ['KTH', 'Chalmers', 'Lund', 'Uppsala', 'Karolinska'],
    eligibleCourses: ['Engineering', 'Sustainability', 'Public Health', 'IT'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'SEK 12,000/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship requires exactly 3,000 hours of documented work experience prior to the application deadline. Internships count, but you MUST use the strict Swedish Institute Work Experience Form signed and stamped by your employer. Custom letters are instantly rejected.',
    applicationSteps: [
      { step: 1, title: 'Apply via UniversityAdmissions.se', description: 'Submit your master application and pay the application fee by mid-January.' },
      { step: 2, title: 'Apply to SISGP', description: 'Apply for the scholarship in February using your university application number.' }
    ],
    documentChecklist: [
      { name: 'SI Work Experience Form', consultantTip: 'Mandatory template. Get HR to stamp and sign it physically.', isMandatory: true },
      { name: 'SI Reference Form', consultantTip: 'Must use the official template. One academic, one professional.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 15', event: 'University Application Deadline' },
      { date: 'February', event: 'SI Scholarship Portal Open' },
      { date: 'April', event: 'Admissions & Scholarship Results' }
    ],
    maintenanceRules: ['Maintain academic progress.'],
    disbursementMethod: 'Paid into a Swedish bank account via the university.'
  }

,

  {
    id: '19', name: 'DAAD Helmut-Schmidt-Programme', amount: '€934/mo + Flights', amountValue: 12000,
    description: 'German scholarship for future leaders in Public Policy and Good Governance. Covers full master\'s degrees.',
    deadline: '2025-07-31', requiredDocs: ['DAAD Form', 'Motivation Letter', 'Work Certificate'],
    previousWinners: 800, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 88,
    country: 'Germany',
    eligibleUniversities: ['Hertie School', 'University of Passau', 'University of Duisburg-Essen', 'Osnabrück University'],
    eligibleCourses: ['Public Policy', 'Development Studies', 'Governance', 'Economics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '€934/mo', type: 'monthly' },
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Travel & Health', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'You do not need to apply to the university separately! The application for the Helmut-Schmidt-Programme IS the university application. You can apply to a maximum of TWO universities from the list, and you must rank them clearly in your DAAD form.',
    applicationSteps: [
      { step: 1, title: 'Select Courses', description: 'Choose up to 2 master\'s courses from the official DAAD Helmut-Schmidt list.' },
      { step: 2, title: 'Prepare Documents', description: 'Write a single motivation letter explaining your course choices and how they tie to good governance.' },
      { step: 3, title: 'Submit to Universities', description: 'Send your complete DAAD application directly to the two universities, not to DAAD itself.' }
    ],
    documentChecklist: [
      { name: 'Single Motivation Letter', consultantTip: 'If you apply to two courses, do NOT write two letters. Write ONE letter explaining why Course 1 is your first priority and Course 2 is your backup.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Applications Open' },
      { date: 'July 31', event: 'Application Deadline' },
      { date: 'December', event: 'Interviews & Results' }
    ],
    maintenanceRules: ['Must attend a mandatory 6-month German language course before the master\'s starts.'],
    disbursementMethod: 'Monthly transfer to a German bank account.'
  },
  {
    id: '20', name: 'Manaaki New Zealand Scholarships', amount: 'Full Ride (Tuition + Living)', amountValue: 40000,
    description: 'Fully funded by the New Zealand government to build leaders in developing nations.',
    deadline: '2025-02-28', requiredDocs: ['Academic Records', 'Proof of Citizenship', 'English Score'],
    previousWinners: 1200, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 45,
    country: 'New Zealand',
    eligibleUniversities: ['University of Auckland', 'Massey University', 'University of Otago', 'Victoria University of Wellington'],
    eligibleCourses: ['Climate Change', 'Agriculture', 'Renewable Energy', 'Disaster Risk Management'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: 'NZ$531/week', type: 'monthly' },
      { label: 'Establishment Allowance', amount: 'NZ$3,000', type: 'upfront' },
      { label: 'Tuition', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Similar to Australia Awards, Manaaki heavily favors applicants who have at least 1-2 years of work experience in sectors relevant to their home country\'s developmental needs (like agriculture or renewable energy). Pure IT or Business applications are rarely selected unless tied to national development.',
    applicationSteps: [
      { step: 1, title: 'Eligibility Test', description: 'Complete the online portal questionnaire to confirm your country is eligible.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the MFAT portal. No need for a university offer letter at this stage.' },
      { step: 3, title: 'Psychometric Testing', description: 'Shortlisted candidates must pass an online cognitive and personality test.' }
    ],
    documentChecklist: [
      { name: 'Development Essays', consultantTip: 'Focus intensely on the "Reintegration Plan" - how you will use the degree back home.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Portal Opens & Closes' },
      { date: 'April', event: 'Psychometric Tests' },
      { date: 'June', event: 'Interviews' }
    ],
    maintenanceRules: ['Strict 2-year return home requirement post-graduation.'],
    disbursementMethod: 'Fortnightly living allowance.'
  },
  {
    id: '21', name: 'GREAT Scholarships', amount: '£10,000 Minimum', amountValue: 10000,
    description: 'Co-funded by the UK government and UK universities to offer significant tuition discounts for Master\'s students.',
    deadline: '2025-05-31 (Varies by Univ)', requiredDocs: ['University Offer Letter', 'GREAT Scholarship Essay'],
    previousWinners: 300, acceptanceRate: 35, eligibility: 'eligible', matchPercent: 92,
    country: 'UK',
    eligibleUniversities: ['University of Edinburgh', 'University of Manchester', 'Aston University', 'University of York'],
    eligibleCourses: ['All 1-Year Masters', 'Business', 'Law', 'Engineering', 'Arts'],
    financialBreakdown: [
      { label: 'Tuition Discount', amount: '£10,000', type: 'waiver' }
    ],
    consultantSecret: 'Unlike Chevening, GREAT Scholarships are specific to participating universities and countries. For example, the "GREAT Scholarship India" at the University of York will only have 2-3 spots. You MUST hold an offer of admission from the specific university before you can apply for their GREAT scholarship.',
    applicationSteps: [
      { step: 1, title: 'Find Participating Universities', description: 'Check the British Council website for the list of universities offering GREAT scholarships for your nationality.' },
      { step: 2, title: 'Get Admission', description: 'Apply to the university and receive a conditional/unconditional offer.' },
      { step: 3, title: 'Apply to the University Funding Portal', description: 'Submit the specific GREAT scholarship essay via the university\'s internal portal.' }
    ],
    documentChecklist: [
      { name: 'GREAT Essay', consultantTip: 'You must explain how you will act as an ambassador for the UK and your home country. Emphasize cultural exchange.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'University Applications' },
      { date: 'April - May', event: 'GREAT Scholarship Deadlines' },
      { date: 'June', event: 'Decisions Released' }
    ],
    maintenanceRules: ['Act as an alumni ambassador for the British Council.'],
    disbursementMethod: 'Direct deduction from the total tuition fee invoice.'
  },
  {
    id: '22', name: 'Bocconi Merit and International Awards', amount: 'Full Tuition Waiver', amountValue: 16500,
    description: 'Merit-based scholarships for outstanding international students enrolling in Bachelor\'s or Master\'s programs at Bocconi.',
    deadline: '2025-01-25 (Early Session)', requiredDocs: ['GMAT/GRE/Bocconi Test', 'GPA', 'CV'],
    previousWinners: 500, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 60,
    country: 'Italy',
    eligibleUniversities: ['Bocconi University'],
    eligibleCourses: ['Finance', 'Economics', 'Management', 'Data Science'],
    financialBreakdown: [
      { label: 'Merit Award', amount: '100% Tuition Waiver', type: 'waiver' },
      { label: 'International Award', amount: '50% Tuition Waiver', type: 'waiver' }
    ],
    consultantSecret: 'You do NOT submit a separate application for Bocconi Merit Awards! You are automatically evaluated when you apply for admission. The absolute biggest factor is your GMAT/GRE score (or the online Bocconi test). A stellar GMAT (700+) almost guarantees an award regardless of extracurriculars.',
    applicationSteps: [
      { step: 1, title: 'Take Standardized Tests', description: 'Crush the GMAT, GRE, or the proprietary Bocconi online test.' },
      { step: 2, title: 'Submit Admission App', description: 'Apply during the Early, Winter, or Spring sessions.' },
      { step: 3, title: 'Automatic Consideration', description: 'Wait for the admission result, which will include the scholarship offer if selected.' }
    ],
    documentChecklist: [
      { name: 'GMAT/GRE Score', consultantTip: 'This is a strict numbers game. High test score + High GPA = Merit Award.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Early Session Deadline' },
      { date: 'January', event: 'Winter Session Deadline' },
      { date: 'April', event: 'Spring Session Deadline' }
    ],
    maintenanceRules: ['Must maintain a specified minimum GPA and credit threshold each academic year to renew the waiver.'],
    disbursementMethod: 'Applied automatically to your tuition invoice.'
  },
  {
    id: '23', name: 'AAUW International Fellowships', amount: '$20,000 - $50,000', amountValue: 30000,
    description: 'For women pursuing full-time graduate or postdoctoral study in the US who are not US citizens or permanent residents.',
    deadline: '2024-11-15 (Reopens Aug 2025)', requiredDocs: ['Transcripts', 'Proof of Degree', 'Recommendations'],
    previousWinners: 250, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 85,
    country: 'USA',
    eligibleUniversities: ['All US Universities'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Postdoctoral Research'],
    financialBreakdown: [
      { label: 'Master\'s/First Professional', amount: '$20,000', type: 'upfront' },
      { label: 'Doctoral', amount: '$25,000', type: 'upfront' },
      { label: 'Postdoctoral', amount: '$50,000', type: 'upfront' }
    ],
    consultantSecret: 'The AAUW fellowship places a massive premium on your commitment to the empowerment of women and girls. If your SOP does not explicitly detail how your degree will help you advance women\'s issues in your home country, you will not win, even with a 4.0 GPA.',
    applicationSteps: [
      { step: 1, title: 'Pass Eligibility Quiz', description: 'Must be a non-US citizen woman intending to return to her home country.' },
      { step: 2, title: 'Submit Application', description: 'Complete the AAUW portal application before applying to US universities.' }
    ],
    documentChecklist: [
      { name: 'Empowerment Essay', consultantTip: 'Demonstrate past actions. What have you ALREADY done to support women in your community?', isMandatory: true }
    ],
    timeline: [
      { date: 'August 1', event: 'Application Opens' },
      { date: 'November 15', event: 'Application Deadline' },
      { date: 'April', event: 'Notifications Sent' }
    ],
    maintenanceRules: ['Return to home country to pursue a professional career.'],
    disbursementMethod: 'Lump sum or divided payments sent directly to the student.'
  }

,

  {
    id: '24', name: 'Global Korea Scholarship (GKS)', amount: '₩1,000,000/mo + Flights', amountValue: 15000,
    description: 'South Korean government scholarship for international students. Covers full tuition, language training, and living expenses.',
    deadline: '2025-03-15 (Embassy Track)', requiredDocs: ['Apostilled Transcripts', 'Personal Statement', 'Study Plan'],
    previousWinners: 1300, acceptanceRate: 12, eligibility: 'eligible', matchPercent: 86,
    country: 'South Korea',
    eligibleUniversities: ['Seoul National University', 'KAIST', 'Korea University', 'Yonsei University', 'Many regional universities'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Undergraduate'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: '₩1,000,000/mo', type: 'monthly' },
      { label: 'Language Training', amount: 'Fully Covered (1 Year)', type: 'waiver' },
      { label: 'Airfare', amount: 'Round-trip covered', type: 'upfront' }
    ],
    consultantSecret: 'GKS has two tracks: Embassy and University. The Embassy track lets you pick 3 universities, but is brutally competitive. The University track forces you to pick ONE university, but if you choose a regional (non-Seoul) university, your chances of winning skyrocket because the government is actively trying to populate regional tech hubs.',
    applicationSteps: [
      { step: 1, title: 'Choose Track', description: 'Decide between Embassy Track (March) or University Track (April).' },
      { step: 2, title: 'Apostille Documents', description: 'Every single academic document must be apostilled or consular legalized. No exceptions.' },
      { step: 3, title: 'Submit Application', description: 'Submit physical hard copies to the Embassy or directly to the Korean university.' }
    ],
    documentChecklist: [
      { name: 'Study Plan', consultantTip: 'Koreans value extreme detail. Your study plan must outline your exact academic goals, month by month, and your post-graduation career path.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Guidelines Released' },
      { date: 'March', event: 'Embassy Track Deadline' },
      { date: 'April', event: 'University Track Deadline' }
    ],
    maintenanceRules: ['Must pass TOPIK Level 3 after 1 year of language training to begin your actual degree.'],
    disbursementMethod: 'Paid monthly to a Korean bank account (e.g., Woori, Hana).'
  },
  {
    id: '25', name: 'SINGA (Singapore Intl. Graduate Award)', amount: 'S$2,200/mo', amountValue: 20000,
    description: 'Fully funded PhD scholarship for international students doing research in Science and Engineering in Singapore.',
    deadline: '2024-12-01 (Reopens June 2025)', requiredDocs: ['2 LORs', 'Transcripts', 'GRE (Optional but recommended)'],
    previousWinners: 240, acceptanceRate: 8, eligibility: 'eligible', matchPercent: 82,
    country: 'Singapore',
    eligibleUniversities: ['A*STAR', 'NUS', 'NTU', 'SUTD', 'SMU'],
    eligibleCourses: ['Biomedical Sciences', 'Computing', 'Engineering', 'Physical Sciences'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'S$2,200 (S$2,700 after passing qualifier)', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Subsidy (4 Years)', type: 'waiver' },
      { label: 'Settling-in Allowance', amount: 'S$1,000', type: 'upfront' }
    ],
    consultantSecret: 'While GRE is "optional", almost all Indian/Chinese successful applicants have a 320+ GRE score. The real secret is A*STAR. If you align your research proposal precisely with an A*STAR Research Institute\'s ongoing projects and mention specific A*STAR supervisors, your application gets fast-tracked.',
    applicationSteps: [
      { step: 1, title: 'Browse A*STAR Supervisors', description: 'Find a supervisor whose research perfectly matches yours.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the SINGA portal.' },
      { step: 3, title: 'Interview', description: 'Technical and panel interviews are notoriously rigorous. Prepare to defend every line of your research proposal.' }
    ],
    documentChecklist: [
      { name: 'Bachelor/Master Transcripts', consultantTip: 'Must be officially translated to English.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'January Intake Application Opens' },
      { date: 'December', event: 'August Intake Application Opens' },
      { date: '2 Months After', event: 'Shortlisting & Interviews' }
    ],
    maintenanceRules: ['Must pass the PhD Qualifying Exam (QE) within 18 months to keep the scholarship and increase the stipend.'],
    disbursementMethod: 'Paid monthly.'
  },
  {
    id: '26', name: 'Gates Cambridge Scholarship', amount: 'Full Ride (Tuition + £20,000/yr)', amountValue: 65000,
    description: 'Bill & Melinda Gates Foundation scholarship for outstanding applicants outside the UK to pursue a postgraduate degree at Cambridge.',
    deadline: '2024-12-05 (Reopens Sept 2025)', requiredDocs: ['Cambridge Admission App', 'Gates Statement', 'Reference Letter'],
    previousWinners: 80, acceptanceRate: 1, eligibility: 'maybe', matchPercent: 40,
    country: 'UK',
    eligibleUniversities: ['University of Cambridge'],
    eligibleCourses: ['All PhDs', 'Most Masters (excluding MBAs)'],
    financialBreakdown: [
      { label: 'Maintenance Allowance', amount: '£20,000/yr', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Family Allowance', amount: 'Up to £15,612 for 2+ children', type: 'monthly' }
    ],
    consultantSecret: 'Gates Cambridge does NOT care about your academic brilliance alone—they expect that as a baseline. The ONLY thing that separates winners from losers is the "Commitment to Improving the Lives of Others". Your Gates Statement must read like a philanthropic manifesto, not an academic resume.',
    applicationSteps: [
      { step: 1, title: 'Apply to Cambridge', description: 'Apply via the University\'s Graduate Application Portal.' },
      { step: 2, title: 'Complete Gates Section', description: 'Check the box to be considered for Gates and upload the 3000-character statement.' },
      { step: 3, title: 'Department Nomination', description: 'Your academic department must rank you #1 or #2 and nominate you to the Gates Trust.' }
    ],
    documentChecklist: [
      { name: 'Gates Reference', consultantTip: 'This is NOT an academic reference. It must be from someone who can speak exclusively to your leadership and commitment to helping others.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Applications Open' },
      { date: 'October (USA) / Dec (Rest of World)', event: 'Deadlines' },
      { date: 'March', event: 'Interviews' }
    ],
    maintenanceRules: ['Maintain academic excellence.'],
    disbursementMethod: 'Paid quarterly.'
  },
  {
    id: '27', name: 'McCall MacBain Scholarships', amount: 'Full Ride (Tuition + CAD 2,000/mo)', amountValue: 45000,
    description: 'Canada\'s first comprehensive leadership-driven scholarship for Master\'s and professional degrees at McGill University.',
    deadline: '2024-08-21 (Reopens June 2025)', requiredDocs: ['Comprehensive Application', '4 References', 'CV'],
    previousWinners: 30, acceptanceRate: 2, eligibility: 'eligible', matchPercent: 75,
    country: 'Canada',
    eligibleUniversities: ['McGill University'],
    eligibleCourses: ['All Masters', 'Law (BCL/JD)', 'Medicine (MDCM)'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: 'CAD 2,000/mo', type: 'monthly' },
      { label: 'Tuition', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Relocation Grant', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'This is the "Rhodes Scholarship of Canada". They care heavily about sustained, grinding community service. A 2-week volunteering trip to Africa won\'t cut it. They want to see 3-4 years of continuous leadership in a local, unglamorous community project.',
    applicationSteps: [
      { step: 1, title: 'Apply for the Scholarship First', description: 'Unlike most scholarships, you apply for the McCall MacBain before you even apply to McGill.' },
      { step: 2, title: 'Regional Interviews', description: 'Shortlisted candidates go through blind regional interviews.' },
      { step: 3, title: 'Final Interviews in Montreal', description: 'Top 90 finalists are flown to Montreal for an intense final interview weekend.' }
    ],
    documentChecklist: [
      { name: '4 Reference Letters', consultantTip: '2 Academic, 1 Community Service, 1 Professional. Do not use generic academic letters for the community service one.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Application Opens' },
      { date: 'August', event: 'Deadline for International Students' },
      { date: 'March', event: 'Final Interviews' }
    ],
    maintenanceRules: ['Mandatory participation in the McCall MacBain leadership program.'],
    disbursementMethod: 'Direct deposit.'
  },
  {
    id: '28', name: 'EIT InnoEnergy Master\'s School', amount: 'Up to €15,000/yr', amountValue: 15000,
    description: 'Funded by the EU, this program focuses on sustainable energy. Students study in two different European universities.',
    deadline: '2025-03-01', requiredDocs: ['Motivation Letter', 'Transcripts', 'English Score'],
    previousWinners: 400, acceptanceRate: 25, eligibility: 'eligible', matchPercent: 90,
    country: 'Europe (Multiple)',
    eligibleUniversities: ['KTH', 'UPC Barcelona', 'Grenoble INP', 'KU Leuven', 'IST Lisbon'],
    eligibleCourses: ['Renewable Energy', 'Smart Cities', 'Nuclear Energy', 'Energy Transition'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: 'Partial to Full', type: 'waiver' },
      { label: 'Living Stipend (Top Tier)', amount: '€750/mo', type: 'monthly' }
    ],
    consultantSecret: 'EIT InnoEnergy is heavily entrepreneurial. Your motivation letter should read like a startup pitch. Talk about how you want to invent a clean-tech product or launch a sustainable energy startup. Pure academics often get rejected here in favor of business-minded engineers.',
    applicationSteps: [
      { step: 1, title: 'Choose Programs', description: 'Select 2 energy master\'s programs.' },
      { step: 2, title: 'Submit Application', description: 'Apply via the centralized EIT portal.' },
      { step: 3, title: 'Challenge Assessment', description: 'Sometimes involves completing an online cognitive or engineering challenge.' }
    ],
    documentChecklist: [
      { name: 'Entrepreneurial Essay', consultantTip: 'Pitch a solution to the European energy crisis.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Round 1 Opens' },
      { date: 'March', event: 'Final Round Closes' },
      { date: 'May', event: 'Final Results' }
    ],
    maintenanceRules: ['Must complete innovation and entrepreneurship modules.'],
    disbursementMethod: 'Direct deposit to a European bank account.'
  }

,

  {
    id: '29', name: 'Clarendon Fund Scholarships', amount: 'Full Tuition + £18,622/yr', amountValue: 50000,
    description: 'Oxford University\'s most prestigious graduate scholarship, awarded purely on academic excellence and potential.',
    deadline: '2024-12-01 / 2025-01-05 (Course Dependent)', requiredDocs: ['Oxford Grad Application', 'Outstanding Transcripts'],
    previousWinners: 200, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 15,
    country: 'UK',
    eligibleUniversities: ['University of Oxford'],
    eligibleCourses: ['All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£18,622/yr', type: 'monthly' },
      { label: 'Tuition & College Fees', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'There is NO separate application for Clarendon. If you apply for your Oxford course by the January deadline, you are automatically considered. However, the secret is your departmental ranking. Your specific academic department at Oxford must rank you in the top 1-2% of their applicant pool to nominate you to the Clarendon committee.',
    applicationSteps: [
      { step: 1, title: 'Apply to Oxford', description: 'Submit your graduate application before the December or January deadline.' },
      { step: 2, title: 'Department Evaluation', description: 'Your department evaluates and scores your application.' },
      { step: 3, title: 'Clarendon Panel', description: 'The central university panel reviews departmental nominees and makes final offers in April.' }
    ],
    documentChecklist: [
      { name: 'Research Proposal/SOP', consultantTip: 'Must be absolutely flawless academically. Clarendon does not care as much about extracurriculars or leadership compared to Chevening or Gates; they want pure academic titans.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Oxford Application Deadline' },
      { date: 'Feb - March', event: 'Departmental Nominations' },
      { date: 'Late April', event: 'Offers Sent Out' }
    ],
    maintenanceRules: ['Maintain exceptional academic progress.'],
    disbursementMethod: 'Managed directly by your Oxford College.'
  },
  {
    id: '30', name: 'Schwarzman Scholars', amount: 'Full Ride at Tsinghua', amountValue: 40000,
    description: 'Designed to build a global community of future leaders who will serve to deepen understanding between China and the rest of the world.',
    deadline: '2024-09-12 (Reopens April 2025)', requiredDocs: ['Leadership Essay', 'Current Affairs Essay', '3 LORs', 'Video'],
    previousWinners: 150, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 45,
    country: 'China',
    eligibleUniversities: ['Tsinghua University'],
    eligibleCourses: ['Master of Global Affairs'],
    financialBreakdown: [
      { label: 'Tuition & Room', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Personal Stipend', amount: '$4,000', type: 'upfront' },
      { label: 'Travel & Laptop', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'This is the "Rhodes Scholarship of the 21st Century". They want extremely charismatic leaders. Your essays must tackle a massive global issue and explain how understanding China is the key to solving it. If your profile is just "I am good at math," you will be rejected immediately.',
    applicationSteps: [
      { step: 1, title: 'Submit Application', description: 'Includes a Resume, 2 Essays, 3 Letters of Rec, and a short intro video.' },
      { step: 2, title: 'Regional Interviews', description: 'Shortlisted candidates attend a highly intense interview panel in London, Beijing, or NYC.' }
    ],
    documentChecklist: [
      { name: 'Current Affairs Essay', consultantTip: 'You must analyze a complex global issue, take a strong stance, and offer a viable solution. Do not sit on the fence.', isMandatory: true }
    ],
    timeline: [
      { date: 'April', event: 'Applications Open' },
      { date: 'September', event: 'Applications Close' },
      { date: 'Oct - Nov', event: 'Interview Panels' }
    ],
    maintenanceRules: ['Mandatory participation in deep-dive study tours across China.'],
    disbursementMethod: 'Provided directly by Schwarzman College.'
  },
  {
    id: '31', name: 'Australian Government RTP', amount: 'AUD 32,192/yr', amountValue: 32000,
    description: 'Research Training Program provides block grants to higher education providers to support both domestic and overseas students undertaking Research Doctorate and Research Masters degrees.',
    deadline: '2025-08-31 (Varies by Univ)', requiredDocs: ['Research Proposal', 'Supervisor Acceptance', 'Publications'],
    previousWinners: 1000, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 88,
    country: 'Australia',
    eligibleUniversities: ['Group of Eight (Go8)', 'All Australian Universities'],
    eligibleCourses: ['Research Masters', 'PhDs'],
    financialBreakdown: [
      { label: 'Base Stipend', amount: 'AUD 32,192/yr', type: 'monthly' },
      { label: 'Tuition Fee Offset', amount: 'Full Waiver', type: 'waiver' },
      { label: 'OSHC Allowance', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'To win an RTP as an international student, having an Australian supervisor explicitly "champion" your application is the absolute key. If they want you in their lab, they will push the university committee to allocate an RTP slot to you. Prior publications (even one) boost your score by 50%.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Reach out to Australian academics with a customized research pitch.' },
      { step: 2, title: 'Expression of Interest (EOI)', description: 'Many unis require you to pass an EOI phase before formally applying.' },
      { step: 3, title: 'Formal Application', description: 'Apply for admission and the RTP scholarship simultaneously.' }
    ],
    documentChecklist: [
      { name: 'Evidence of Publications', consultantTip: 'Include DOIs of any published papers, even if you are just a co-author.', isMandatory: true }
    ],
    timeline: [
      { date: 'July - August', event: 'Main Scholarship Round for International Students' },
      { date: 'October', event: 'Offers Released' }
    ],
    maintenanceRules: ['Must pass annual progress reviews.'],
    disbursementMethod: 'Fortnightly payments to an Australian bank account.'
  },
  {
    id: '32', name: 'Holland Scholarship (NL Scholarship)', amount: '€5,000', amountValue: 5000,
    description: 'Financed by the Dutch Ministry of Education for international students from outside the EEA who want to do their bachelor\'s or master\'s in the Netherlands.',
    deadline: '2025-02-01 / 2025-05-01', requiredDocs: ['University Application', 'Motivation Letter'],
    previousWinners: 800, acceptanceRate: 40, eligibility: 'eligible', matchPercent: 95,
    country: 'Netherlands',
    eligibleUniversities: ['TU Delft', 'University of Amsterdam', 'Erasmus University', 'Leiden University', 'Utrecht University'],
    eligibleCourses: ['All Bachelors', 'All Masters'],
    financialBreakdown: [
      { label: 'One-time Grant', amount: '€5,000', type: 'upfront' }
    ],
    consultantSecret: 'This is NOT a full-ride scholarship, but it is one of the easiest "top-up" grants to win if you have decent grades. The secret is that you can stack this with university-specific scholarships (like the Amsterdam Merit Scholarship) to effectively create your own full ride.',
    applicationSteps: [
      { step: 1, title: 'Check University Participation', description: 'Not every Dutch university participates. Verify on StudyInNL.org.' },
      { step: 2, title: 'Apply to University', description: 'Submit your regular degree application via Studielink.' },
      { step: 3, title: 'Apply for Scholarship', description: 'Follow your specific university\'s internal procedure for the NL Scholarship.' }
    ],
    documentChecklist: [
      { name: 'Motivation Letter', consultantTip: 'Highlight why the Dutch approach to education (Problem-Based Learning) fits your style.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1', event: 'Early Deadline' },
      { date: 'May 1', event: 'Late Deadline' },
      { date: 'June', event: 'Decisions' }
    ],
    maintenanceRules: ['None. It is a one-time payment for your first year.'],
    disbursementMethod: 'Paid into your Dutch bank account after you arrive and open one.'
  },
  {
    id: '33', name: 'GOI-IES (Government of Ireland)', amount: '€10,000 + Full Tuition', amountValue: 25000,
    description: 'Prestigious national scholarship to study for one year in Ireland at Bachelor, Master, or PhD level.',
    deadline: '2025-03-13', requiredDocs: ['University Offer', '2 Reference Letters', 'Personal Statement'],
    previousWinners: 60, acceptanceRate: 5, eligibility: 'eligible', matchPercent: 80,
    country: 'Ireland',
    eligibleUniversities: ['Trinity College Dublin', 'UCD', 'University of Galway', 'UCC'],
    eligibleCourses: ['All 1-Year Masters', 'Final Year of Bachelor', '1 Year of PhD'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '€10,000', type: 'upfront' },
      { label: 'Tuition Fee', amount: 'Full Waiver for 1 Year', type: 'waiver' }
    ],
    consultantSecret: 'You MUST have an offer (conditional or unconditional) from an Irish university before applying. The judging panel deeply cares about your "Extracurricular" profile. You need to prove how you will act as a cultural ambassador connecting Ireland to your home country. This is almost more important than your GPA.',
    applicationSteps: [
      { step: 1, title: 'Secure an Offer', description: 'Apply to an Irish university early (Nov-Jan) to get your offer letter.' },
      { step: 2, title: 'Submit HEA Portal Application', description: 'Fill out the Higher Education Authority online application.' }
    ],
    documentChecklist: [
      { name: 'Personal Statement', consultantTip: 'Must dedicate a significant portion to explaining how you will promote links with Ireland post-graduation.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Call Opens' },
      { date: 'March 13', event: 'Application Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must act as an International Ambassador for Ireland.'],
    disbursementMethod: '€10,000 paid directly to you through the Higher Education Institution in two installments.'
  }

,

  {
    id: '34', name: 'Rhodes Scholarship', amount: 'Full Ride to Oxford', amountValue: 70000,
    description: 'The oldest and perhaps most prestigious international scholarship program in the world, enabling outstanding young people from around the world to study at the University of Oxford.',
    deadline: '2024-08-01 (Varies by region)', requiredDocs: ['Personal Statement', 'Academic Statement', '5-8 LORs', 'CV'],
    previousWinners: 100, acceptanceRate: 0.7, eligibility: 'not-eligible', matchPercent: 5,
    country: 'UK',
    eligibleUniversities: ['University of Oxford'],
    eligibleCourses: ['Any full-time postgraduate degree at Oxford'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£19,092/yr', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flights & Visa', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Rhodes requires 5 to 8 letters of recommendation. Let that sink in. Your academic brilliance is assumed. They are strictly looking for "truth, courage, devotion to duty, sympathy for and protection of the weak." You must have a demonstrable track record of fighting for a cause.',
    applicationSteps: [
      { step: 1, title: 'Check Constituency', description: 'You must apply through your specific country\'s Rhodes constituency (e.g., Rhodes India, Rhodes USA).' },
      { step: 2, title: 'Institutional Endorsement', description: 'Your undergraduate university must officially endorse you.' },
      { step: 3, title: 'Final Interview', description: 'An infamous dinner/cocktail party followed by a gruelling panel interview the next day.' }
    ],
    documentChecklist: [
      { name: 'Personal Statement (1000 words)', consultantTip: 'You must write this entirely on your own without editing help from anyone else. It must weave your academic goals with your moral compass.', isMandatory: true },
      { name: 'Academic Statement of Study', consultantTip: 'Details exactly why Oxford is the ONLY place you can achieve your academic goals.', isMandatory: true }
    ],
    timeline: [
      { date: 'June', event: 'Applications Open' },
      { date: 'August - October', event: 'Constituency Deadlines' },
      { date: 'November', event: 'Final Interviews' }
    ],
    maintenanceRules: ['Must remain in good academic and disciplinary standing at Oxford.'],
    disbursementMethod: 'Managed by the Rhodes Trust.'
  },
  {
    id: '35', name: 'ETH Zurich Excellence Scholarship', amount: 'CHF 12,000/semester', amountValue: 25000,
    description: 'Supports outstanding students who wish to pursue a Master\'s degree at ETH Zurich.',
    deadline: '2024-12-15', requiredDocs: ['Pre-Proposal for Master Thesis', '2 LORs', 'Outstanding Transcript'],
    previousWinners: 60, acceptanceRate: 2, eligibility: 'maybe', matchPercent: 35,
    country: 'Switzerland',
    eligibleUniversities: ['ETH Zurich'],
    eligibleCourses: ['All Masters at ETH Zurich'],
    financialBreakdown: [
      { label: 'Living & Study Grant', amount: 'CHF 12,000/semester', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Waiver', type: 'waiver' }
    ],
    consultantSecret: 'ETH Zurich is ruthlessly academic. The ESOP requires you to submit a "Pre-Proposal for your Master\'s Thesis" BEFORE you even start the degree. You must pitch a novel research idea that aligns perfectly with a specific ETH lab.',
    applicationSteps: [
      { step: 1, title: 'Apply to ETH Master', description: 'Submit your regular master\'s application via eApply.' },
      { step: 2, title: 'Submit ESOP Documents', description: 'Upload the scholarship application form and your thesis pre-proposal.' }
    ],
    documentChecklist: [
      { name: 'Master Thesis Pre-Proposal', consultantTip: 'Must be highly technical. Use LaTeX, cite recent papers from ETH professors, and propose a viable methodology.', isMandatory: true },
      { name: 'Top 10% Proof', consultantTip: 'You must have a Bachelor\'s grade placing you in the top 10% of your class.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Application Opens' },
      { date: 'December 15', event: 'Application Deadline' },
      { date: 'March', event: 'Decisions Communicated' }
    ],
    maintenanceRules: ['Must remain in the top tier of students during the Master\'s program.'],
    disbursementMethod: 'Paid per semester directly to your Swiss bank account.'
  },
  {
    id: '36', name: 'Danish Government Scholarships', amount: 'Full Tuition + Stipend', amountValue: 22000,
    description: 'For highly qualified non-EU/EEA students to study Master\'s degrees at Danish universities.',
    deadline: '2025-01-15 / 2025-09-01 (Varies)', requiredDocs: ['University Application', 'High GPA'],
    previousWinners: 200, acceptanceRate: 15, eligibility: 'eligible', matchPercent: 85,
    country: 'Denmark',
    eligibleUniversities: ['University of Copenhagen', 'Aarhus University', 'DTU', 'Aalborg University'],
    eligibleCourses: ['Engineering', 'IT', 'Life Sciences', 'Business'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Grant', amount: 'DKK 6,000 - 8,000/mo (Varies by Uni)', type: 'monthly' }
    ],
    consultantSecret: 'You do not apply for this scholarship directly! Every single non-EU applicant who applies for a Master\'s degree in Denmark is automatically considered. The university selects the absolute best applicants and offers them the scholarship alongside their admission letter.',
    applicationSteps: [
      { step: 1, title: 'Apply for Admission', description: 'Apply early via the Danish national admissions portal or university portals.' },
      { step: 2, title: 'Wait for Evaluation', description: 'The admissions committee ranks all non-EU applicants based purely on academic merit.' }
    ],
    documentChecklist: [
      { name: 'Flawless Academic Transcript', consultantTip: 'Since there is no separate essay or interview, your GPA and the prestige of your undergraduate university are the ONLY things that matter.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Deadline for Autumn Intake' },
      { date: 'March - April', event: 'Scholarship Offers Released' }
    ],
    maintenanceRules: ['Must pass all 30 ECTS credits each semester.'],
    disbursementMethod: 'Living grant paid monthly via a Danish NemKonto.'
  },
  {
    id: '37', name: 'Boustany Foundation MBA Scholarship', amount: '$102,200', amountValue: 102200,
    description: 'Granted once every two years for an outstanding student to attend the Harvard Business School MBA.',
    deadline: '2025-05-31', requiredDocs: ['Harvard Admission Offer', 'CV', 'Photo', 'GMAT Score'],
    previousWinners: 1, acceptanceRate: 0.1, eligibility: 'not-eligible', matchPercent: 2,
    country: 'USA',
    eligibleUniversities: ['Harvard University (HBS)'],
    eligibleCourses: ['MBA'],
    financialBreakdown: [
      { label: 'Tuition Grant', amount: '$102,200 ($51,100/yr)', type: 'upfront' },
      { label: 'Travel & Accommodation', amount: 'Covered for Internship', type: 'upfront' }
    ],
    consultantSecret: 'You MUST secure admission to the Harvard MBA first. The Boustany Foundation looks for individuals who want to make a profound impact on humanity, not just make money on Wall Street. The catch? You must complete a 2-month unpaid internship with the Foundation in Monaco.',
    applicationSteps: [
      { step: 1, title: 'Get into Harvard Business School', description: 'Apply in Round 1 or Round 2 and secure an offer of admission.' },
      { step: 2, title: 'Send Dossier to Boustany', description: 'Email your CV, HBS acceptance letter, and GMAT scores to the Foundation.' },
      { step: 3, title: 'Foundation Interview', description: 'Finalists are invited to an interview with the Foundation board.' }
    ],
    documentChecklist: [
      { name: 'HBS Admission Letter', consultantTip: 'Cannot apply without it.', isMandatory: true },
      { name: 'GMAT Score', consultantTip: 'Usually expecting 740+ for serious consideration.', isMandatory: true }
    ],
    timeline: [
      { date: 'Sep / Jan', event: 'HBS Admission Rounds' },
      { date: 'May 31', event: 'Scholarship Deadline' },
      { date: 'June', event: 'Interview and Selection' }
    ],
    maintenanceRules: ['Must complete a 2-month unpaid internship with the Foundation.'],
    disbursementMethod: 'Paid directly to Harvard University.'
  },
  {
    id: '38', name: 'VLIR-UOS Scholarship Program', amount: 'Full Tuition + €1,400/mo', amountValue: 25000,
    description: 'Belgian government scholarship for students from 29 eligible countries in Africa, Asia, and Latin America to pursue training or Master\'s programs in Flanders.',
    deadline: '2025-02-01 (Varies by Course)', requiredDocs: ['Motivation', 'Proof of Citizenship', 'Professional Exp'],
    previousWinners: 130, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 88,
    country: 'Belgium',
    eligibleUniversities: ['KU Leuven', 'Ghent University', 'University of Antwerp', 'VUB', 'Hasselt University'],
    eligibleCourses: ['Water Resources', 'Rural Development', 'Epidemiology', 'Marine Science'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: '€1,400/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flights & Insurance', amount: 'Fully Covered', type: 'upfront' }
    ],
    consultantSecret: 'This scholarship is strictly for DEVELOPMENT impact. If you apply for a standard Data Science degree to get a job at Google, you will be rejected. You must apply for the specific "ICP" (International Course Programmes) that solve global south challenges, like Water Management or Epidemiology.',
    applicationSteps: [
      { step: 1, title: 'Check Eligible Master Programmes (ICPs)', description: 'Find the list of 15 approved ICP master\'s degrees on the VLIR-UOS website.' },
      { step: 2, title: 'Apply via University', description: 'Apply to the specific Belgian university for the ICP course. Explicitly state you are applying for VLIR-UOS.' },
      { step: 3, title: 'University Selection', description: 'The university selects the top candidates and forwards them to VLIR-UOS for final approval.' }
    ],
    documentChecklist: [
      { name: 'Professional Experience Evidence', consultantTip: 'Preference is given to candidates employed in academic, government, or NGO sectors in their home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Applications Open at Universities' },
      { date: 'Feb - March', event: 'University Deadlines' },
      { date: 'June', event: 'Final Selection by VLIR-UOS' }
    ],
    maintenanceRules: ['Must return to home country and implement development projects.'],
    disbursementMethod: 'Paid monthly by the host university.'
  }

,

  {
    id: '39', name: 'Marshall Scholarship', amount: 'Full Ride + Living Expenses', amountValue: 50000,
    description: 'Highly competitive scholarship for young Americans of high ability to study for a degree in the United Kingdom.',
    deadline: '2024-09-24', requiredDocs: ['University Endorsement', '4 LORs', 'Personal Statement'],
    previousWinners: 50, acceptanceRate: 3, eligibility: 'maybe', matchPercent: 20,
    country: 'UK',
    eligibleUniversities: ['All UK Universities'],
    eligibleCourses: ['All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '£1,136/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Travel & Books', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'Unlike Rhodes which focuses on Oxford, Marshall lets you choose any UK university. The secret is "Ambassadorial Potential." You must explicitly outline how you will strengthen the special relationship between the US and the UK throughout your career. If your essay reads like a purely academic pursuit, you will lose to someone who pitches a diplomatic or cultural vision.',
    applicationSteps: [
      { step: 1, title: 'Institutional Endorsement', description: 'You cannot apply directly. Your US university must endorse you through a highly selective internal process.' },
      { step: 2, title: 'Submit Application', description: 'Includes a personal statement and a specific essay on your proposed academic programme in the UK.' },
      { step: 3, title: 'Regional Interviews', description: 'Shortlisted candidates face a grueling 30-minute interview with a panel of experts.' }
    ],
    documentChecklist: [
      { name: 'Four Letters of Recommendation', consultantTip: 'Two must be academic. At least one must specifically address your leadership and ambassadorial potential.', isMandatory: true }
    ],
    timeline: [
      { date: 'Late Spring', event: 'Internal University Deadlines' },
      { date: 'September', event: 'National Deadline' },
      { date: 'November', event: 'Interviews' }
    ],
    maintenanceRules: ['Maintain academic excellence.'],
    disbursementMethod: 'Administered by the Marshall Aid Commemoration Commission.'
  },
  {
    id: '40', name: 'ADB-JSP Scholarship', amount: 'Full Ride + Health', amountValue: 35000,
    description: 'Asian Development Bank - Japan Scholarship Program provides full scholarships for citizens of ADB\'s developing member countries.',
    deadline: '2025-03-31 (Varies by Univ)', requiredDocs: ['Income Certificate', 'Work Experience Proof', 'Employer Endorsement'],
    previousWinners: 140, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 88,
    country: 'Japan',
    eligibleUniversities: ['University of Tokyo', 'Kyoto University', 'Keio University', 'Asian Institute of Technology (Thailand)'],
    eligibleCourses: ['Economics', 'Management', 'Science & Tech', 'Environment'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '¥144,000/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Book Allowance', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'The ADB-JSP requires at least 2 years of full-time professional work experience. More importantly, your income must be low, and you MUST secure a "Return to Employment" letter from your current employer stating they will re-hire you after your studies to contribute to your home country\'s development.',
    applicationSteps: [
      { step: 1, title: 'Apply to Partner Institution', description: 'Apply directly to the university and request consideration for the ADB-JSP.' },
      { step: 2, title: 'Submit ADB-JSP Information Sheet', description: 'Submit the separate ADB form alongside your university application.' },
      { step: 3, title: 'University Nomination', description: 'The university evaluates your application and sends a shortlist to the ADB for final approval.' }
    ],
    documentChecklist: [
      { name: 'Income Tax Return', consultantTip: 'Must prove financial need. Both your income and your family\'s income will be scrutinized.', isMandatory: true },
      { name: 'Employer Endorsement', consultantTip: 'Crucial document proving you will return to your home country to implement what you learned.', isMandatory: true }
    ],
    timeline: [
      { date: 'Varies by Uni', event: 'Apply 6 Months Before Intake' },
      { date: 'Varies', event: 'ADB Reviews Nominations' }
    ],
    maintenanceRules: ['Must return to your home country for at least 2 years after completion.'],
    disbursementMethod: 'Managed by the host university.'
  },
  {
    id: '41', name: 'Rotary Peace Fellowship', amount: 'Fully Funded (Tuition, Room & Board)', amountValue: 40000,
    description: 'For leaders with work experience in peace and development. Fellows earn either a master’s degree or a certificate in peace and conflict studies.',
    deadline: '2025-05-15', requiredDocs: ['Rotary Club Endorsement', 'Resume', 'Essays'],
    previousWinners: 130, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 50,
    country: 'Global (Multiple)',
    eligibleUniversities: ['Duke (USA)', 'ICU (Japan)', 'Uppsala (Sweden)', 'University of Bradford (UK)', 'University of Queensland (Australia)'],
    eligibleCourses: ['Peace and Conflict Studies', 'International Development', 'Public Policy'],
    financialBreakdown: [
      { label: 'Room & Board', amount: 'Fully Covered', type: 'upfront' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Applied Field Experience', amount: 'Funded Internship', type: 'upfront' }
    ],
    consultantSecret: 'You cannot just apply online. You MUST be endorsed by your local Rotary Club. This means you need to start networking with Rotarians in your city months in advance. Attend their meetings, present your vision for peace, and secure their nomination. Without a strong district endorsement, the global committee won\'t even read your file.',
    applicationSteps: [
      { step: 1, title: 'Connect with a Local Rotary Club', description: 'Find a club in your area and ask them to sponsor your application.' },
      { step: 2, title: 'Submit Application', description: 'Submit the online application to the Rotary Foundation by May 15.' },
      { step: 3, title: 'District Interview', description: 'Interview with your local Rotary district for endorsement.' }
    ],
    documentChecklist: [
      { name: 'Professional Experience Proof', consultantTip: 'Requires 3 years of related work experience for the Master\'s program, and 5 years for the certificate program.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Application Opens' },
      { date: 'May 15', event: 'Application Deadline' },
      { date: 'November', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must complete an applied field experience (internship) during the program.'],
    disbursementMethod: 'Administered by the Rotary Foundation and the host Rotary Peace Center.'
  },
  {
    id: '42', name: 'KTH Scholarship', amount: 'Full Tuition Waiver', amountValue: 30000,
    description: 'Covers the full tuition fee for a one or two-year master\'s programme at KTH Royal Institute of Technology.',
    deadline: '2025-01-15', requiredDocs: ['University Admissions Application', 'High GPA'],
    previousWinners: 30, acceptanceRate: 10, eligibility: 'eligible', matchPercent: 90,
    country: 'Sweden',
    eligibleUniversities: ['KTH Royal Institute of Technology'],
    eligibleCourses: ['Engineering', 'Computer Science', 'Architecture', 'Biotechnology'],
    financialBreakdown: [
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Stipend', amount: 'None', type: 'upfront' }
    ],
    consultantSecret: 'Unlike the Swedish Institute (SISGP) scholarship, the KTH Scholarship does NOT cover living expenses. However, it is purely merit-based. If your university ranking is very high (e.g., top 5% of your class at a globally recognized university), you have a massive advantage. There is no interview or separate essay.',
    applicationSteps: [
      { step: 1, title: 'Apply to KTH', description: 'Apply via UniversityAdmissions.se and rank KTH as your first priority.' },
      { step: 2, title: 'Apply for Scholarship', description: 'Submit the separate scholarship application on the KTH website.' }
    ],
    documentChecklist: [
      { name: 'Academic Transcript', consultantTip: 'Your GPA is the primary deciding factor. Make sure your university\'s grading scale is clearly explained.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Scholarship Application Opens' },
      { date: 'January 15', event: 'Scholarship Application Closes' },
      { date: 'April', event: 'Results Announced' }
    ],
    maintenanceRules: ['Must pass your courses to keep the tuition waiver for the second year.'],
    disbursementMethod: 'Direct deduction from the tuition fee invoice.'
  },
  {
    id: '43', name: 'Pierre Elliott Trudeau Foundation Scholarship', amount: 'CAD 40,000/yr', amountValue: 40000,
    description: 'For outstanding doctoral candidates in the humanities and social sciences who are committed to solving issues of critical importance to Canada and the world.',
    deadline: '2024-12-01', requiredDocs: ['Research Proposal', '3 LORs', 'Leadership Essay'],
    previousWinners: 15, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'Canada',
    eligibleUniversities: ['All Canadian Universities'],
    eligibleCourses: ['Humanities', 'Social Sciences (PhD only)'],
    financialBreakdown: [
      { label: 'Annual Stipend', amount: 'CAD 40,000/yr (for 3 years)', type: 'monthly' },
      { label: 'Research/Travel Allowance', amount: 'CAD 20,000/yr', type: 'upfront' }
    ],
    consultantSecret: 'This is intensely focused on "Public Intellectuals." If your PhD research is purely theoretical and will only ever be read by 5 other academics, you will fail. You must prove how your research will influence public policy, media, or community action in Canada and globally.',
    applicationSteps: [
      { step: 1, title: 'Apply Directly', description: 'Apply directly to the Foundation. You do not need university nomination initially.' },
      { step: 2, title: 'Group Interview', description: 'Shortlisted candidates attend a unique group interview where they must collaborate with other applicants to solve a problem.' },
      { step: 3, title: 'Individual Interview', description: 'Final panel interview with prominent Canadian leaders.' }
    ],
    documentChecklist: [
      { name: 'Leadership & Civic Engagement Essay', consultantTip: 'Focus on how you translate complex academic ideas into actionable change in your community.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Application Opens' },
      { date: 'December', event: 'Application Closes' },
      { date: 'February', event: 'Interviews' },
      { date: 'May', event: 'Scholars Announced' }
    ],
    maintenanceRules: ['Must actively participate in the Foundation\'s leadership program and events.'],
    disbursementMethod: 'Administered by the university.'
  }

,
  {
    id: 'ersu-sicily', name: 'ERSU Sicily Scholarship', amount: 'Up to €6,500/yr', amountValue: 6500,
    description: 'Regional scholarship for students studying in Sicily (Univ of Catania, Univ of Palermo, etc). Based strictly on financial need (ISEE).',
    deadline: '2025-08-10 (Expected)', requiredDocs: ['ISEE Parificato', 'Legalized Income', 'Codice Fiscale'],
    previousWinners: 3200, acceptanceRate: 70, eligibility: 'eligible', matchPercent: 85,
    country: 'Italy',
    eligibleUniversities: ['University of Catania', 'University of Palermo', 'University of Messina'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Engineering', 'Humanities', 'Medicine'],
    financialBreakdown: [
      { label: 'Cash Stipend (Non-Resident)', amount: '€3,000 - €3,500/yr', type: 'upfront' },
      { label: 'Accommodation', amount: 'Free Dorm Room', type: 'waiver' },
      { label: 'Canteen Meals', amount: 'Free Daily Meals', type: 'waiver' },
      { label: 'Tuition Fee Waiver', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'ERSU is very generous but the housing assignment can be slow. Apply as early as July with your ISEE Parificato. If you miss out on a dorm room, you MUST submit a formally registered rental contract (Contratto di Locazione Registrato) by late November to receive the full "Off-site" cash value. Otherwise, you get downgraded to commuter status.',
    applicationSteps: [
      { step: 1, title: 'Consular Legalization (Jan-May)', description: 'Legalize your family income and property documents at the Italian Embassy in your home country.' },
      { step: 2, title: 'Obtain ISEE Parificato (July)', description: 'Calculate your ISEE Parificato through an affiliated CAF in Italy. Your ISEE must be below €24,000 for maximum benefits.' },
      { step: 3, title: 'ERSU Online Portal (August)', description: 'Submit your application on the ERSU portal for your specific city (e.g., ERSU Catania or ERSU Palermo).' },
      { step: 4, title: 'Upload Rental Contract (November)', description: 'If you did not get a dorm, upload your registered rental contract to get the non-resident cash grant.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July', event: 'ERSU Call for Applications opens' },
      { date: 'August 10', event: 'Application Deadline' },
      { date: 'October', event: 'Provisional Rankings' },
      { date: 'Late December', event: 'First Cash Installment Paid' }
    ],
    maintenanceRules: [
      'Year 1: Must acquire at least 20 ECTS credits by August 10th of your first year.',
      'If you fail to get 20 credits, the scholarship is revoked and you must repay the cash.'
    ],
    disbursementMethod: 'Bank transfer to an Italian IBAN (e.g., Intesa Sanpaolo, Unicredit).'
  }
,
  {
    id: 'dsu-lombardia', name: 'DSU Lombardia Scholarship', amount: 'Up to €7,655/yr', amountValue: 7655,
    description: 'Regional scholarship for students in Lombardy (Politecnico di Milano, UniMi, Bocconi). Covers tuition, accommodation, meals, and cash stipend.',
    deadline: '2025-08-20 (Expected)', requiredDocs: ['ISEE Parificato', 'Legalized Income', 'Codice Fiscale'],
    previousWinners: 8000, acceptanceRate: 80, eligibility: 'eligible', matchPercent: 88,
    country: 'Italy',
    eligibleUniversities: ['Politecnico di Milano', 'University of Milan', 'Bocconi University', 'University of Pavia'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Engineering', 'Architecture', 'Business'],
    financialBreakdown: [
      { label: 'Cash Stipend (Non-Resident)', amount: '€3,355/yr', type: 'upfront' },
      { label: 'Accommodation Value', amount: '€3,000/yr', type: 'waiver' },
      { label: 'Canteen Meals', amount: '€1,300/yr', type: 'waiver' }
    ],
    consultantSecret: 'Lombardy is notorious for having "Idoneo non beneficiario" (Eligible but not beneficiary) statuses in the first few months. You will get free tuition and meals immediately, but you might wait until spring to receive the cash if regional funds are low. You MUST have personal funds to survive the first 3-4 months in Milan (which is expensive!).',
    applicationSteps: [
      { step: 1, title: 'Consular Legalization', description: 'Legalize all family financial documents by June/July.' },
      { step: 2, title: 'Obtain ISEE Parificato', description: 'Use a CAF in Milan (e.g., CAF CISL) to get your ISEE Parificato under €26,306.' },
      { step: 3, title: 'Apply on University Portal', description: 'DSU Lombardia is applied for directly through your university\'s specific portal (e.g., PoliMi Online Services).' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July', event: 'Application opens via University Portal' },
      { date: 'August 20', event: 'Deadline for application' },
      { date: 'October', event: 'Provisional rankings published' },
      { date: 'December', event: 'First installment paid to beneficiaries' }
    ],
    maintenanceRules: [
      'Year 1: 20 ECTS by August 10th.',
      'Bonus credits (5 in Year 1, 12 in Year 2, 15 in Year 3) can be used to meet the threshold.'
    ],
    disbursementMethod: 'Direct bank transfer to an Italian IBAN. Most universities provide a prepaid student card with an IBAN.'
  },
  {
    id: 'goi-ies', name: 'GOI-IES (Government of Ireland)', amount: '€10,000 + Tuition Exemption', amountValue: 10000,
    description: 'Prestigious Irish government scholarship awarded to high-caliber international students.',
    deadline: '2025-03-15', requiredDocs: ['University Offer Letter', '2 Recommendation Letters', 'Personal Statement'],
    previousWinners: 60, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 40,
    country: 'Ireland',
    eligibleUniversities: ['Trinity College Dublin', 'University College Dublin (UCD)', 'University of Galway', 'UCC'],
    eligibleCourses: ['All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '€10,000 for 1 year', type: 'upfront' },
      { label: 'Tuition Fee Waiver', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship heavily favors students who can demonstrate how they will enhance ties between Ireland and their home country. Your essays must highlight a specific Irish national interest (e.g., Ireland\'s push in Tech, MedTech, or Green Energy). You must already have a conditional or unconditional offer from an Irish university to apply.',
    applicationSteps: [
      { step: 1, title: 'Secure Admission', description: 'Apply early to Irish universities (Oct-Dec) to get your offer letter by February.' },
      { step: 2, title: 'Prepare GOI-IES Application', description: 'Draft 3 essays focusing on academic excellence, societal impact, and Ireland-Home country relations.' },
      { step: 3, title: 'Submit via HEA Portal', description: 'Submit the application online through the Higher Education Authority portal.' }
    ],
    documentChecklist: [{ name: 'Offer Letter from an Eligible Irish Higher Education Institution', consultantTip: 'You CANNOT apply without this. You must already have a conditional or unconditional offer letter for a Master\'s or PhD.', isMandatory: true },{ name: 'Two Reference Letters', consultantTip: 'Must attest to your academic excellence, leadership, and potential to be an ambassador for Ireland.', isMandatory: true },{ name: 'Personal Statement (3 Sections)', consultantTip: 'Must cover: 1. Academic/Professional Excellence. 2. How you will be an ambassador for Ireland. 3. How the scholarship aligns with your long-term goals and Ireland\'s strategic interests.', isMandatory: true },{ name: 'Academic Transcripts', consultantTip: 'Demonstrating a strong GPA.', isMandatory: true }],
    timeline: [
      { date: 'January', event: 'Call opens' },
      { date: 'March 15', event: 'Application deadline' },
      { date: 'June', event: 'Results announced' }
    ],
    maintenanceRules: [
      'Maintain excellent academic standing during the 1-year master\'s program.'
    ],
    disbursementMethod: 'Managed by your host Irish university. Usually paid in two €5,000 installments.'
  },
  {
    id: 'alise-liguria', name: 'ALiSEO Scholarship (Liguria)', amount: 'Up to €6,656/yr', amountValue: 6656,
    description: 'Regional scholarship for the University of Genoa (UNIGE) and institutions in the Liguria region.',
    deadline: '2025-08-31', requiredDocs: ['ISEE Parificato', 'Legalized Income', 'Codice Fiscale'],
    previousWinners: 1500, acceptanceRate: 80, eligibility: 'eligible', matchPercent: 82,
    country: 'Italy',
    eligibleUniversities: ['University of Genoa'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Marine Engineering', 'Robotics', 'Architecture'],
    financialBreakdown: [
      { label: 'Cash Stipend (Non-Resident)', amount: '€6,656/yr', type: 'upfront' },
      { label: 'Free Meals', amount: 'One free meal per day', type: 'waiver' },
      { label: 'Tuition Waiver', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'Genoa is famous for Robotics and Marine Engineering. ALiSEO is incredibly reliable compared to southern Italy; they rarely run out of funds. However, their CAF verification is notoriously slow. You MUST apply for the ISEE Parificato the exact day you arrive in Genoa.',
    applicationSteps: [
      { step: 1, title: 'Consular Legalization', description: 'Legalize all family financial documents.' },
      { step: 2, title: 'Submit ALiSEO Form', description: 'Apply online on the ALiSEO portal before arriving in Italy.' },
      { step: 3, title: 'Obtain ISEE Parificato in Genoa', description: 'Take your legalized documents to a CAF in Genoa to generate the ISEE.' }
    ],
    documentChecklist: [{ name: 'Passport & Italian Tax Code (Codice Fiscale)', consultantTip: 'You must get your official Codice Fiscale from the Italian Embassy during your visa process or via the Agenzia delle Entrate.', isMandatory: true },{ name: 'Family Composition Certificate', consultantTip: 'Official government document listing all members living in your household as of Dec 31st of the previous calendar year.', isMandatory: true },{ name: 'Income Certificate (Gross Income)', consultantTip: 'Italian law requires the income of the ENTIRE family unit (both parents). If only your father works, you must submit his ITRs/salary slips AND an official government Unemployment/Zero-Income Certificate for your mother. If parents are legally divorced/separated, you only need the documents of the parent you live with (must provide divorce decree).', isMandatory: true },{ name: 'Property/Real Estate Certificate (in Square Meters)', consultantTip: 'Official document proving the ownership of any houses/land. It MUST explicitly state the area in square meters. If your family rents, provide the rental agreement. If your family owns NOTHING, you must provide a \'Certificate of Non-Ownership\' from your local municipality.', isMandatory: true },{ name: 'Bank Balance & Statement (as of Dec 31st)', consultantTip: 'A bank letter stating the exact balance as of Dec 31st for accounts held by the parents in the family unit. If a parent has no bank account, a formal declaration may be needed.', isMandatory: true },{ name: 'Translation & Legalization (CRITICAL)', consultantTip: 'ALL the above documents MUST be translated into Italian by a sworn translator AND legalized (Apostille) by the Ministry of Foreign Affairs or the Italian Embassy. Unlegalized documents will be instantly rejected.', isMandatory: true },{ name: 'Registered Rental Contract in Italy (Contratto di Locazione)', consultantTip: 'If you do not get a university dorm, you MUST provide a registered rental contract in your university\'s region by Nov/Dec to receive the \'Away-from-home\' (Non-Resident) cash stipend. Airbnbs do not count.', isMandatory: false }],
    timeline: [
      { date: 'July', event: 'Application opens' },
      { date: 'August 31', event: 'Application deadline' },
      { date: 'December', event: 'First installment paid' }
    ],
    maintenanceRules: [
      'Year 1: 20 ECTS by August 10th.'
    ],
    disbursementMethod: 'Bank transfer to an Italian IBAN.'
  }
,
  {
    id: 'ucd-global-excellence', name: 'UCD Global Excellence Scholarship', amount: '50% or 100% Tuition Waiver', amountValue: 12000,
    description: 'A highly prestigious, merit-based scholarship for international (non-EU) students at University College Dublin. Covers half or full tuition.',
    deadline: '2025-03-31', requiredDocs: ['UCD Offer Letter', 'Scholarship Essay', 'Academic Transcripts'],
    previousWinners: 200, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 65,
    country: 'Ireland',
    eligibleUniversities: ['University College Dublin (UCD)'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Engineering', 'Science', 'Arts'],
    financialBreakdown: [
      { label: 'Tuition Fee Waiver', amount: '50% or 100%', type: 'waiver' }
    ],
    consultantSecret: 'You CANNOT apply for this scholarship until you have received a conditional or unconditional offer from UCD. Therefore, you must apply to UCD by December/January at the latest! Note: This scholarship strictly excludes the UCD Smurfit Graduate Business School programmes.',
    applicationSteps: [
      { step: 1, title: 'Apply to UCD Programme', description: 'Submit your main university application as early as possible.' },
      { step: 2, title: 'Receive Offer', description: 'Wait to receive your official offer letter.' },
      { step: 3, title: 'Submit Scholarship Essay', description: 'Log into your SISWeb portal and submit the separate Global Excellence application before the end of March.' }
    ],
    documentChecklist: [
      { name: 'UCD Offer Letter', consultantTip: 'Must be for an eligible full-time programme. Part-time and clinical programmes are excluded.', isMandatory: true },
      { name: 'Excellence Essay', consultantTip: 'Focus heavily on why you chose UCD specifically and how you will be a cultural ambassador for the university.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Apply for academic admission' },
      { date: 'March 31', event: 'Scholarship Application Deadline' },
      { date: 'May', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Must maintain a strong GPA to renew the scholarship in subsequent years (for Bachelors).'
    ],
    disbursementMethod: 'Directly applied as a reduction to your tuition fee invoice.'
  },
  {
    id: 'tcd-global-excellence', name: 'Trinity Global Excellence Scholarship', amount: 'Up to €5,000 Waiver', amountValue: 5000,
    description: 'Awarded to outstanding international students applying for full-time undergraduate or postgraduate programmes at Trinity College Dublin.',
    deadline: '2025-04-01 (Rolling)', requiredDocs: ['TCD Offer Letter', '200-word Statement', 'CV'],
    previousWinners: 350, acceptanceRate: 30, eligibility: 'eligible', matchPercent: 75,
    country: 'Ireland',
    eligibleUniversities: ['Trinity College Dublin'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Computer Science', 'Business', 'Humanities'],
    financialBreakdown: [
      { label: 'Tuition Fee Reduction', amount: '€2,000 to €5,000', type: 'waiver' }
    ],
    consultantSecret: 'Trinity awards these on a rolling basis! Do not wait until the April deadline. Apply as soon as you have your offer letter in January. The 200-word statement must be incredibly concise: focus entirely on your future contribution to the Trinity alumni community.',
    applicationSteps: [
      { step: 1, title: 'Secure TCD Admission', description: 'Apply for your target programme.' },
      { step: 2, title: 'Email Regional Manager', description: 'Unlike other scholarships, you often apply by emailing the Global Room or your regional Trinity representative with your documents.' }
    ],
    documentChecklist: [
      { name: 'TCD Offer Letter', consultantTip: 'Must have a valid application ID.', isMandatory: true },
      { name: '200-word Statement', consultantTip: 'Strict word limit. Focus on "How I will contribute to the Trinity community".', isMandatory: true },
      { name: 'CV / Resume', consultantTip: 'Highlight extracurriculars and leadership.', isMandatory: true }
    ],
    timeline: [
      { date: 'Rolling', event: 'Applications assessed as they arrive' },
      { date: 'April 1', event: 'Final Deadline' }
    ],
    maintenanceRules: [
      'Applicable to the first year of study only.'
    ],
    disbursementMethod: 'Applied to your fee bill.'
  },
  {
    id: 'galway-global-achievement', name: 'University of Galway Global Achievement', amount: '€2,000 Waiver', amountValue: 2000,
    description: 'A guaranteed €2,000 fee waiver for non-EU students who meet the academic criteria and accept their offer at the University of Galway.',
    deadline: '2025-05-31', requiredDocs: ['Galway Offer Letter', 'Acceptance Deposit'],
    previousWinners: 600, acceptanceRate: 90, eligibility: 'eligible', matchPercent: 95,
    country: 'Ireland',
    eligibleUniversities: ['University of Galway'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Biomedical Science', 'IT'],
    financialBreakdown: [
      { label: 'Tuition Fee Reduction', amount: '€2,000', type: 'waiver' }
    ],
    consultantSecret: 'This is practically an automatic discount if you are a high-achieving non-EU student. However, to lock it in, you MUST pay your acceptance deposit (usually €1,000) within the timeframe specified on your offer letter. If you let the offer expire, you lose the scholarship.',
    applicationSteps: [
      { step: 1, title: 'Apply to University of Galway', description: 'Submit standard application.' },
      { step: 2, title: 'Receive Offer & Scholarship Notification', description: 'The scholarship is usually offered simultaneously with your admission.' },
      { step: 3, title: 'Pay Deposit', description: 'Pay the tuition deposit to secure both your seat and the scholarship.' }
    ],
    documentChecklist: [
      { name: 'Galway Offer Letter', consultantTip: 'Read the terms; it usually requires acceptance within 14 days.', isMandatory: true }
    ],
    timeline: [
      { date: 'Rolling', event: 'Awarded at the time of offer' }
    ],
    maintenanceRules: [
      'First year of study only.'
    ],
    disbursementMethod: 'Fee reduction.'
  },
  {
    id: 'dubai-1', name: 'UAE Golden Visa & Excellence Scholarship', amount: 'Up to 100% Tuition', amountValue: 30000,
    description: 'Prestigious scholarship for outstanding international students studying at top universities in the UAE, often leading to a Golden Visa.',
    deadline: '2025-05-30', requiredDocs: ['High School/Bachelors Transcript', 'English Proficiency', 'Passport'],
    previousWinners: 500, acceptanceRate: 35, eligibility: 'maybe', matchPercent: 75,
    country: 'UAE (Dubai)',
    eligibleUniversities: ['University of Birmingham Dubai', 'Heriot-Watt University Dubai', 'American University in Dubai', 'Zayed University'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Business', 'Engineering', 'Computer Science'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: '50% - 100%', type: 'waiver' },
      { label: 'Accommodation Grant', amount: 'Variable', type: 'upfront' }
    ],
    consultantSecret: 'Dubai campuses of UK universities offer massive "Early Bird" and "Academic Excellence" scholarships. The secret is to apply before March; many give automatic 30-50% discounts if your grades are above 85% without any extra application.',
    applicationSteps: [
      { step: 1, title: 'Apply to University', description: 'Submit your application to the Dubai campus.' },
      { step: 2, title: 'Submit Scholarship Form', description: 'Most universities have a separate portal for the Chancellor or Excellence scholarships.' }
    ],
    documentChecklist: [
      { name: 'Transcripts', consultantTip: 'Must show outstanding academic performance.', isMandatory: true }
    ],
    timeline: [
      { date: 'March', event: 'Early Bird Deadline' },
      { date: 'May 30', event: 'Main Scholarship Deadline' }
    ],
    maintenanceRules: [
      'Must maintain a high GPA (e.g., 3.5/4.0) to keep the scholarship for subsequent years.'
    ],
    disbursementMethod: 'Tuition fee reduction.'
  },
  {
    id: 'sing-1', name: 'Singapore International Graduate Award (SINGA)', amount: 'S$36,000/yr', amountValue: 27000,
    description: 'Fully funded PhD scholarship for international students in Science and Engineering at top Singapore universities.',
    deadline: '2025-06-01', requiredDocs: ['Transcripts', '2 Recommendation Letters', 'Research Proposal'],
    previousWinners: 240, acceptanceRate: 15, eligibility: 'not-eligible', matchPercent: 20,
    country: 'Singapore',
    eligibleUniversities: ['National University of Singapore (NUS)', 'Nanyang Technological University (NTU)', 'A*STAR', 'SUTD'],
    eligibleCourses: ['PhD Programs', 'Biomedical Sciences', 'Engineering', 'Physical Sciences', 'Computer Science'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'S$2,700 - S$3,200', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Settling-in Allowance', amount: 'S$1,000', type: 'upfront' },
      { label: 'Airfare Grant', amount: 'S$1,500', type: 'upfront' }
    ],
    consultantSecret: 'SINGA is extremely competitive. Do not apply blindly; the secret is to secure a Principal Investigator (PI) from A*STAR or a professor from NUS/NTU who agrees to supervise your project BEFORE you submit the SINGA application.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Browse A*STAR, NUS, NTU, or SUTD for a PI whose research matches yours.' },
      { step: 2, title: 'Prepare Documents', description: 'Ensure your transcripts and LORs are ready.' },
      { step: 3, title: 'Submit SINGA Portal Application', description: 'Apply directly through the A*STAR SINGA portal.' }
    ],
    documentChecklist: [
      { name: 'Bachelor & Master Transcripts', consultantTip: 'Original and English translated.', isMandatory: true },
      { name: '2 Academic Referees', consultantTip: 'Referees must submit their reports online before the deadline.', isMandatory: true }
    ],
    timeline: [
      { date: 'June 1', event: 'Application Deadline for January Intake' },
      { date: 'December 1', event: 'Application Deadline for August Intake' }
    ],
    maintenanceRules: [
      'Maintain satisfactory progress in PhD research.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'sweden-1', name: 'SI Scholarship for Global Professionals', amount: 'Full Ride (Tuition + SEK 12,000/mo)', amountValue: 35000,
    description: 'Fully funded scholarship by the Swedish Institute for highly qualified international students with leadership experience.',
    deadline: '2025-02-28', requiredDocs: ['Motivation Letter', 'CV', '2 LORs', 'Proof of Work/Leadership Experience'],
    previousWinners: 350, acceptanceRate: 4, eligibility: 'maybe', matchPercent: 40,
    country: 'Sweden',
    eligibleUniversities: ['KTH Royal Institute of Technology', 'Lund University', 'Uppsala University', 'Chalmers University of Technology'],
    eligibleCourses: ['Master Programs', 'Engineering', 'Sustainability', 'Social Sciences', 'Business'],
    financialBreakdown: [
      { label: 'Tuition Fee', amount: 'Full Waiver', type: 'waiver' },
      { label: 'Living Stipend', amount: 'SEK 12,000/mo', type: 'monthly' },
      { label: 'Travel Grant', amount: 'SEK 15,000', type: 'upfront' }
    ],
    consultantSecret: 'The Swedish Institute places immense value on the United Nations 2030 Agenda for Sustainable Development. Your motivation letter MUST explicitly link your chosen master\'s program and your past leadership experience to specific UN Sustainable Development Goals (SDGs).',
    applicationSteps: [
      { step: 1, title: 'Apply to Swedish Universities', description: 'You must apply for up to 4 eligible master\'s programs via UniversityAdmissions.se by mid-January.' },
      { step: 2, title: 'Submit SI Scholarship Application', description: 'Apply via the Swedish Institute portal during the February application window.' }
    ],
    documentChecklist: [
      { name: 'Proof of Work and Leadership Experience', consultantTip: 'You must show at least 3,000 hours of work experience. Use the official SI form, hand-signed and stamped by your employer.', isMandatory: true },
      { name: 'Motivation Letter', consultantTip: 'Strictly use the official SI template. Focus heavily on SDGs and how you will impact your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 15', event: 'University Application Deadline' },
      { date: 'February 28', event: 'SI Scholarship Deadline' },
      { date: 'Late April', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain satisfactory academic progress (at least 22.5 ECTS per semester).'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'nl-1', name: 'NL Scholarship (formerly Holland Scholarship)', amount: '€5,000 (First Year)', amountValue: 5000,
    description: 'Funded by the Dutch Ministry of Education for international students outside the EEA pursuing a Bachelor’s or Master’s.',
    deadline: '2025-05-01', requiredDocs: ['Motivation Letter', 'Transcripts', 'English Proficiency'],
    previousWinners: 1200, acceptanceRate: 25, eligibility: 'maybe', matchPercent: 60,
    country: 'Netherlands',
    eligibleUniversities: ['Delft University of Technology', 'University of Amsterdam', 'Wageningen University', 'Erasmus University Rotterdam'],
    eligibleCourses: ['All Masters', 'All Bachelors', 'Engineering', 'Water Management', 'Business'],
    financialBreakdown: [
      { label: 'One-time Grant', amount: '€5,000', type: 'upfront' }
    ],
    consultantSecret: 'The NL Scholarship is not a full-ride, but it stacks well with university-specific excellence scholarships. Apply for it early as funds run out quickly. It is only given in the first year to help cover initial relocation costs.',
    applicationSteps: [
      { step: 1, title: 'Check University Participation', description: 'Ensure your target Dutch university participates in the program.' },
      { step: 2, title: 'Submit University Application', description: 'Apply for your chosen program first.' },
      { step: 3, title: 'Submit NL Scholarship Form', description: 'Apply directly through the university\'s portal.' }
    ],
    documentChecklist: [
      { name: 'Motivation Letter', consultantTip: 'Explain why you chose the Netherlands and how you will contribute to the international classroom.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1 / May 1', event: 'Deadlines (Varies by University)' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Applicable only for the first year of studies.'
    ],
    disbursementMethod: 'One-time bank transfer after arrival in the Netherlands.'
  },
  {
    id: 'jp-1', name: 'MEXT Scholarship (Embassy Recommendation)', amount: 'Full Ride + ¥144,000/mo', amountValue: 30000,
    description: 'The premier scholarship funded by the Japanese Government for research/postgraduate studies in Japan.',
    deadline: '2025-05-31', requiredDocs: ['Research Plan', 'Medical Certificate', 'University Transcripts'],
    previousWinners: 1000, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 30,
    country: 'Japan',
    eligibleUniversities: ['University of Tokyo', 'Kyoto University', 'Tokyo Institute of Technology', 'Osaka University'],
    eligibleCourses: ['Research Students', 'Master Programs', 'PhD Programs', 'Engineering', 'Robotics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '¥144,000/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flight Tickets', amount: 'Covered (Round Trip)', type: 'upfront' }
    ],
    consultantSecret: 'The Embassy Recommendation route is grueling. The written exam (especially English and Math) is a major filter. For the research plan, it MUST align with Japanese academic strengths and you need to show you have researched potential Japanese professors to supervise you.',
    applicationSteps: [
      { step: 1, title: 'Submit Documents to Embassy', description: 'Submit the massive dossier physically to the Japanese Embassy in your country.' },
      { step: 2, title: 'Written Exams', description: 'Pass the language and subject written exams.' },
      { step: 3, title: 'Embassy Interview', description: 'If you pass the exams, you will be interviewed.' },
      { step: 4, title: 'Obtain Letter of Acceptance', description: 'Contact Japanese universities to get a formal Letter of Acceptance.' }
    ],
    documentChecklist: [
      { name: 'Field of Study and Research Program Plan', consultantTip: 'This is the most critical document. It must be highly detailed and feasible to complete in Japan.', isMandatory: true },
      { name: 'Medical Certificate', consultantTip: 'Must be filled out by a doctor on the official MEXT form.', isMandatory: true }
    ],
    timeline: [
      { date: 'April - May', event: 'Applications Open at Embassies' },
      { date: 'June - July', event: 'Written Exams and Interviews' },
      { date: 'August', event: 'Contact Universities for Acceptance' },
      { date: 'February', event: 'Final Results Announced' }
    ],
    maintenanceRules: [
      'Must maintain good academic standing and attend classes regularly.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'nz-1', name: 'Manaaki New Zealand Scholarships', amount: 'Full Ride + Living Allowance', amountValue: 40000,
    description: 'Fully funded scholarship by the NZ Government to build future leaders in developing countries.',
    deadline: '2025-02-28', requiredDocs: ['Online Application', 'Transcripts', 'English Score'],
    previousWinners: 500, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 40,
    country: 'New Zealand',
    eligibleUniversities: ['University of Auckland', 'University of Otago', 'Victoria University of Wellington', 'Massey University'],
    eligibleCourses: ['Climate Change', 'Renewable Energy', 'Agriculture', 'Public Sector Management'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Allowance', amount: 'NZ$531/week', type: 'monthly' },
      { label: 'Establishment Allowance', amount: 'NZ$3,000', type: 'upfront' },
      { label: 'Medical Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'Like other government development scholarships (Chevening, Australia Awards), Manaaki requires a strict 2-year return home policy. The courses you choose MUST align with the specific development sectors prioritized for your home country on the Manaaki website.',
    applicationSteps: [
      { step: 1, title: 'Check Eligibility Questionnaire', description: 'Complete the online portal questionnaire to confirm eligibility.' },
      { step: 2, title: 'Submit Online Application', description: 'Choose your courses and complete the essay questions.' },
      { step: 3, title: 'Psychometric Testing & Interview', description: 'Shortlisted candidates undergo testing and an interview.' }
    ],
    documentChecklist: [
      { name: 'Motivation Essays', consultantTip: 'Focus heavily on how your study will directly impact the development goals of your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'February 1', event: 'Applications Open' },
      { date: 'February 28', event: 'Applications Close' },
      { date: 'May - July', event: 'Interviews' },
      { date: 'September', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Return home for 2 years post-graduation.',
      'Maintain satisfactory academic progress.'
    ],
    disbursementMethod: 'Fortnightly direct deposit.'
  },
  {
    id: 'kr-1', name: 'Global Korea Scholarship (GKS)', amount: 'Full Ride + ₩1,000,000/mo', amountValue: 25000,
    description: 'Fully funded scholarship by the South Korean government covering tuition, living expenses, and Korean language training.',
    deadline: '2025-03-10', requiredDocs: ['Personal Statement', 'Study Plan', '2 LORs', 'Medical Clearance'],
    previousWinners: 1300, acceptanceRate: 12, eligibility: 'maybe', matchPercent: 45,
    country: 'South Korea',
    eligibleUniversities: ['Seoul National University', 'Korea University', 'Yonsei University', 'KAIST'],
    eligibleCourses: ['Master Programs', 'PhD Programs', 'Engineering', 'Korean Studies', 'Business'],
    financialBreakdown: [
      { label: 'Monthly Allowance', amount: '₩1,000,000/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Language Course', amount: 'Fully Covered (1 Year)', type: 'waiver' },
      { label: 'Airfare', amount: 'Round Trip', type: 'upfront' }
    ],
    consultantSecret: 'GKS is unique because it forces you to spend your entire first year doing intensive Korean language training before your master\'s even begins. If you don\'t pass the TOPIK Level 3 exam by the end of the year, your degree funding is canceled. Apply via the Embassy Track if your profile is strong overall, or University Track if your academic match to a specific professor is extremely high.',
    applicationSteps: [
      { step: 1, title: 'Choose Track', description: 'Decide between Embassy Track (apply to 3 unis) or University Track (apply to 1 uni).' },
      { step: 2, title: 'Submit Documents', description: 'Submit physically to the Korean Embassy or directly to the University.' },
      { step: 3, title: 'Interviews', description: 'If shortlisted, attend an interview (in English or Korean).' }
    ],
    documentChecklist: [
      { name: 'Personal Statement', consultantTip: 'Highlight your interest in Korean culture and how you will bridge the gap between Korea and your home country.', isMandatory: true },
      { name: 'Study Plan', consultantTip: 'Needs to be very detailed, covering both language study goals and academic research.', isMandatory: true }
    ],
    timeline: [
      { date: 'February - March', event: 'Applications Open' },
      { date: 'May', event: 'Interview Results' },
      { date: 'Late June', event: 'Final Grantees Announced' }
    ],
    maintenanceRules: [
      'Must achieve TOPIK Level 3 within the first year.',
      'Must maintain a GPA of at least 2.64/4.00.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'cn-1', name: 'Chinese Government Scholarship (CGS)', amount: 'Full Ride + ¥3,000/mo', amountValue: 20000,
    description: 'Bilateral scholarship program for international students to study in China, covering tuition, dorm, and stipend.',
    deadline: '2025-02-28', requiredDocs: ['Study Plan', 'Physical Exam Record', 'HSK/IELTS'],
    previousWinners: 5000, acceptanceRate: 20, eligibility: 'maybe', matchPercent: 55,
    country: 'China',
    eligibleUniversities: ['Tsinghua University', 'Peking University', 'Zhejiang University', 'Shanghai Jiao Tong University'],
    eligibleCourses: ['Medicine', 'Engineering', 'Mandarin Studies', 'International Relations', 'Economics'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '¥3,000/mo', type: 'monthly' },
      { label: 'Tuition & Dorm', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Medical Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'For CGS (Type A/B), securing an "Pre-Admission Letter" from a Chinese university professor drastically increases your chances from 20% to over 80%. Don\'t just apply blindly; email professors in October/November with your CV and ask for this letter before the CGS deadline.',
    applicationSteps: [
      { step: 1, title: 'Get Pre-Admission', description: 'Contact universities to get a Pre-Admission Letter.' },
      { step: 2, title: 'CGS Information System', description: 'Apply online through the CSC portal.' },
      { step: 3, title: 'Submit to Dispatching Authority', description: 'Send documents to your local Chinese Embassy or dispatching agency.' }
    ],
    documentChecklist: [
      { name: 'Foreigner Physical Examination Form', consultantTip: 'Must use the exact official form, stamped and signed by a public hospital.', isMandatory: true },
      { name: 'Study Plan (800 words)', consultantTip: 'Focus on technical/academic specifics rather than just "I love Chinese culture".', isMandatory: true }
    ],
    timeline: [
      { date: 'November - February', event: 'Application Window' },
      { date: 'July', event: 'Admission Letters Sent' },
      { date: 'September', event: 'Program Starts' }
    ],
    maintenanceRules: [
      'Must pass the Annual Review of Chinese Government Scholarship Status.'
    ],
    disbursementMethod: 'Monthly direct deposit (via university).'
  },
  {
    id: 'uk-1', name: 'Clarendon Fund Scholarships', amount: 'Full Ride (Tuition + £18,622/yr)', amountValue: 65000,
    description: 'Highly competitive and prestigious scholarship covering course fees and a living grant at the University of Oxford.',
    deadline: '2025-01-05 (Varies by course)', requiredDocs: ['Oxford Application', 'Transcripts', 'SOP'],
    previousWinners: 200, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 10,
    country: 'UK',
    eligibleUniversities: ['University of Oxford'],
    eligibleCourses: ['All Masters', 'All PhDs', 'DPhil', 'MBA (Partial)'],
    financialBreakdown: [
      { label: 'Living Grant', amount: '£18,622/yr', type: 'monthly' },
      { label: 'Course Fees', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'There is NO separate application for the Clarendon Scholarship. If you apply to Oxford by the December/January deadline, you are automatically considered. They only care about one thing: extreme academic excellence (usually requiring a First-Class Honours / 3.8+ GPA and stellar academic references).',
    applicationSteps: [
      { step: 1, title: 'Apply to Oxford', description: 'Submit your graduate application to the University of Oxford by the relevant December or January deadline.' },
      { step: 2, title: 'Automatic Consideration', description: 'Academics evaluate your application for admission and simultaneously nominate the top 1-2% for Clarendon.' }
    ],
    documentChecklist: [
      { name: 'Outstanding Academic Record', consultantTip: 'This is not a holistic leadership scholarship like Chevening. Clarendon is purely about academic and research brilliance.', isMandatory: true }
    ],
    timeline: [
      { date: 'December / January', event: 'Course Application Deadline' },
      { date: 'Late April', event: 'Scholarship Offers Sent' }
    ],
    maintenanceRules: [
      'Maintain Oxford\'s rigorous academic standards.'
    ],
    disbursementMethod: 'Quarterly direct deposit.'
  },
  {
    id: 'de-1', name: 'Heinrich Böll Foundation Scholarships', amount: '€1,135/mo', amountValue: 13620,
    description: 'Granted to students studying in Germany who align with the Green political foundation\'s values (ecology, democracy, solidarity).',
    deadline: '2025-03-01', requiredDocs: ['Motivation Letter', 'Expert Reference', 'Proof of Social Engagement'],
    previousWinners: 1200, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 50,
    country: 'Germany',
    eligibleUniversities: ['All state-recognized German Universities'],
    eligibleCourses: ['All Masters', 'All PhDs', 'Environmental Science', 'Political Science', 'Social Sciences'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '€934/mo (Master) / €1,350 (PhD)', type: 'monthly' },
      { label: 'Study Costs Allowance', amount: '€300/mo', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Usually Free in Germany', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship is highly ideological. If your motivation letter does not strongly reflect active civic engagement, environmental activism, or human rights advocacy, you will be rejected regardless of your academic grades.',
    applicationSteps: [
      { step: 1, title: 'Gather References', description: 'You need an expert reference (university professor) and a personal reference (NGO/civic leader).' },
      { step: 2, title: 'Apply via Böll Portal', description: 'Submit the application online during the application window (March/September).' },
      { step: 3, title: 'Interview Workshop', description: 'Shortlisted candidates attend a selection workshop and interview.' }
    ],
    documentChecklist: [
      { name: 'Proof of Social Engagement', consultantTip: 'Official letters from NGOs or civic groups detailing your volunteer work.', isMandatory: true },
      { name: 'Motivation Letter', consultantTip: 'Must align with Green values: ecology, sustainability, democracy, and human rights.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Applications Open' },
      { date: 'March 1', event: 'Application Deadline' },
      { date: 'May/June', event: 'Selection Workshops' }
    ],
    maintenanceRules: [
      'Must maintain good academic standing and continue civic engagement.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'tr-1', name: 'Turkiye Burslari Scholarship', amount: 'Full Ride + ₺3,500/mo', amountValue: 15000,
    description: 'Fully funded scholarship by the Turkish government covering tuition, dorms, health insurance, and a 1-year Turkish language course.',
    deadline: '2025-02-20', requiredDocs: ['Letter of Intent', 'Transcripts', 'Reference Letters'],
    previousWinners: 5000, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 65,
    country: 'Turkey',
    eligibleUniversities: ['Middle East Technical University', 'Istanbul University', 'Bilkent University', 'Koc University'],
    eligibleCourses: ['All Bachelors', 'All Masters', 'All PhDs', 'Medicine', 'Engineering', 'Islamic Studies'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '₺3,500 - ₺6,500/mo', type: 'monthly' },
      { label: 'Tuition Exemption', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Accommodation', amount: 'Free Dormitory', type: 'waiver' },
      { label: 'Flight Ticket', amount: 'One-off Return Ticket', type: 'upfront' }
    ],
    consultantSecret: 'Turkiye Burslari requires you to learn Turkish for the first year, even if your university program is 100% in English. When applying, you do not need separate university admission; the scholarship application IS the university application. Apply early, the portal crashes on the last day.',
    applicationSteps: [
      { step: 1, title: 'Create TB Portal Account', description: 'Register on the official Turkiye Burslari portal.' },
      { step: 2, title: 'Select University Preferences', description: 'You can choose up to 12 universities/programs.' },
      { step: 3, title: 'Embassy Interview', description: 'Shortlisted candidates are invited for a 15-minute interview at the Turkish Embassy or online.' }
    ],
    documentChecklist: [
      { name: 'Letter of Intent', consultantTip: 'This is the most important part. Answer all questions clearly regarding your future goals and how Turkey fits into them.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 10', event: 'Applications Open' },
      { date: 'February 20', event: 'Application Deadline' },
      { date: 'June - July', event: 'Interviews' },
      { date: 'August', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Must pass the C1 Turkish language exam at the end of the first year.'
    ],
    disbursementMethod: 'Monthly via a specific state bank card.'
  },
  {
    id: 'us-1', name: 'Knight-Hennessy Scholars', amount: 'Full Ride (Tuition + Living)', amountValue: 90000,
    description: 'Stanford University\'s premier fully funded scholarship program for graduate students across all disciplines.',
    deadline: '2024-10-09 (Reopens mid-2025)', requiredDocs: ['Stanford App', 'KHS App', 'Video Story', 'Essays'],
    previousWinners: 85, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'USA',
    eligibleUniversities: ['Stanford University'],
    eligibleCourses: ['All Masters', 'All PhDs', 'MD', 'JD', 'MBA'],
    financialBreakdown: [
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Stipend', amount: 'Generous monthly allowance', type: 'monthly' },
      { label: 'Travel Grant', amount: 'Annual flight to/from Stanford', type: 'upfront' }
    ],
    consultantSecret: 'Knight-Hennessy does not just look for smart people; they look for visionary, rebellious thinkers who will challenge the status quo. Your essays must reflect audacity and action, not just academic perfection. The "Video Story" is a critical component—be authentic, not overly produced.',
    applicationSteps: [
      { step: 1, title: 'Apply to Knight-Hennessy', description: 'Submit the separate KHS application usually in early October.' },
      { step: 2, title: 'Apply to Stanford Degree', description: 'Submit your standard Stanford graduate program application by its specific deadline.' },
      { step: 3, title: 'Immersion Weekend', description: 'Finalists are invited to Stanford for an assessment weekend in February/March.' }
    ],
    documentChecklist: [
      { name: 'Connect the Dots Essay', consultantTip: 'Explain how your past experiences connect to your future vision. Be deeply personal.', isMandatory: true },
      { name: 'Video Story', consultantTip: 'A 2-minute video where you teach them something or tell a compelling story. Keep it natural.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'KHS Application Deadline' },
      { date: 'January', event: 'Finalists Notified' },
      { date: 'February / March', event: 'Immersion Weekend (Interviews)' }
    ],
    maintenanceRules: [
      'Actively participate in the King Global Leadership Program (KGLP).'
    ],
    disbursementMethod: 'Direct deposit via Stanford Financial Aid.'
  },
  {
    id: 'fr-1', name: 'Emile Boutmy Scholarship', amount: 'Up to €14,210/yr', amountValue: 14210,
    description: 'Sciences Po’s premier scholarship for top international students from outside the EU.',
    deadline: '2025-01-03 (Master) / 2025-02-25 (Bachelor)', requiredDocs: ['Academic Record', 'CV', 'Language Test', 'Income Proof (sometimes)'],
    previousWinners: 300, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 40,
    country: 'France',
    eligibleUniversities: ['Sciences Po'],
    eligibleCourses: ['All Bachelors', 'All Masters', 'International Relations', 'Political Science', 'Economics'],
    financialBreakdown: [
      { label: 'Tuition Grant (Master)', amount: '€13,100/yr', type: 'waiver' },
      { label: 'Tuition Grant (Bachelor)', amount: 'Up to €14,210/yr', type: 'waiver' }
    ],
    consultantSecret: 'Unlike many merit scholarships, the Emile Boutmy committee also looks at your socio-economic background to ensure diversity. If you come from a developing country or have financial constraints, subtly weave this narrative into your motivation letter without making it a "pity story".',
    applicationSteps: [
      { step: 1, title: 'Apply to Sciences Po', description: 'Submit your complete admission application.' },
      { step: 2, title: 'Indicate Scholarship Interest', description: 'In the financial information section of your Sciences Po application, you must explicitly tick the box for the Emile Boutmy scholarship.' },
      { step: 3, title: 'Provide Financial Info', description: 'Provide information about your family\'s financial situation if requested.' }
    ],
    documentChecklist: [
      { name: 'Language Test (French/English)', consultantTip: 'Must meet the specific program requirements (e.g., C1 French or IELTS 7.0).', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Applications Open' },
      { date: 'January / February', event: 'Application Deadlines' },
      { date: 'May - June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'You must not defer your admission.',
      'Maintain excellent academic performance.'
    ],
    disbursementMethod: 'Tuition fee reduction.'
  },
  {
    id: 'ch-1', name: 'ETH Zurich Excellence Scholarship (ESOP)', amount: 'CHF 12,000/semester + Tuition', amountValue: 24000,
    description: 'A highly competitive scholarship covering full study and living costs for a Master’s degree at ETH Zurich.',
    deadline: '2024-11-30 (Reopens Nov 2025)', requiredDocs: ['Pre-Proposal for Master Thesis', '2 LORs', 'Top 10% Bachelor Rank'],
    previousWinners: 60, acceptanceRate: 2, eligibility: 'not-eligible', matchPercent: 15,
    country: 'Switzerland',
    eligibleUniversities: ['ETH Zurich'],
    eligibleCourses: ['All Masters', 'Computer Science', 'Physics', 'Engineering', 'Mathematics'],
    financialBreakdown: [
      { label: 'Living & Study Grant', amount: 'CHF 12,000/semester', type: 'monthly' },
      { label: 'Tuition Fee Exemption', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'ESOP requires you to write a "Pre-Proposal for your Master\'s Thesis" BEFORE you even start the program. This shows they only want students who already have a clear, highly advanced research vision. Reach out to ETH professors beforehand to ensure your proposal aligns with their active research groups.',
    applicationSteps: [
      { step: 1, title: 'Apply for Master\'s Program', description: 'Submit your regular application via the eApply portal.' },
      { step: 2, title: 'Upload ESOP Documents', description: 'Upload the specific ESOP documents (Pre-Proposal, LORs) in the same portal.' }
    ],
    documentChecklist: [
      { name: 'Master Thesis Pre-Proposal', consultantTip: 'Max 3-4 pages. Must show deep technical understanding and feasibility at ETH.', isMandatory: true },
      { name: 'Proof of Top 10% Ranking', consultantTip: 'A formal letter from your Bachelor\'s university stating you are in the top 10% of your class.', isMandatory: true }
    ],
    timeline: [
      { date: 'November 1', event: 'Application Opens' },
      { date: 'November 30', event: 'Application Deadline' },
      { date: 'March', event: 'Admission & Scholarship Decisions' }
    ],
    maintenanceRules: [
      'Must complete the degree within the regular study duration (3-4 semesters).'
    ],
    disbursementMethod: 'Paid per semester to a Swiss bank account.'
  },
  {
    id: 'ca-1', name: 'Lester B. Pearson International Scholarship', amount: 'Full Ride (Tuition + Books + Living)', amountValue: 70000,
    description: 'The University of Toronto’s most prestigious and competitive scholarship for international undergrads.',
    deadline: '2024-11-08 (Nomination) / 2025-01-15 (Application)', requiredDocs: ['High School Nomination', 'OUAC Application', 'Essays'],
    previousWinners: 37, acceptanceRate: 1, eligibility: 'not-eligible', matchPercent: 5,
    country: 'Canada',
    eligibleUniversities: ['University of Toronto'],
    eligibleCourses: ['All Bachelors', 'Engineering', 'Computer Science', 'Life Sciences', 'Humanities'],
    financialBreakdown: [
      { label: 'Tuition & Fees', amount: 'Full Exemption for 4 years', type: 'waiver' },
      { label: 'Residence Support', amount: 'Full Coverage', type: 'waiver' },
      { label: 'Books & Incidentals', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'You CANNOT apply directly. Your high school must officially nominate you. Many high schools don’t even know this exists. The secret is to approach your school principal or counselor in September of your senior year and ask them to register on the U of T portal to nominate you as their single candidate.',
    applicationSteps: [
      { step: 1, title: 'School Nomination', description: 'Your school must register and nominate you by November.' },
      { step: 2, title: 'Apply to U of T (OUAC)', description: 'Submit your application to the University of Toronto via OUAC by December.' },
      { step: 3, title: 'Complete Pearson Application', description: 'Once nominated and applied, you will receive a private link to complete the Pearson application (essays/video).' }
    ],
    documentChecklist: [
      { name: 'High School Nomination Form', consultantTip: 'Ensure your counselor submits this on time. Only ONE student per school can be nominated.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'School Nomination Deadline' },
      { date: 'December', event: 'OUAC Application Deadline' },
      { date: 'January', event: 'Student Scholarship Application Deadline' },
      { date: 'April', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain good academic standing at U of T.'
    ],
    disbursementMethod: 'Direct tuition waiver and residence funding.'
  },
  {
    id: 'tw-1', name: 'TaiwanICDF Scholarship', amount: 'Full Ride + NT$15,000/mo', amountValue: 18000,
    description: 'A fully funded scholarship provided by the Taiwan International Cooperation and Development Fund for students from allied and friendly developing nations.',
    deadline: '2025-03-15', requiredDocs: ['TaiwanICDF App', 'University App', 'Health Certificate', 'Transcripts'],
    previousWinners: 200, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 55,
    country: 'Taiwan',
    eligibleUniversities: ['National Taiwan University', 'National Tsing Hua University', 'Taipei Medical University'],
    eligibleCourses: ['Agriculture', 'Public Health', 'Engineering', 'Information Technology', 'Business'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: 'NT$15,000 - NT$17,000/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Airfare & Housing', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'You must apply BOTH to the TaiwanICDF portal AND the specific partner university portal. The list of eligible countries is strict. Unlike many Asian scholarships, TaiwanICDF programs are taught entirely in English, so no mandatory Mandarin year is required.',
    applicationSteps: [
      { step: 1, title: 'Check Country Eligibility', description: 'Confirm your country is on the official TaiwanICDF list.' },
      { step: 2, title: 'Apply to University', description: 'Submit an application directly to the specific TaiwanICDF partner program at a Taiwanese university.' },
      { step: 3, title: 'Submit ICDF Application', description: 'Complete the online ICDF application and submit a physical copy to the ROC (Taiwan) Embassy or Representative Office.' }
    ],
    documentChecklist: [
      { name: 'Health Certificate', consultantTip: 'Must be issued within 3 months of application using the official TaiwanICDF format.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 1', event: 'Applications Open' },
      { date: 'March 15', event: 'Applications Close' },
      { date: 'June', event: 'Winners Announced' }
    ],
    maintenanceRules: [
      'Maintain good academic performance (usually above 80/100 average).'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'ie-1', name: 'Government of Ireland International Education Scholarships', amount: '€10,000 + Tuition Exemption', amountValue: 20000,
    description: 'Prestigious national scholarship awarded to high-calibre students from non-EEA countries to study in Ireland for one year.',
    deadline: '2025-03-13', requiredDocs: ['University Offer', 'Personal Statement', '2 References'],
    previousWinners: 60, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 45,
    country: 'Ireland',
    eligibleUniversities: ['Trinity College Dublin', 'UCD', 'University of Galway', 'UCC'],
    eligibleCourses: ['Final Year Bachelor', 'All Masters', 'PhD (1 Year)'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '€10,000 (One-off)', type: 'upfront' },
      { label: 'Tuition Fee', amount: 'Full Exemption (1 Year)', type: 'waiver' }
    ],
    consultantSecret: 'To apply, you MUST already have a conditional or unconditional offer from an eligible Irish Higher Education Institution. The evaluation is heavily weighted towards your personal statement (40 marks) and your academic record (40 marks). Focus on how you will be an ambassador for Ireland.',
    applicationSteps: [
      { step: 1, title: 'Secure an Offer', description: 'Apply early to an Irish university and get your offer letter.' },
      { step: 2, title: 'Apply via HEA Portal', description: 'Submit your application on the Higher Education Authority (HEA) portal.' }
    ],
    documentChecklist: [
      { name: 'Offer Letter', consultantTip: 'Conditional offers are perfectly fine, but you must have one.', isMandatory: true },
      { name: 'Personal Statement', consultantTip: 'Explain your interest in Ireland and how you will promote links with your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Call for Applications Opens' },
      { date: 'March 13', event: 'Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Applicable for one year only.'
    ],
    disbursementMethod: 'Paid in two €5,000 installments.'
  },
  {
    id: 'au-1', name: 'Australian Government Research Training Program (RTP)', amount: 'Full Ride + AUD 34,400/yr', amountValue: 55000,
    description: 'Fully funded scholarship for domestic and international students undertaking a Research Doctorate or Research Masters degree.',
    deadline: '2025-08-31 (Varies by Uni)', requiredDocs: ['Research Proposal', 'Publications', 'Supervisor Acceptance'],
    previousWinners: 1000, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 35,
    country: 'Australia',
    eligibleUniversities: ['All Australian Universities (e.g., ANU, UniMelb, UNSW)'],
    eligibleCourses: ['PhD Programs', 'Master by Research'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: 'AUD $34,400/yr', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Health Cover (OSHC)', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'RTP is decentralized. The government gives the money to universities, and universities pick the winners. Your number one priority is finding a supervisor who will champion your application to the university faculty committee. Publications in Q1/Q2 journals are almost mandatory for international students to win.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Email potential supervisors with your CV and a 2-page research proposal.' },
      { step: 2, title: 'Apply for Admission & RTP', description: 'When you apply for the PhD, you usually just check a box to be considered for the RTP.' }
    ],
    documentChecklist: [
      { name: 'Expression of Interest (EOI)', consultantTip: 'Many faculties require an EOI to be approved before you can formally apply.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Must be highly detailed and align with the supervisor\'s grants/research focus.', isMandatory: true }
    ],
    timeline: [
      { date: 'Variable', event: 'Check specific university websites.' },
      { date: 'August - October', event: 'Common deadlines for Semester 1 (Feb) start.' }
    ],
    maintenanceRules: [
      'Maintain satisfactory research progress.'
    ],
    disbursementMethod: 'Fortnightly direct deposit.'
  },
  {
    id: 'it-1', name: 'Invest Your Talent in Italy', amount: '€8,100/yr + Tuition Exemption', amountValue: 8100,
    description: 'Scholarship offered by the Italian Ministry of Foreign Affairs for students from select countries pursuing Master\'s degrees in Engineering, Advanced Technologies, Architecture, Design, or Economics.',
    deadline: '2025-03-01', requiredDocs: ['Academic Transcripts', 'Video Resume', 'English Certificate'],
    previousWinners: 150, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 40,
    country: 'Italy',
    eligibleUniversities: ['Politecnico di Milano', 'Sapienza University of Rome', 'University of Padua', 'Politecnico di Torino'],
    eligibleCourses: ['Engineering', 'Architecture', 'Design', 'Economics', 'Management'],
    financialBreakdown: [
      { label: 'Living Grant', amount: '€900/mo (for 9 months)', type: 'monthly' },
      { label: 'Tuition Fee', amount: 'Full Exemption', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship uniquely requires a 1-minute "Video Resume". This video is the deciding factor. Do not just read your CV; show your personality, your passion for Italian design/engineering, and your specific career goals. A mandatory 3-month internship at an Italian company is part of the scholarship program.',
    applicationSteps: [
      { step: 1, title: 'Apply to University', description: 'You must apply for admission to one of the participating Master\'s programs.' },
      { step: 2, title: 'Submit IYT Application', description: 'Submit the separate IYT scholarship application online, including the video resume.' }
    ],
    documentChecklist: [
      { name: 'Video Resume', consultantTip: '1 minute max. Keep it professional but creative. Good lighting and clear audio are crucial.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Applications Open' },
      { date: 'March 1', event: 'Application Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Must complete a 3-month full-time internship at an Italian company.',
      'Must attend Italian language courses.'
    ],
    disbursementMethod: 'Quarterly direct deposit to an Italian bank account.'
  },
  {
    id: 'be-1', name: 'VLIR-UOS Scholarship', amount: 'Full Ride + €1,150/mo', amountValue: 25000,
    description: 'Fully funded scholarships for students from 31 developing countries to study English-taught Master\'s programs in Flanders, Belgium.',
    deadline: '2025-02-28 (Varies by program)', requiredDocs: ['Motivation Letter', 'Professional Experience Proof', 'Academic Records'],
    previousWinners: 130, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 50,
    country: 'Belgium',
    eligibleUniversities: ['KU Leuven', 'Ghent University', 'University of Antwerp', 'Vrije Universiteit Brussel'],
    eligibleCourses: ['Water Resources', 'Rural Development', 'Global Health', 'Statistics', 'Marine Ecology'],
    financialBreakdown: [
      { label: 'Living Allowance', amount: '€1,150/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Coverage', type: 'waiver' },
      { label: 'Travel & Logistics', amount: 'Flight + €700 Logistics allowance', type: 'upfront' }
    ],
    consultantSecret: 'VLIR-UOS is strongly development-oriented. They heavily favor candidates who already have relevant professional experience in their home country (NGOs, government, academia). Your motivation letter must clearly explain how this specific Belgian degree will help you solve a specific developmental challenge back home.',
    applicationSteps: [
      { step: 1, title: 'Check Eligibility', description: 'Ensure your country is on the VLIR-UOS list of 31 eligible nations.' },
      { step: 2, title: 'Apply to Eligible Master\'s', description: 'Apply directly to the specific Master\'s program at the participating Flemish university.' },
      { step: 3, title: 'Indicate Scholarship Request', description: 'During the university application, indicate that you wish to be considered for the VLIR-UOS scholarship.' }
    ],
    documentChecklist: [
      { name: 'Proof of Professional Experience', consultantTip: 'Employment certificates demonstrating your relevant work experience in a developing country.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Applications Open' },
      { date: 'Feb - Mar', event: 'Program Specific Deadlines' },
      { date: 'May', event: 'Selection Results' }
    ],
    maintenanceRules: [
      'Must return to home country after graduation to apply the acquired knowledge.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'sg-2', name: 'Nanyang President\'s Graduate Scholarship (NPGS)', amount: 'Full Ride + S$3,200/mo', amountValue: 45000,
    description: 'Highly competitive, prestigious scholarship for outstanding international students to pursue a PhD at Nanyang Technological University (NTU).',
    deadline: '2024-12-31', requiredDocs: ['Research Proposal', '2 Academic Referees', 'Publications (Optional but Recommended)'],
    previousWinners: 30, acceptanceRate: 2, eligibility: 'not-eligible', matchPercent: 10,
    country: 'Singapore',
    eligibleUniversities: ['Nanyang Technological University (NTU)'],
    eligibleCourses: ['All PhD Programs'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: 'S$3,200/mo', type: 'monthly' },
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Conference Allowance', amount: 'S$4,000/yr', type: 'upfront' },
      { label: 'IT Allowance', amount: 'S$1,500 (One-off)', type: 'upfront' }
    ],
    consultantSecret: 'The NPGS requires you to graduate with a First-Class Honours degree (or equivalent). It is extremely competitive. Having a potential NTU supervisor who strongly supports your application is the unspoken prerequisite. Secure a supervisor\'s endorsement before you even apply.',
    applicationSteps: [
      { step: 1, title: 'Find a Supervisor', description: 'Identify and contact a potential PhD supervisor at NTU.' },
      { step: 2, title: 'Submit Online Application', description: 'Apply for admission to the PhD program and select the NPGS option.' }
    ],
    documentChecklist: [
      { name: 'Research Proposal', consultantTip: 'Must be highly innovative and align with the university\'s core research thrusts.', isMandatory: true },
      { name: 'Academic Referee Reports', consultantTip: 'Your referees must submit their reports online before the deadline.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Applications Open for August Intake' },
      { date: 'December 31', event: 'Application Deadline' },
      { date: 'March', event: 'Interviews' },
      { date: 'May', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain a Cumulative Grade Point Average (CGPA) of at least 3.5/5.0.',
      'Must perform 312 hours of teaching/research duties.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'nl-2', name: 'Radboud Scholarship Programme', amount: 'Partial Tuition Waiver + Visa Costs', amountValue: 12000,
    description: 'A highly selective scholarship programme for talented, non-EEA students to study an English-taught Master’s degree program at Radboud University.',
    deadline: '2025-02-28', requiredDocs: ['Motivation Letter', '2 Reference Letters', 'CV'],
    previousWinners: 25, acceptanceRate: 8, eligibility: 'maybe', matchPercent: 50,
    country: 'Netherlands',
    eligibleUniversities: ['Radboud University'],
    eligibleCourses: ['Most Master\'s Programs', 'Medical Biology', 'Molecular Life Sciences', 'Physics', 'Computing Science'],
    financialBreakdown: [
      { label: 'Tuition Waiver', amount: 'Reduces fee to €2,530', type: 'waiver' },
      { label: 'Visa & Residence Permit', amount: 'Covered', type: 'upfront' },
      { label: 'Health Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'While not a full ride, the Radboud Scholarship makes studying in the Netherlands extremely affordable by reducing international tuition to the much lower EU rate. Your motivation letter must show outstanding academic excellence and a very specific alignment with the research conducted at Radboud.',
    applicationSteps: [
      { step: 1, title: 'Apply for Admission', description: 'Submit an application for admission to a Master\'s program in OSIRIS Application.' },
      { step: 2, title: 'Indicate Scholarship', description: 'Indicate that you wish to apply for a Radboud Scholarship during your admission application.' }
    ],
    documentChecklist: [
      { name: 'Motivation Letter', consultantTip: 'Focus heavily on academic achievements and specific research interest at Radboud.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Applications Open' },
      { date: 'February 28', event: 'Application Deadline' },
      { date: 'Mid-April', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain good academic progress.'
    ],
    disbursementMethod: 'Tuition reduction and direct payment for visa/insurance.'
  },
  {
    id: 'sa-1', name: 'KAUST Fellowship', amount: 'Full Ride + $20,000-$30,000/yr', amountValue: 80000,
    description: 'One of the most generous fellowships in the world, covering full tuition, free luxury housing, medical/dental, and a massive stipend for STEM students at King Abdullah University of Science and Technology.',
    deadline: '2025-01-11', requiredDocs: ['Statement of Purpose', '3 LORs', 'CV', 'Transcripts'],
    previousWinners: 300, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 35,
    country: 'Saudi Arabia',
    eligibleUniversities: ['KAUST (King Abdullah University of Science and Technology)'],
    eligibleCourses: ['STEM Master\'s', 'STEM PhD Programs'],
    financialBreakdown: [
      { label: 'Living Stipend', amount: '$20,000 - $30,000/yr', type: 'monthly' },
      { label: 'Tuition', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Housing', amount: 'Free Private Housing', type: 'waiver' },
      { label: 'Relocation & Travel', amount: 'Annual flight + Relocation bonus', type: 'upfront' }
    ],
    consultantSecret: 'KAUST is swimming in funding. The admissions process includes a grueling academic interview and often a personal interview to ensure you can adapt to life on their enclosed, luxury campus. Reach out to KAUST faculty early; if a professor wants you in their lab, you will get the fellowship.',
    applicationSteps: [
      { step: 1, title: 'Submit Online Application', description: 'Complete the KAUST admissions application.' },
      { step: 2, title: 'Academic Interview', description: 'If shortlisted, you will undergo a technical interview with faculty.' },
      { step: 3, title: 'Personal Interview', description: 'A second interview to discuss your goals and cultural adaptability.' }
    ],
    documentChecklist: [
      { name: 'Statement of Purpose', consultantTip: 'Must clearly articulate your research interests and how they align with KAUST\'s state-of-the-art facilities.', isMandatory: true }
    ],
    timeline: [
      { date: 'October - January', event: 'Application Window' },
      { date: 'February - March', event: 'Interviews' },
      { date: 'April', event: 'Offers Made' }
    ],
    maintenanceRules: [
      'Maintain strong academic and research performance.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'uk-2', name: 'Gates Cambridge Scholarship', amount: 'Full Ride + £21,000/yr', amountValue: 75000,
    description: 'Established by a donation from the Bill and Melinda Gates Foundation to fund outstanding applicants from outside the UK to pursue a postgraduate degree at the University of Cambridge.',
    deadline: '2024-10-11 (US Citizens) / 2024-12-05 (Others)', requiredDocs: ['Gates Reference', '2 Academic References', 'Research Proposal (PhD)'],
    previousWinners: 80, acceptanceRate: 1.5, eligibility: 'not-eligible', matchPercent: 5,
    country: 'UK',
    eligibleUniversities: ['University of Cambridge'],
    eligibleCourses: ['PhD Programs', 'MPhil Programs', 'Most Master\'s Degrees'],
    financialBreakdown: [
      { label: 'Maintenance Allowance', amount: '£21,000/yr', type: 'monthly' },
      { label: 'University Composition Fee', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Flights & Visa', amount: 'Covered', type: 'upfront' },
      { label: 'Family Allowance', amount: 'Up to £11,604 for one child', type: 'monthly' }
    ],
    consultantSecret: 'Gates Cambridge looks for 4 criteria: Outstanding intellect, reasons for choice of course, a commitment to improving the lives of others, and leadership capacity. The "Gates Reference" is the most crucial document—it must not just talk about your grades, but explicitly detail your leadership and commitment to social impact.',
    applicationSteps: [
      { step: 1, title: 'Apply via Applicant Portal', description: 'Apply for your specific course, college place, and the Gates Scholarship simultaneously via the Cambridge Applicant Portal.' },
      { step: 2, title: 'Departmental Nomination', description: 'Academic departments rank their best applicants and nominate them to the Gates Trust.' },
      { step: 3, title: 'Gates Interview', description: 'Shortlisted candidates undergo a rigorous 25-minute interview focusing heavily on leadership and social impact.' }
    ],
    documentChecklist: [
      { name: 'Gates Reference', consultantTip: 'This cannot be a generic academic reference. Your referee must specifically address your fit for the Gates criteria, especially leadership.', isMandatory: true },
      { name: 'Gates Statement', consultantTip: 'A 3000-character essay detailing why you fit the Gates criteria.', isMandatory: true }
    ],
    timeline: [
      { date: 'September', event: 'Applications Open' },
      { date: 'December', event: 'Application Deadline (Non-US)' },
      { date: 'Late February', event: 'Interviews' },
      { date: 'Late March', event: 'Offers Made' }
    ],
    maintenanceRules: [
      'Maintain academic excellence.'
    ],
    disbursementMethod: 'Quarterly direct deposit.'
  },
  {
    id: 'dk-1', name: 'Danish Government Scholarships', amount: 'Full Tuition + DKK 6,090/mo', amountValue: 20000,
    description: 'Scholarships for highly qualified non-EU/EEA students studying for a Master\'s degree at participating Danish universities.',
    deadline: '2025-01-15 (Varies by Uni)', requiredDocs: ['Academic Transcripts', 'Motivation Letter', 'English Proficiency'],
    previousWinners: 80, acceptanceRate: 12, eligibility: 'maybe', matchPercent: 45,
    country: 'Denmark',
    eligibleUniversities: ['University of Copenhagen', 'Aarhus University', 'Technical University of Denmark (DTU)', 'Aalborg University'],
    eligibleCourses: ['All Masters', 'Engineering', 'Life Sciences', 'Social Sciences'],
    financialBreakdown: [
      { label: 'Tuition Fee Waiver', amount: 'Full or Partial', type: 'waiver' },
      { label: 'Living Grant', amount: 'DKK 6,090/mo (Optional, depends on Uni)', type: 'monthly' }
    ],
    consultantSecret: 'There is no separate application for this scholarship. When you apply for admission to a Danish university as a non-EU citizen, you are automatically assessed for it. However, the exact benefits (full waiver vs partial waiver vs waiver + living grant) are entirely up to the individual university\'s discretion.',
    applicationSteps: [
      { step: 1, title: 'Apply to University', description: 'Submit your Master\'s application before the January/February deadline.' },
      { step: 2, title: 'Automatic Assessment', description: 'If you are ranked among the very best applicants, the university will offer you the scholarship.' }
    ],
    documentChecklist: [
      { name: 'Motivation Letter', consultantTip: 'Since there is no separate scholarship essay, your main admission essay must be flawless and clearly show your academic brilliance.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 15', event: 'Common Admission Deadline' },
      { date: 'March - April', event: 'Scholarship Offers Sent' }
    ],
    maintenanceRules: [
      'Must maintain satisfactory academic progress (30 ECTS per semester).'
    ],
    disbursementMethod: 'Tuition waiver; stipends paid monthly if applicable.'
  },
  {
    id: 'fi-1', name: 'Finland Scholarship', amount: 'First Year Tuition + €5,000', amountValue: 15000,
    description: 'Awarded by Finnish universities to top non-EU/EEA students applying for Master’s programs, covering the first year\'s tuition and providing a relocation grant.',
    deadline: '2025-01-17', requiredDocs: ['University Application', 'Transcripts', 'Motivation Letter'],
    previousWinners: 150, acceptanceRate: 20, eligibility: 'maybe', matchPercent: 60,
    country: 'Finland',
    eligibleUniversities: ['University of Helsinki', 'Aalto University', 'Tampere University', 'University of Turku'],
    eligibleCourses: ['All English-taught Masters', 'Information Technology', 'Business', 'Engineering'],
    financialBreakdown: [
      { label: 'Tuition Fee', amount: '100% Exemption (First Year)', type: 'waiver' },
      { label: 'Relocation Grant', amount: '€5,000 (One-off)', type: 'upfront' }
    ],
    consultantSecret: 'The Finland Scholarship specifically covers only your FIRST year. However, almost all Finnish universities offer a 50-100% tuition waiver for the second year IF you complete a certain number of credits (usually 55 ECTS) during your first year. So treat it as a full ride, provided you study hard.',
    applicationSteps: [
      { step: 1, title: 'Studyinfo Portal', description: 'Apply during the joint application period (usually early January) on Studyinfo.fi.' },
      { step: 2, title: 'Tick the Box', description: 'Check the "I am applying for a scholarship" box on the application form.' }
    ],
    documentChecklist: [
      { name: 'Application Documents', consultantTip: 'Ensure all specific university requirements (like SAT/GRE for some programs) are met.', isMandatory: true }
    ],
    timeline: [
      { date: 'January 3 - 17', event: 'Joint Application Period' },
      { date: 'Late March', event: 'Results Published' }
    ],
    maintenanceRules: [
      'Must complete 55 ECTS in the first year to secure second-year funding from the university.'
    ],
    disbursementMethod: 'Tuition waiver + €5,000 transferred to a Finnish bank account upon arrival.'
  },
  {
    id: 'mx-1', name: 'Mexican Government Scholarship for International Students', amount: 'Full Tuition + $13,000 MXN/mo', amountValue: 8000,
    description: 'Offered by AMEXCID, this scholarship covers full tuition, health insurance, and a monthly stipend for Bachelors, Masters, PhDs, or Postdoctoral research in Mexico.',
    deadline: '2025-06-28', requiredDocs: ['Acceptance Letter', 'CV', 'Medical Certificate', 'Motivation Letter'],
    previousWinners: 500, acceptanceRate: 25, eligibility: 'maybe', matchPercent: 55,
    country: 'Mexico',
    eligibleUniversities: ['UNAM', 'Tec de Monterrey (ITESM)', 'IPN', 'Colegio de México'],
    eligibleCourses: ['All disciplines EXCEPT Business Administration, Plastic Surgery, Accounting, Marketing, Dentistry'],
    financialBreakdown: [
      { label: 'Monthly Stipend', amount: '$13,202 MXN (Master) / $16,502 MXN (PhD)', type: 'monthly' },
      { label: 'Tuition & Registration', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Medical Insurance', amount: 'IMSS Coverage', type: 'waiver' },
      { label: 'Flight', amount: 'International flight upon graduation', type: 'upfront' }
    ],
    consultantSecret: 'You MUST secure an acceptance letter from a participating Mexican institution before applying. Programs are taught in Spanish, so you need proof of Advanced Spanish proficiency (DELE B2 or equivalent). This is a phenomenal opportunity to access top-tier Latin American universities like UNAM or Tec de Monterrey almost for free.',
    applicationSteps: [
      { step: 1, title: 'University Acceptance', description: 'Apply and get accepted into an eligible program at a participating Mexican university.' },
      { step: 2, title: 'SIGCA Portal', description: 'Register and upload all documents in Spanish on the SIGCA portal.' }
    ],
    documentChecklist: [
      { name: 'Acceptance Letter', consultantTip: 'Must explicitly state the start and end dates of the program.', isMandatory: true },
      { name: 'Motivation Letter', consultantTip: 'Must outline your reasons for studying in Mexico and how you will apply the knowledge in your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'May - June', event: 'SIGCA Portal Open' },
      { date: 'August', event: 'Results Announced' },
      { date: 'September - December', event: 'Scholarships Begin' }
    ],
    maintenanceRules: [
      'Maintain an average of 8/10 on the Mexican grading scale.',
      'Must pass all courses in the ordinary period.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'hu-1', name: 'Stipendium Hungaricum Scholarship', amount: 'Full Tuition + HUF 43,700/mo', amountValue: 10000,
    description: 'The Hungarian Government\'s most prestigious scholarship program, offering thousands of fully funded spots for international students across all degree levels.',
    deadline: '2025-01-15', requiredDocs: ['Motivation Letter', 'Medical Certificate', 'School Certificates'],
    previousWinners: 4500, acceptanceRate: 18, eligibility: 'maybe', matchPercent: 60,
    country: 'Hungary',
    eligibleUniversities: ['Eötvös Loránd University', 'University of Debrecen', 'University of Szeged', 'Budapest University of Technology'],
    eligibleCourses: ['All Bachelors', 'All Masters', 'All PhDs', 'Medicine', 'Engineering'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'HUF 43,700/mo (BA/MA) / HUF 140,000/mo (PhD)', type: 'monthly' },
      { label: 'Accommodation', amount: 'Free Dormitory or HUF 40,000/mo', type: 'waiver' },
      { label: 'Medical Insurance', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'This scholarship relies heavily on bilateral agreements. Your home country\'s "Sending Partner" (usually the Ministry of Education) must officially nominate you. You cannot win, no matter how good your grades are, if your home country does not nominate you. Always check your local ministry\'s internal deadlines, which are often earlier than the Hungarian deadline.',
    applicationSteps: [
      { step: 1, title: 'Apply on DreamApply', description: 'Submit your application and choose up to 2 study programs on the official Hungarian portal.' },
      { step: 2, title: 'Apply to Sending Partner', description: 'Simultaneously submit any required documents to your home country\'s Ministry of Education for nomination.' },
      { step: 3, title: 'University Entrance Exams', description: 'If nominated, the Hungarian universities will contact you for online entrance exams or interviews.' }
    ],
    documentChecklist: [
      { name: 'Medical Certificate', consultantTip: 'Must use their specific form, proving you do not have certain infectious diseases.', isMandatory: true },
      { name: 'Motivation Letter', consultantTip: '1 page minimum. Explain why Hungary and why this specific program.', isMandatory: true }
    ],
    timeline: [
      { date: 'November', event: 'Applications Open' },
      { date: 'January 15', event: 'Application Deadline' },
      { date: 'March - May', event: 'Entrance Exams' },
      { date: 'July', event: 'Final Results' }
    ],
    maintenanceRules: [
      'Must earn at least 36 credits in an academic year.',
      'Must attend Hungarian as a foreign language course in the first year (for BA/MA).'
    ],
    disbursementMethod: 'Monthly direct deposit to a Hungarian bank account.'
  },
  {
    id: 'at-1', name: 'Ernst Mach Grant - ASEA-UNINET', amount: '€1,250/mo', amountValue: 11250,
    description: 'Austrian government grant targeting postgraduates and postdocs from specific Asian countries (Indonesia, Malaysia, Philippines, Thailand, Vietnam) to study/research in Austria.',
    deadline: '2025-03-01', requiredDocs: ['Research Proposal', '2 LORs', 'Consent of Austrian Supervisor'],
    previousWinners: 100, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 40,
    country: 'Austria',
    eligibleUniversities: ['University of Vienna', 'TU Wien', 'Medical University of Vienna', 'University of Graz'],
    eligibleCourses: ['PhD Programs', 'Postdoctoral Research', 'Music Practice (9 months max)'],
    financialBreakdown: [
      { label: 'Monthly Grant', amount: '€1,250/mo', type: 'monthly' },
      { label: 'Travel Subsidy', amount: 'Max €1,000', type: 'upfront' },
      { label: 'Tuition Fee Exemption', amount: 'Covered', type: 'waiver' }
    ],
    consultantSecret: 'You CANNOT apply for this grant without a "Written consent of the supervisor at the Austrian host university". This is the hardest part. You must spend months cold-emailing Austrian professors with a stellar research proposal before the application even opens.',
    applicationSteps: [
      { step: 1, title: 'Find an Austrian Supervisor', description: 'Identify an academic at an Austrian university willing to host your research.' },
      { step: 2, title: 'Apply on Scholarships.at', description: 'Submit the application completely online.' }
    ],
    documentChecklist: [
      { name: 'Written Consent of Supervisor', consultantTip: 'An official letter from the Austrian professor confirming they will host and supervise you.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'Must be highly detailed (3-5 pages) outlining exactly what you will research in Austria.', isMandatory: true }
    ],
    timeline: [
      { date: 'October', event: 'Applications Open' },
      { date: 'March 1', event: 'Application Deadline' },
      { date: 'June', event: 'Selection Committee Meeting' }
    ],
    maintenanceRules: [
      'Must remain in Austria during the grant period and focus solely on research.'
    ],
    disbursementMethod: 'Monthly direct deposit via OeAD.'
  },
  {
    id: 'za-1', name: 'Mastercard Foundation Scholars Program (UCT)', amount: 'Full Ride (Tuition + Living + Travel)', amountValue: 30000,
    description: 'Fully funded scholarship at the University of Cape Town for academically talented students from Sub-Saharan Africa who face economic barriers.',
    deadline: '2024-09-30 (Reopens mid-2025)', requiredDocs: ['UCT Application', 'Scholars Program Form', 'Financial Needs Proof'],
    previousWinners: 60, acceptanceRate: 5, eligibility: 'maybe', matchPercent: 20,
    country: 'South Africa',
    eligibleUniversities: ['University of Cape Town (UCT)'],
    eligibleCourses: ['Honours', 'Master\'s Programs'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Living Allowance', amount: 'Covered (Stipend + Housing)', type: 'monthly' },
      { label: 'Travel & Visa', amount: 'Covered', type: 'upfront' }
    ],
    consultantSecret: 'This scholarship is strictly for Sub-Saharan African citizens. The selection committee looks for extreme resilience. Your essays must highlight a clear history of overcoming severe financial or social hardship, coupled with a track record of community service ("give-back" ethos).',
    applicationSteps: [
      { step: 1, title: 'Apply to UCT', description: 'You must first apply for an Honours or Master\'s degree at UCT.' },
      { step: 2, title: 'Submit Mastercard App', description: 'Submit the separate Mastercard Foundation Scholars Program application form with financial documents.' }
    ],
    documentChecklist: [
      { name: 'Proof of Financial Need', consultantTip: 'Bank statements, sworn affidavits, or tax certificates proving you cannot afford the studies.', isMandatory: true },
      { name: 'Community Service Record', consultantTip: 'Evidence of volunteering or community leadership.', isMandatory: true }
    ],
    timeline: [
      { date: 'July', event: 'Applications Open' },
      { date: 'September 30', event: 'Deadline' },
      { date: 'November', event: 'Interviews' },
      { date: 'December', event: 'Offers Made' }
    ],
    maintenanceRules: [
      'Must participate in the program\'s leadership and mentoring activities.',
      'Maintain strong academic progress.'
    ],
    disbursementMethod: 'Stipend and direct fee coverage.'
  },
  {
    id: 'nz-2', name: 'University of Auckland International Student Excellence Scholarship', amount: 'Up to NZ$10,000', amountValue: 10000,
    description: 'A prestigious scholarship for new international students undertaking undergraduate or postgraduate study at the University of Auckland.',
    deadline: '2025-04-18', requiredDocs: ['Academic Transcripts', 'University Offer Letter', 'Motivation Letter'],
    previousWinners: 50, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 55,
    country: 'New Zealand',
    eligibleUniversities: ['University of Auckland'],
    eligibleCourses: ['All Bachelors', 'All Masters', 'Postgraduate Diplomas'],
    financialBreakdown: [
      { label: 'Tuition Fee Discount', amount: 'Up to NZ$10,000', type: 'waiver' }
    ],
    consultantSecret: 'This is a merit-based scholarship primarily focused on your previous academic performance. You must have an unconditional offer (or a conditional offer based only on English language results) before you can apply. Apply for your degree programme well in advance to ensure you have the offer letter in time for the scholarship deadline.',
    applicationSteps: [
      { step: 1, title: 'Apply for Admission', description: 'Apply for an eligible programme at the University of Auckland.' },
      { step: 2, title: 'Receive Offer', description: 'Obtain an unconditional or conditional offer of study.' },
      { step: 3, title: 'Apply for Scholarship', description: 'Complete the online scholarship application form.' }
    ],
    documentChecklist: [
      { name: 'University Offer Letter', consultantTip: 'Crucial prerequisite. Apply for admission months before the scholarship deadline.', isMandatory: true }
    ],
    timeline: [
      { date: 'March', event: 'Scholarship Applications Open' },
      { date: 'April 18', event: 'Application Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Must enrol full-time in the approved programme.'
    ],
    disbursementMethod: 'Applied directly as a credit to your tuition fees.'
  },
  {
    id: 'ae-2', name: 'Khalifa University Graduate Scholarship', amount: 'Full Ride + AED 8,000/mo', amountValue: 40000,
    description: 'Generous fully-funded scholarships for international students pursuing Master\'s or PhD degrees in STEM/Medicine at Khalifa University in Abu Dhabi.',
    deadline: '2025-04-30', requiredDocs: ['Statement of Purpose', '2 Recommendation Letters', 'GRE (for Engineering/Science)', 'Research Statement (PhD)'],
    previousWinners: 150, acceptanceRate: 20, eligibility: 'maybe', matchPercent: 40,
    country: 'United Arab Emirates',
    eligibleUniversities: ['Khalifa University'],
    eligibleCourses: ['Engineering', 'Science', 'Medicine', 'Computer Science'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'AED 8,000/mo (MSc) / AED 10,000/mo (PhD)', type: 'monthly' },
      { label: 'Accommodation', amount: 'Free University Housing', type: 'waiver' },
      { label: 'Flights', amount: 'Annual Return Ticket', type: 'upfront' }
    ],
    consultantSecret: 'Khalifa University highly values high GRE scores, even if they state it is optional for some programs. A strong quantitative GRE score drastically improves your chances of securing the full-ride tier. For PhDs, reaching out to potential supervisors beforehand is strongly advised.',
    applicationSteps: [
      { step: 1, title: 'Online Application', description: 'Submit the admission application online.' },
      { step: 2, title: 'Scholarship Selection', description: 'All admitted international graduate students are automatically evaluated for the scholarship.' }
    ],
    documentChecklist: [
      { name: 'GRE Score', consultantTip: 'Aim for a very high Quantitative score to stand out.', isMandatory: false },
      { name: 'Research Statement', consultantTip: 'Essential for PhD applicants to show alignment with Khalifa\'s research centers.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Applications Open for Fall' },
      { date: 'April 30', event: 'Application Deadline' },
      { date: 'June - July', event: 'Admission and Scholarship Offers' }
    ],
    maintenanceRules: [
      'Maintain a minimum CGPA of 3.3 for MSc and 3.5 for PhD.',
      'Commit to research activities.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'uk-3', name: 'Chevening Scholarships', amount: 'Full Ride (Tuition + Living + Travel)', amountValue: 50000,
    description: 'The UK government’s global scholarship programme, funded by the FCDO, offering future leaders fully-funded Master\'s degrees in the UK.',
    deadline: '2024-11-05 (Reopens Aug 2025)', requiredDocs: ['4 Essays', '2 References', 'Unconditional UK Uni Offer (Later)'],
    previousWinners: 1500, acceptanceRate: 2, eligibility: 'not-eligible', matchPercent: 10,
    country: 'UK',
    eligibleUniversities: ['Any UK University'],
    eligibleCourses: ['Any 1-year Master\'s degree'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Coverage (MBA capped at £22,000)', type: 'waiver' },
      { label: 'Living Stipend', amount: 'Monthly allowance based on location', type: 'monthly' },
      { label: 'Travel Costs', amount: 'Return flights + Visa fee + Arrival allowance', type: 'upfront' }
    ],
    consultantSecret: 'Chevening is purely about leadership and networking. The 4 essays (Leadership, Networking, Studying in the UK, Career Plan) are the absolute core of your application. You MUST have 2 years (2,800 hours) of work experience before applying. Also, you must select 3 eligible UK Master\'s courses—apply to them independently and secure an unconditional offer by mid-July.',
    applicationSteps: [
      { step: 1, title: 'Online Application', description: 'Submit the Chevening application with your 4 essays.' },
      { step: 2, title: 'Apply to UK Universities', description: 'Apply independently to 3 UK Master\'s courses.' },
      { step: 3, title: 'Interview', description: 'If shortlisted, attend an interview at the British Embassy/High Commission.' }
    ],
    documentChecklist: [
      { name: '4 Chevening Essays', consultantTip: 'Use the STAR (Situation, Task, Action, Result) method for your leadership and networking essays. Be specific about your future goals.', isMandatory: true },
      { name: 'Work Experience', consultantTip: 'Must prove at least 2 years of work/volunteer experience.', isMandatory: true }
    ],
    timeline: [
      { date: 'August - November', event: 'Application Window' },
      { date: 'February', event: 'Shortlist Announced' },
      { date: 'February - April', event: 'Interviews' },
      { date: 'June', event: 'Final Results' }
    ],
    maintenanceRules: [
      'Must return to your country of citizenship for a minimum of two years after your award has ended.'
    ],
    disbursementMethod: 'Monthly stipend via a prepaid card or bank transfer.'
  },
  {
    id: 'tw-2', name: 'MOE Taiwan Scholarship', amount: 'Tuition Waiver + NT$ 20,000/mo', amountValue: 12000,
    description: 'Offered by the Ministry of Education (MOE) of Taiwan to encourage outstanding international students to undertake degree studies in Taiwan.',
    deadline: '2025-03-31', requiredDocs: ['Academic Transcripts', '2 LORs', 'Study Plan', 'Language Proficiency'],
    previousWinners: 200, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 45,
    country: 'Taiwan',
    eligibleUniversities: ['National Taiwan University', 'National Tsing Hua University', 'National Cheng Kung University', 'Most Taiwanese Universities'],
    eligibleCourses: ['All Bachelors', 'All Masters', 'All PhDs'],
    financialBreakdown: [
      { label: 'Tuition & Academic Fees', amount: 'Up to NT$ 40,000/semester', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'NT$ 15,000 (BA) / NT$ 20,000 (MA/PhD)', type: 'monthly' }
    ],
    consultantSecret: 'If you want to study in English, apply for the English-taught programs. However, if you apply for a Mandarin-taught program, you MUST provide a TOCFL Level 3 certificate. Apply through the Taiwan Embassy/Representative Office in your home country. Networking with the local embassy staff can sometimes give you an edge.',
    applicationSteps: [
      { step: 1, title: 'Apply to Universities', description: 'Apply directly to your chosen Taiwanese universities for admission.' },
      { step: 2, title: 'Apply to Embassy', description: 'Submit the MOE Scholarship application to the Taiwanese Embassy or Representative Office in your home country.' }
    ],
    documentChecklist: [
      { name: 'University Acceptance', consultantTip: 'While you can apply without it initially, you MUST provide a copy of the admission letter by late June to secure the scholarship.', isMandatory: true }
    ],
    timeline: [
      { date: 'February', event: 'Applications Open' },
      { date: 'March 31', event: 'General Deadline (Varies by Embassy)' },
      { date: 'May - June', event: 'Interviews & Results' }
    ],
    maintenanceRules: [
      'Maintain a minimum academic average (usually 80% for postgraduates).'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'sa-2', name: 'KFUPM Fully Funded Scholarship', amount: 'Full Ride + Monthly Stipend', amountValue: 35000,
    description: 'King Fahd University of Petroleum and Minerals (KFUPM) offers fully-funded MS and PhD scholarships for exceptional international students, focusing on engineering, science, and business.',
    deadline: '2024-12-12', requiredDocs: ['Statement of Purpose', '3 LORs', 'IELTS/TOEFL', 'GRE (Required for PhD, Optional MS)'],
    previousWinners: 250, acceptanceRate: 20, eligibility: 'maybe', matchPercent: 50,
    country: 'Saudi Arabia',
    eligibleUniversities: ['King Fahd University of Petroleum and Minerals (KFUPM)'],
    eligibleCourses: ['Engineering', 'Computer Science', 'Physics', 'Chemistry', 'Business'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'Covered', type: 'monthly' },
      { label: 'Housing', amount: 'Free Furnished Housing on Campus', type: 'waiver' },
      { label: 'Medical & Flights', amount: 'Covered + Annual Flight', type: 'upfront' }
    ],
    consultantSecret: 'KFUPM is one of the top engineering universities in the Middle East. They prioritize applicants with strong quantitative skills. Including a high GRE score and having publications (even for Master\'s applicants) drastically increases your chances. It is an all-male university for undergraduates, but open to females for graduate studies in select disciplines.',
    applicationSteps: [
      { step: 1, title: 'Online Application', description: 'Complete the online application portal and upload all mandatory documents.' },
      { step: 2, title: 'Department Evaluation', description: 'Your application is evaluated by the specific department.' },
      { step: 3, title: 'Interview', description: 'Shortlisted candidates will be invited for an online interview.' }
    ],
    documentChecklist: [
      { name: 'GRE Score', consultantTip: 'Aim for a Quant score of 160+. It is a massive differentiator.', isMandatory: false }
    ],
    timeline: [
      { date: 'September - December', event: 'Application Window for Fall Admission' },
      { date: 'February - March', event: 'Interviews' },
      { date: 'April', event: 'Final Decisions' }
    ],
    maintenanceRules: [
      'Maintain a CGPA of 3.0 out of 4.0.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'hk-1', name: 'Hong Kong PhD Fellowship Scheme (HKPFS)', amount: 'Full Tuition + HK$331,200/yr', amountValue: 55000,
    description: 'Established by the Research Grants Council of Hong Kong to attract the best and brightest students from around the world to pursue their PhD studies in Hong Kong.',
    deadline: '2024-12-01', requiredDocs: ['Research Proposal', '2 Academic Referees', 'Transcripts', 'English Proficiency'],
    previousWinners: 300, acceptanceRate: 4, eligibility: 'not-eligible', matchPercent: 15,
    country: 'Hong Kong',
    eligibleUniversities: ['University of Hong Kong (HKU)', 'CUHK', 'HKUST', 'CityU', 'PolyU', 'HKBU', 'Lingnan', 'EdUHK'],
    eligibleCourses: ['All PhD Programs'],
    financialBreakdown: [
      { label: 'Annual Stipend', amount: 'HK$331,200 (approx. US$42,460)', type: 'monthly' },
      { label: 'Conference/Travel', amount: 'HK$13,800/yr', type: 'upfront' },
      { label: 'Tuition Waiver', amount: 'Usually offered by the host university', type: 'waiver' }
    ],
    consultantSecret: 'This is fiercely competitive. The HKPFS looks for academic excellence, research ability, and leadership. You must secure the strong backing of a potential supervisor at a Hong Kong university BEFORE you apply. The universities act as the gatekeepers and nominate their best candidates to the RGC.',
    applicationSteps: [
      { step: 1, title: 'Initial Application to RGC', description: 'Submit an initial application to the Research Grants Council to get a reference number.' },
      { step: 2, title: 'Apply to Universities', description: 'Submit full PhD applications to your chosen universities, quoting your HKPFS reference number.' },
      { step: 3, title: 'University Nomination', description: 'Universities nominate their top candidates to the RGC for the final selection.' }
    ],
    documentChecklist: [
      { name: 'Research Proposal', consultantTip: 'Must be highly original, well-structured, and clearly aligned with your proposed supervisor\'s expertise.', isMandatory: true },
      { name: 'Evidence of Leadership', consultantTip: 'Include any awards, extracurricular leadership roles, or community service.', isMandatory: true }
    ],
    timeline: [
      { date: 'September - December', event: 'Application Window' },
      { date: 'January - March', event: 'University Interviews and Nominations' },
      { date: 'April', event: 'Final Results Announced by RGC' }
    ],
    maintenanceRules: [
      'Maintain outstanding research progress and academic standing.'
    ],
    disbursementMethod: 'Monthly stipend and annual conference allowance.'
  },
  {
    id: 'qa-1', name: 'Qatar University Scholarship', amount: 'Full Tuition + QAR 500/mo', amountValue: 15000,
    description: 'Qatar University offers fully funded scholarships to outstanding international students to pursue Bachelor\'s or Master\'s degrees.',
    deadline: '2025-02-28', requiredDocs: ['Academic Transcripts', 'Language Test', 'Passport', 'Health Certificate'],
    previousWinners: 100, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 40,
    country: 'Qatar',
    eligibleUniversities: ['Qatar University'],
    eligibleCourses: ['All Bachelors', 'Select Masters', 'Arabic for Non-Native Speakers'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'QAR 500/mo', type: 'monthly' },
      { label: 'Accommodation', amount: 'Free University Housing + Transport', type: 'waiver' },
      { label: 'Flights', amount: 'Annual Return Ticket', type: 'upfront' }
    ],
    consultantSecret: 'This scholarship is extremely competitive, especially for the Bachelor\'s level. Your high school grades must be near perfect (95%+). For the Arabic program, no prior Arabic knowledge is required, but you must show a strong motivation to learn the language and culture.',
    applicationSteps: [
      { step: 1, title: 'Apply for Admission', description: 'Apply online for admission to Qatar University.' },
      { step: 2, title: 'Apply for Scholarship', description: 'During the admission application, select the "International Students Scholarship" option.' }
    ],
    documentChecklist: [
      { name: 'Attested Transcripts', consultantTip: 'Transcripts must be translated and officially attested by the Ministry of Foreign Affairs in your country and the Qatar Embassy.', isMandatory: true }
    ],
    timeline: [
      { date: 'January', event: 'Applications Open' },
      { date: 'February 28', event: 'Application Deadline' },
      { date: 'May - June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Maintain a minimum cumulative GPA of 3.0.',
      'Must successfully complete 12 credit hours per semester.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'bn-1', name: 'Brunei Darussalam Government Scholarship', amount: 'Full Ride + BND 500/mo', amountValue: 20000,
    description: 'Fully funded scholarships by the Government of Brunei for foreign students to study Diplomas, Undergraduate, and Postgraduate Degrees at specific Brunei universities.',
    deadline: '2025-02-15', requiredDocs: ['Application Form', '3 LORs', 'Security Clearance', 'Medical Cert'],
    previousWinners: 50, acceptanceRate: 10, eligibility: 'maybe', matchPercent: 35,
    country: 'Brunei',
    eligibleUniversities: ['Universiti Brunei Darussalam (UBD)', 'Universiti Islam Sultan Sharif Ali (UNISSA)', 'Universiti Teknologi Brunei (UTB)'],
    eligibleCourses: ['All Programs offered by the universities'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Full Exemption', type: 'waiver' },
      { label: 'Monthly Stipend', amount: 'BND 500/mo', type: 'monthly' },
      { label: 'Meals Allowance', amount: 'BND 150/mo', type: 'monthly' },
      { label: 'Accommodation', amount: 'Free Residential College', type: 'waiver' },
      { label: 'Flights', amount: 'Return economy class ticket', type: 'upfront' }
    ],
    consultantSecret: 'Brunei is a strict Islamic country. Your application must reflect respect for their cultural values. The application process requires you to get a security clearance from your local police and a nomination from your government (Ministry of Foreign Affairs or Education). Without these, your application will be instantly rejected.',
    applicationSteps: [
      { step: 1, title: 'Download Application Form', description: 'Get the form from the Ministry of Foreign Affairs Brunei website.' },
      { step: 2, title: 'Government Endorsement', description: 'Get the form endorsed by your home country\'s Ministry of Foreign Affairs or National Focal Point.' },
      { step: 3, title: 'Email Application', description: 'Submit the completed form and all documents via email.' }
    ],
    documentChecklist: [
      { name: 'Endorsement Form', consultantTip: 'Must be stamped and signed by an official from your government.', isMandatory: true },
      { name: 'Security Clearance', consultantTip: 'A recent police clearance certificate from your home country.', isMandatory: true }
    ],
    timeline: [
      { date: 'December', event: 'Applications Open' },
      { date: 'February 15', event: 'Application Deadline' },
      { date: 'June', event: 'Results Announced' }
    ],
    maintenanceRules: [
      'Must abide by the rules of the university and the laws of Brunei.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  },
  {
    id: 'my-1', name: 'Malaysian International Scholarship (MIS)', amount: 'Full Tuition + RM 1,500/mo', amountValue: 12000,
    description: 'An initiative by the Malaysian Government to attract the best brains from around the world to pursue advanced academic studies in Malaysia.',
    deadline: '2025-06-25', requiredDocs: ['Admission Letter', 'Academic Transcripts', 'Research Proposal (PhD)', '2 LORs'],
    previousWinners: 100, acceptanceRate: 15, eligibility: 'maybe', matchPercent: 50,
    country: 'Malaysia',
    eligibleUniversities: ['Universiti Malaya (UM)', 'Universiti Sains Malaysia (USM)', 'Universiti Putra Malaysia (UPM)', 'Most Malaysian Public/Private Unis'],
    eligibleCourses: ['Master\'s', 'PhD Programs', 'Postdoctoral Studies'],
    financialBreakdown: [
      { label: 'Tuition Fees', amount: 'Paid directly to university', type: 'waiver' },
      { label: 'Monthly Allowance', amount: 'RM 1,500/mo', type: 'monthly' }
    ],
    consultantSecret: 'You MUST already have an offer of admission from a Malaysian university to apply. Since the MIS deadline is usually in June, you need to apply to the universities between January and March to secure the admission letter in time.',
    applicationSteps: [
      { step: 1, title: 'Secure Admission', description: 'Apply and get accepted into a postgraduate program at a participating Malaysian university.' },
      { step: 2, title: 'Online MIS Application', description: 'Fill out the online application on the Ministry of Higher Education portal.' }
    ],
    documentChecklist: [
      { name: 'Admission Letter', consultantTip: 'Unconditional or conditional offers are accepted, but you must have it before applying.', isMandatory: true },
      { name: 'Research Proposal', consultantTip: 'For PhD applicants, this must align with Malaysia\'s national priority areas (e.g., green tech, biotech, Islamic finance).', isMandatory: true }
    ],
    timeline: [
      { date: 'May', event: 'Applications Open' },
      { date: 'Late June', event: 'Application Deadline' },
      { date: 'August - September', event: 'Interviews & Results' }
    ],
    maintenanceRules: [
      'Maintain a CGPA of at least 3.5/4.0.',
      'Must not undertake any paid employment during the scholarship period.'
    ],
    disbursementMethod: 'Monthly direct deposit.'
  }
];