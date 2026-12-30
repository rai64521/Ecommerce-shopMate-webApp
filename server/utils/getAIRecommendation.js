// import dotenv from "dotenv";
// dotenv.config();

// export async function getAIRecommendation(userPrompt, products){
//     const API_KEY = process.env.GEMINI_API_KEY;
//     const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${API_KEY}`;

//     try {
//         const geminiPrompt = `
//           Here is a list of available products:
//           ${JSON.stringify(products, null, 2)}

//           Based on the following user request, filter and suggest the best matching products:"${userPrompt}"

//           Only return the matching products in JSON format.
//         `;

//         const response = await fetch(URL, {
//             method: "POST",
//             headers: {"Content-Type": "application/json"},
//             body:JSON.stringify({
//                 contents: [{parts: [{text: geminiPrompt}] }]
//             }),
//         });

//         const data = await response.json();

//         const aiResponseText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

//         const cleanedText = aiResponseText.replace(/```json|```/g,``).trim()

//         // if(!cleanedText){
//         //     return res.status(500).json({
//         //         success: false,
//         //         message: "AI response is empty or invalid."
//         //     })

//         //AI CODE
//         if (!cleanedText) {
//         throw new Error("AI response is empty or invalid.");
//         }
        

//         let parsedProducts;
//         try {
//             parsedProducts = JSON.parse(cleanedText);
//         // } catch (error) {
//         //     return res.status(500).json({
//         //         success: false,
//         //         message: "Failed to parse AI response"
//         //     });
//         // }

//         //AI CODE

//         } catch (error) {
//     throw new Error("Failed to parse AI response");
// }
//         return {success: true, products: parsedProducts}

//     // } catch (error) {
//     //     res.status(500).json({
//     //         success: false,
//     //         message: "Internal server error."
//     //     })
//     // }

//     // AI CODE

//     } catch (error) {
//     console.error("AI Recommendation Error:", error);

//     throw error;
// }
// }





// export async function getAIRecommendation(req, res, userPrompt, products) {
//   const API_KEY = process.env.GEMINI_API_KEY;
//   const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${API_KEY}`;

//   try {
//     const geminiPrompt = `
//         Here is a list of avaiable products:
//         ${JSON.stringify(products, null, 2)}

//         Based on the following user request, filter and suggest the best matching products:
//         "${userPrompt}"

//         Only return the matching products in JSON format.
//     `;

//     const response = await fetch(URL, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         contents: [{ parts: [{ text: geminiPrompt }] }],
//       }),
//     });

//     const data = await response.json();
//     const aiResponseText =
//       data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
//     const cleanedText = aiResponseText.replace(/```json|```/g, ``).trim();

//     if (!cleanedText) {
//       return res
//         .status(500)
//         .json({ success: false, message: "AI response is empty or invalid." });
//     }

//     let parsedProducts;
//     try {
//       parsedProducts = JSON.parse(cleanedText);
//     } catch (error) {
//       return res
//         .status(500)
//         .json({ success: false, message: "Failed to parse AI response" });
//     }
//     return { success: true, products: parsedProducts };
//   } catch (error) {
//     res.status(500).json({ success: false, message: "Internal server error." });
//   }
// }











// AI debug code 

export async function getAIRecommendation(userPrompt, products) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error("GEMINI_API_KEY is not configured");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`;
  const prompt = `Choose only matching products from this catalog. Return valid JSON only, as an array of product IDs. Do not invent IDs.\nCatalog: ${JSON.stringify(products.map(({ id, name, description, category, price, ratings }) => ({ id, name, description, category, price, ratings })))}\nUser request: ${userPrompt}`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: "application/json",
      },
    }),
  });
  const data = await response.json();
  if (!response.ok)
    throw new Error(data.error?.message || "Gemini request failed");
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error("AI returned an empty response");
  const ids = JSON.parse(text);
  if (!Array.isArray(ids))
    throw new Error("AI response must be an array of product IDs");
  const allowed = new Set(products.map((product) => product.id));
  return {
    success: true,
    products: products.filter(
      (product) => ids.includes(product.id) && allowed.has(product.id),
    ),
  };
}
