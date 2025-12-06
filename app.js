import express from 'express';
import reqToGemini from "./model/gemini.js";

const PORT = 3000;
const app = express();
app.use(express.json());

app.post('/prompt', async (req, res) => {
    try {
        const text = req.body.text;

        if (!text || text.trim() === '') {
            return res.status(400).json({ error: 'Text is required' });
        }

        const response = await reqToGemini(text);
        res.json({
            title: "OGEN API",
            version: "1.0.0",
            generated_message: response.candidates[0].content.parts[0].text
        });
    } catch (error) {
        console.error('Full error:', error.response?.data || error.message);
        res.status(500).json({
            error: 'Failed to get response',
            details: error.response?.data || error.message
        });
    }
});


app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});