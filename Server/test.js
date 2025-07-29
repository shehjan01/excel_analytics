// require('dotenv').config();
// const { GoogleGenerativeAI } = require('@google/generative-ai');

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// (async () => {
//     try {
//         const prompt = "Summarize this: 10 people purchased 2 items each.";
        
//         // Try "gemini-pro" or "gemini-1.0-pro"
//         const model = genAI.getGenerativeModel({ model: "gemini-pro" });

//         const result = await model.generateContentStream({
//             contents: [{ role: "user", parts: [{ text: prompt }] }]
//         });

//         let responseText = "";
//         for await (const chunk of result.stream) {
//             responseText += chunk.text();
//         }

//         console.log("✅ Gemini API Working:", responseText);
//     } catch (err) {
//         console.error("❌ Gemini API Error:", err.message);
//     }
// })();
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize with retry logic
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY, {
  apiVersion: 'v1',
});

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  try {
    // Use quota-friendly model
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash-latest"
    });

    const prompt = "Summarize this: 10 people purchased 2 items each.";
    
    // Retry logic for rate limits
    let retries = 3;
    while (retries > 0) {
      try {
        const result = await model.generateContent(prompt);
        console.log("✅ Response:", result.response.text());
        break;
      } catch (err) {
        if (err.message.includes('429')) {
          console.log(`⚠️ Rate limited. Retries left: ${retries}`);
          await delay(35000); // Wait 35 seconds
          retries--;
        } else {
          throw err;
        }
      }
    }
    
  } catch (err) {
    console.error("❌ Final Error:", err.message);
    if (err.message.includes('quota')) {
      console.log("\n💡 Solution: Visit https://ai.google.dev/gemini-api/docs/rate-limits");
      console.log("1. Upgrade your billing plan");
      console.log("2. Use gemini-1.5-flash-latest model");
      console.log("3. Add delays between requests");
    }
  }
})();