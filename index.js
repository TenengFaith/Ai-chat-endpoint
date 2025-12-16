import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { supabase } from './supabaseClient.js';
import { generateAIResponse } from './ai.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send({ status: "active", message: "AI Chat Server is running" });
});

// Chat Endpoint
app.post("/chat", async (req, res) => {
    const { userId, message } = req.body

    if (!message) {
        return res.status(400).json({ message: "message is required" })
    }

    try {
        // 1. Generate AI Response
        const aiResponse = await generateAIResponse(message)

        // 2. Store in Supabase
        const { data: chatEntry, error } = await supabase
            .from('chats')
            .insert([{
                user_id: userId || null,
                user_message: message,
                ai_response: aiResponse
            }])
            .select()
            .single()

        if (error) {
            console.error("Supabase Error:", error)
            return res.status(500).json({ message: "Failed to save chat", error: error.message })
        }

        // 3. Return response
        res.json({
            response: aiResponse,
            history: chatEntry
        })

    } catch (err) {
        console.error("Chat Error:", err)
        res.status(500).json({ message: "Internal Server Error" })
    }
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
