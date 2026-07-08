const GROQ_API_KEY = "";

async function generateQuestions(topics, difficulty, count) {
    const topicsList = topics.join("\n- ");
    // 1. Build the prompt dynamically inside the function with tight DSA context
    const prompt = `Generate exactly ${count} interview-quality Data Structures & Algorithms (DSA) multiple-choice questions .
    Selected Topics:
- ${topicsList}
Difficulty:
${difficulty} level. 
Focus on concepts, problem-solving, and include time/space complexity analysis where relevant.
    Every question must have exactly 4 options. Only one option should be correct. Return exactly ${count} questions. Avoid duplicate questions. Include a short explanation. 
    Format the output strictly as a raw JSON array of objects following this exact schema:
    [
      {
        "question": "The question text goes here",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "answer": "The exact string of the correct option",
        "explanation": "Short explanation detailing why the answer is correct"
      }
    ]
    Do not include markdown. Do not include code fences like \`\`\`json. Do not include any conversational text outside the JSON array.`;

    // 2. Put the network call and parsing inside a try block to prevent crashes
    try {
        // Task 1: Corrected API URL endpoint
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${GROQ_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                // Task 2: Corrected model name
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "user",
                        content: prompt
                    }
                ],
                temperature: 0.2 // Keeps the JSON structure consistent
            })
        });

        // Review 6: Check if the HTTP request actually succeeded (e.g., status 200)
        if (!response.ok) {
            throw new Error(`Groq API Error: ${response.status} ${response.statusText}`);
        }

        // 3. Process the response from the server
        const data = await response.json();
        const rawText = data.choices[0]?.message?.content?.trim() || "";
        
        const start = rawText.indexOf("[");
        const end = rawText.lastIndexOf("]");
        // 4. Extract the text response and convert it into a JS array
        if ( start === -1 || end === -1 || start >= end) {
            throw new Error("Invalid JSON format");
        }
        const jsonText = rawText.substring(start, end + 1);
        console.log(jsonText);
        const questionsArray = JSON.parse(jsonText);
        if (!Array.isArray(questionsArray)) {
            throw new Error("Invalid response format");
        }

        return questionsArray;

    } catch (error) {
        // Task 4: Catch errors cleanly without crashing AlgoMaster
        console.error("Failed to generate questions:", error);
        
        // Return null or an empty array so your UI can show a friendly error message
        return []; 
    }
}
