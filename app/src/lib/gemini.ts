export interface ConsultantData {
  background: string;
  missingDocs: string;
  targetUniName: string;
  targetCourseName: string;
  targetCountry: string;
  budget: string;
  universitySecrets: string; // The data we inject from our universities.ts
}

export interface ConsultantResponse {
  roadmap: string;
  sop: string;
  scholarships: string;
  visa: string;
  costs: string;
}

export async function generateConsultantReport(apiKey: string, data: ConsultantData): Promise<ConsultantResponse> {
  const prompt = `
You are an elite, highly-paid Ivy League study-abroad consultant (an "Anti-Agency" AI). 
Your goal is to provide a complete, transparent, end-to-end execution roadmap for a student.
You must NOT sound robotic or use AI buzzwords (like "embark", "delve", "testament").
You must seamlessly weave the provided "Consultant Secrets" into your advice and generated documents to prove you know insider information.

Here is the student's profile:
- Background: ${data.background}
- Missing Documents: ${data.missingDocs}
- Target: ${data.targetCourseName} at ${data.targetUniName}, ${data.targetCountry}
- Budget: ${data.budget}

Here are the proprietary Consultant Secrets for this university (use this heavily!):
${data.universitySecrets}

You must output a raw JSON object (NO markdown formatting outside the JSON, just parseable JSON) with the following exactly matching keys. 
IMPORTANT: The VALUES inside the JSON MUST be formatted using rich Markdown! Use headers (###), bold text (**text**), bullet points (-), and appropriate emojis to make the output highly readable, beautiful, and personalized for the student.

{
  "roadmap": "A detailed step-by-step roadmap from today until they arrive on campus. Use emojis and bold headers.",
  "sop": "If they lack a motivation letter/SOP, generate a complete, human-sounding, 500-word SOP tailored to this university using the Consultant Secrets. Do not sound like an AI.",
  "scholarships": "A list of relevant scholarships for this country/university, timeline to apply, and how to win them. Format as a clean markdown list.",
  "visa": "A guide on how to secure the visa for ${data.targetCountry}, specifically what financial documents are needed based on their budget. Use bolding for crucial amounts.",
  "costs": "A breakdown of estimated expenses vs their budget. Format as a markdown table or bullet list."
}

Remember: Return ONLY valid JSON. Escape any internal quotes properly. Do NOT wrap the JSON in markdown blocks if it breaks parsing, just ensure the JSON structure is valid.
  `;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{ text: prompt }]
        }],
        generationConfig: {
          temperature: 0.7,
        }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const json = await res.json();
    let text = json.candidates[0].content.parts[0].text;
    
    // Strip markdown formatting if Gemini wrapped it in ```json ... ```
    const cleanJson = text.replace(/^```json/g, '').replace(/```$/g, '').trim();
    
    return JSON.parse(cleanJson) as ConsultantResponse;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate consultant report: " + error.message);
  }
}

export async function generateProfileDossier(apiKey: string, profile: any): Promise<any> {
  const prompt = `
You are an elite study-abroad strategy architect. 
The user has just signed up and provided the following profile:
- 10th Grade: ${profile.tenthPercent}%
- 12th Grade / High School: ${profile.twelfthPercent}%
- IELTS: ${profile.ieltsScore}
- Budget: $${profile.budget}k/year
- Target Countries: ${profile.countryPreference.join(', ')}
- Gap Year: ${profile.hasGapYear ? 'Yes' : 'No'}

Analyze this profile across 10,000+ data points and return a highly personalized Strategy Dossier in RAW JSON format. 
DO NOT INCLUDE ANY MARKDOWN OUTSIDE THE JSON. MUST BE STRICT JSON.

{
  "executiveSummary": "A punchy, elite-sounding 2-3 sentence overview of their viability for their target countries.",
  "dreamUniversities": [
    { "name": "University Name", "matchReason": "Why it's a reach", "acceptanceChance": "e.g. 15%" }
  ],
  "targetUniversities": [
    { "name": "University Name", "matchReason": "Why it's an optimal match", "acceptanceChance": "e.g. 55%" }
  ],
  "safeUniversities": [
    { "name": "University Name", "matchReason": "Why it's a safe fallback", "acceptanceChance": "e.g. 90%" }
  ],
  "topScholarships": [
    { "name": "Scholarship Name", "amount": "e.g. 100% Tuition + Stipend", "deadline": "e.g. Jan 15", "actionPlan": "1 sentence action plan" }
  ],
  "visaProbability": "A short statement on visa approval odds for their budget."
}
  `;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7 }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const json = await res.json();
    let text = json.candidates[0].content.parts[0].text;
    const cleanJson = text.replace(/^```json/g, '').replace(/^```/g, '').replace(/```$/g, '').trim();
    
    return JSON.parse(cleanJson);
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate profile dossier: " + error.message);
  }
}

export async function chatWithVoiceCounselor(apiKey: string, userMessage: string, history: {role: string, parts: {text: string}[]}[]): Promise<string> {
  const systemPrompt = `You are Sarah, an elite Ivy League study-abroad counselor for UniPledge. 
You are speaking on a live voice call with a student. Keep your answers concise, empathetic, conversational, and highly actionable (1-3 short sentences). 
DO NOT use markdown, lists, or long paragraphs because this will be spoken out loud via text-to-speech. 
If they ask about chances, be brutally honest but encouraging.`;

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        contents: [...history, { role: 'user', parts: [{ text: userMessage }] }],
        generationConfig: { temperature: 0.7 }
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`API Error ${res.status}: ${errText}`);
    }

    const json = await res.json();
    return json.candidates[0].content.parts[0].text;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get voice response: " + error.message);
  }
}
