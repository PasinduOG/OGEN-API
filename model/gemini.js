import axios from "axios";
import {configDotenv} from "dotenv";

configDotenv();

export default async function reqToGemini(message) {
    const response = await axios.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
            contents: [
                {
                    parts: [
                        {
                            text: message
                        }
                    ]
                }
            ]
        },
        {
            headers: {
                "Content-Type": "application/json"
            }
        }
    );
    return response.data;
}
