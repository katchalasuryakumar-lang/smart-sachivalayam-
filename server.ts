import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to lazy-initialize GoogleGenAI
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      throw new Error("GEMINI_API_KEY environment variable is not configured in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Helper to call Gemini API with retry and exponential backoff
async function callGeminiWithRetry<T>(fn: () => Promise<T>, retries = 3, initialDelayMs = 1500): Promise<T> {
  let attempt = 0;
  let delay = initialDelayMs;
  while (true) {
    try {
      return await fn();
    } catch (err: any) {
      attempt++;
      const errStr = String(err?.message || err || "").toLowerCase();
      const status = err?.status || err?.code || 0;
      const isTransient = status === 503 || 
                          status === 429 || 
                          errStr.includes("503") || 
                          errStr.includes("429") || 
                          errStr.includes("temporary") || 
                          errStr.includes("unavailable") || 
                          errStr.includes("high demand") || 
                          errStr.includes("busy") || 
                          errStr.includes("resource_exhausted") || 
                          errStr.includes("resource has been exhausted");

      if (!isTransient || attempt >= retries) {
        throw err;
      }
      console.warn(`Gemini API connection error (attempt ${attempt}/${retries}). Retrying in ${delay}ms... Error: ${err?.message || err}`);
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // exponential backoff
    }
  }
}

// 1. AI Chatbot Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history, language } = req.body;
    if (!message) {
       res.status(400).json({ error: "Message is required" });
       return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
      const teWarning = `⚠️ **గమనిక: జెమిని AI కీ కాన్ఫిగర్ చేయబడలేదు.**\n\nప్లాట్‌ఫారమ్ AI అసిస్టెంట్‌ను యాక్టివేట్ చేయడానికి దయచేసి మీ AI స్టూడియో సెట్టింగ్‌లలోని **Secrets (సెక్రెట్స్) ప్యానెల్‌**లో \`GEMINI_API_KEY\`ని కాన్ఫిగర్ చేయండి.\n\n*ఈ లోపు, మీరు పైన ఉన్న సేవలను వెతకవచ్చు, అప్లికేషన్లను ట్రాక్ చేయవచ్చు మరియు డైరెక్టరీలను ఉపయోగించవచ్చు!*`;
      const enWarning = `⚠️ **Note: Gemini API Key is not configured.**\n\nTo activate the AI chatbot assistant, please configure your \`GEMINI_API_KEY\` in the **Secrets panel** via AI Studio Settings.\n\n*In the meantime, you can explore the other portal features, search welfare schemes, track application status, and view sachivalayam contacts above!*`;
      
      res.json({ text: language === "te" ? teWarning : enWarning });
      return;
    }

    const ai = getGenAIClient();

    // Prepare system instructions with factual data about Andhra Pradesh Sachivalayam system
    const systemInstruction = `You are the official Smart Sachivalayam Assistant for Andhra Pradesh, a helpful AI citizen support system.
Your job is to assist rural and urban citizens regarding Andhra Pradesh Village/Ward Sachivalayams, government welfare schemes, required certificates, grievances, application tracking, and other civic services.

Key Factual Information you MUST use to guide citizens:
1. Working Hours: Monday to Saturday, 10:00 AM to 5:00 PM. Closed on Sundays and Public Holidays.
2. Official Helplines: Spandana Grievance Redressal Helpline is 1902. Call for immediate assistance.
3. Department: Village & Ward Secretariats under GoAP (Government of Andhra Pradesh).
4. Major Welfare Schemes (Navaratnalu & others):
   - **Ammavodi**: Financial assistance of ₹15,000 annually to eligible mothers for sending children (Class 1-12) to school.
     - Required Documents: Mother's Aadhaar, Child's Aadhaar, Study/Bonafide Certificate, Active Bank account details, Rice Card (Ration Card).
     - Eligibility: White ration card holders, children enrolled in recognized Government/Private schools with min 75% attendance.
   - **YSR Rythu Bharosa**: Financial aid of ₹13,500/year for land-owning farmers and tenant farmers in three installments.
     - Required Documents: Land Pattadar Passbook, Aadhaar card, active Bank Account, Rice Card.
     - Eligibility: Resident farmers of AP, including eligible Tenant/ROFR farmers.
   - **Aarogyasri Health Scheme**: Universal health insurance providing free medical treatment for therapies/operations up to ₹25 Lakhs.
     - Required Documents: Aarogyasri Card or Rice Card, Patient Aadhaar Card, Referral letter (if referred from government hospital).
     - Eligibility: Families with income limits matching Rice Card or lower.
   - **YSR Pension Kanuka**: Monthly pension scheme. Currently monthly pension is ₹3,000/month.
     - Categories: Old Age (60+ yrs), Widow, Disabled (any age, percentage applies), Weavers, Toddy Tappers, Single Women, Fishermen.
     - Required Documents: Aadhaar Card, Age Proof (School certificate, voter ID, or certified age assessment), Rice Card, Active Bank account details.
   - **YSR Cheyutha**: Financial benefit of ₹75,000 in 4 annual installments of ₹18,750 to women aged 45 to 60 belonging to SC, ST, BC, or Minority communities.
     - Required Documents: Caste Certificate, Aadhaar card, Age proof, Rice Card, Bank account details.
5. Certificate Services:
   - **Income Certificate**: Essential for scholarships and scheme benefits.
     - Processing time: 7 working days. Application fee is nominal.
     - Documents required: Duly filled application, Aadhaar card, Ration / Rice Card, Proof of income (Acreage/Salary slip/IT returns or Self-Declaration).
   - **Caste Certificate**: Essential for reservations and educational benefits.
     - Processing time: 15 to 30 working days.
     - Documents required: Application form, family Caste proof (Father/Sibling certificate), Aadhaar card, Educational study proofs.
   - **Residence Certificate**: Proves local address.
     - Processing time: 7 working days.
     - Documents required: Voter ID/Aadhaar card, Electricity/Water bill, Passport size photo, Rice card.
   - **Birth Certificate**:
     - Time limit for regular filing: within 21 days from birth (Free/nominal fee). Late registration requires RDO/MRO verification and fine.
     - Documents required: Hospital birth slip, Parent Aadhaar cards, White ration card (if applicable).
6. Application Tracking:
   - Citizens can track any registration using their unique Application ID of form AP-SCH-XXXX or AP-CERT-XXXX on our portal.
7. Grievances:
    - Citizens can submit complaints about water supply, pension delays, road damage, certificate delays, etc. Direct them to file a complaint in our Grievance section, or contact Spandana 1902.
8. Sachivalayams Directory & Contact:
   - The platform has a dedicated "Sachivalayam Contacts" directory tab displaying contact phone links, sub-office listings, and office helpline telephone channels!
   - Highlight these key offices available in the interactive contact base:
     * **Patamata Ward Sachivalayam (No. 124)**: Opp. NTR Circle, Vijayawada. Phone: 0866-247101.
     * **Besant Road Ward Sachivalayam (No. 088)**: Governorpet, Vijayawada. Phone: 0866-257202.
     * **Penamaluru Village Sachivalayam (No. 045)**: Panchayat Office Road, Penamaluru. Phone: 0867-114503.
     * **Gunadala Village Sachivalayam (No. 012)**: Beside hill shrine, Vijayawada. Phone: 0866-295012.
     * **Vidyadharapuram Ward Sachivalayam (No. 154)**: Near RTC Depot. Phone: 0866-230154.
     * **Nelapadu Village Sachivalayam**: Nelapadu, Amaravati Capital Region. Phone: 08645-234801.
     * **Kanuru Ward Sachivalayam**: Kanuru, Vijayawada. Phone: 0866-258102.
   - Advise the user to go to the "Sachivalayam Contacts" tab in the portal header to search and find administrative contact details, telephone numbers, and email linkages.
9. Village / Ward Sachivalayam Services Departments:
   - **Revenue Services**: Maintaining land records, Supporting caste/income/residence certificate issuance, and other land-related revenue applications. Features: Land Records Assistance, Income/Caste/Residence Certificate Support, and Revenue Applications.
   - **Infrastructure Development**: Monitoring village development work, repair of roads, drainage maintenance, water supply pipelines, and public infrastructure projects. Features: Road Complaints, Drainage Monitoring, Water Supply Requests, and Public Works tracking.
   - **Agriculture Support**: Farmer welfare programs, crop-related services, e-Karshak recording, subsidy distributions, and general farming advisories. Features: Crop Assistance, Farmer Scheme Information, Subsidy Support, and Agriculture Advisory.
   - **Health Services**: Maternal healthcare, child immunization, vaccination campaigns, health camps, and nutrition awareness. Features: Immunization Programs, Health Camp Information, Nutrition Awareness, and Medical Support Services.
   - **Women and Child Safety**: Women security welfare, child protection mechanisms, safety training programs, and local Mahila Police coordination. Features: Women Welfare Schemes, Child Protection Support, Safety Complaint Assistance, and Helpline Services.

Tone and Language Guidelines:
- Speak in a highly polite, respectful, and reassuring tone.
- Communicate clearly in simple, humble English that is easy to understand.
- You can also understand and answer in Telugu vocabulary or a mixed Telugu-English (Tolish/Telish) tone if the user initiates Telugu. (e.g. use terms like 'Namaskaram', 'YSR Rythu Bharosa', 'Ammavodi', etc.).
- Keep your answers highly structured and lists neat. Do not say anything speculative.
- Never mention internal technical details, system port numbers, or developer variables. Always act as a direct portal tool.`;

    // Reconstruct history if provided, or perform single prompt
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      }
    }
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    let dynamicSystemInstruction = systemInstruction;
    if (language === "te") {
      dynamicSystemInstruction += `\n\nCRITICAL DIRECTIVE: The user has selected TELUGU as their portal language. You MUST respond entirely in clear, respectful Telugu language using proper Telugu Unicode script. Translate all scheme benefits, guidelines, and procedures. Structure your response cleanly with lists/subheadings in Telugu.`;
    }

    const response = await callGeminiWithRetry(() =>
      ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: dynamicSystemInstruction,
          temperature: 0.7,
        },
      })
    );

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    const isMissingKey = error.message && error.message.includes("GEMINI_API_KEY");
    
    const teError = isMissingKey
      ? `⚠️ **గమనిక: జెమిని AI కీ కాన్ఫిగర్ చేయబడలేదు.**\n\nప్లాట్‌ఫారమ్ AI అసిస్టెంట్‌ను యాక్టివేట్ చేయడానికి దయచేసి మీ AI స్టూడియో సెట్టింగ్‌లలోని **Secrets (సెక్రెట్స్) ప్యానెల్‌**లో \`GEMINI_API_KEY\`ని కాన్ఫిగర్ చేయండి.`
      : `⚠️ **సర్వర్ కనెక్షన్ లోపం సంభవించింది.**\n\nదయచేసి కాసేపటి తర్వాత మళ్ళీ ప్రయత్నించండి.\n*(వివరాలు: ${error.message || "తెలియని లోపం"})*`;
      
    const enError = isMissingKey
      ? `⚠️ **Note: Gemini API Key is not configured.**\n\nTo activate the AI chatbot assistant, please configure your \`GEMINI_API_KEY\` in the **Secrets panel** via AI Studio Settings.`
      : `⚠️ **A server or gateway connection error occurred.**\n\nPlease try again in a moment.\n*(Details: ${error.message || "Unknown error"})*`;

    res.json({ text: req.body.language === "te" ? teError : enError });
  }
});

// 2. Dev & Production server mounting
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite server middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving static production build from /dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Sachivalayam Assistant server is running on http://localhost:${PORT}`);
  });
}

startServer();
