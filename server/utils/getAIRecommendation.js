import dotenv from "dotenv";
dotenv.config();

export async function getAIRecommendation(userPrompt, products){
    const API_KEY = process.env.GEMINI_API_KEY;
    const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${API_KEY}`;

    try {
        const geminiPrompt = `
          Here is a list of available products:
          ${JSON.stringify(products, null, 2)}

          Based on the following user request, filter and suggest the best matching products:"${userPrompt}"

          Only return the matching products in JSON format.
        `;

        const response = await fetch(URL, {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body:JSON.stringify({
                contents: [{parts: [{text: geminiPrompt}] }]
            }),
        });

        const data = await response.json();

        const aiResponseText = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";

        const cleanedText = aiResponseText.replace(/```json|```/g,``).trim()

        // if(!cleanedText){
        //     return res.status(500).json({
        //         success: false,
        //         message: "AI response is empty or invalid."
        //     })

        //AI CODE
        if (!cleanedText) {
        throw new Error("AI response is empty or invalid.");
        }
        

        let parsedProducts;
        try {
            parsedProducts = JSON.parse(cleanedText);
        // } catch (error) {
        //     return res.status(500).json({
        //         success: false,
        //         message: "Failed to parse AI response"
        //     });
        // }

        //AI CODE

        } catch (error) {
    throw new Error("Failed to parse AI response");
}
        return {success: true, products: parsedProducts}

    // } catch (error) {
    //     res.status(500).json({
    //         success: false,
    //         message: "Internal server error."
    //     })
    // }

    // AI CODE

    } catch (error) {
    console.error("AI Recommendation Error:", error);

    throw error;
}
}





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


