const express = require('express');
const cors = require('cors');
const { processRequest } = require('./agent');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.send({ status: 'online', message: 'AI WebDev Agent API is running' });
});

app.post('/api/generate', (req, res) => {
    try {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        console.log(`Received Request: "${prompt}"`);

        // Delegate to the Agent Logic Module
        const result = processRequest(prompt);

        // Simulate a slight delay to make it feel like "thinking"
        setTimeout(() => {
            res.json({
                success: true,
                data: result
            });
        }, 1500);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`\n🚀 Agent Server running on http://localhost:${PORT}`);
    console.log(`   - Status Endpoint: http://localhost:${PORT}/`);
    console.log(`   - Generation Endpoint: POST http://localhost:${PORT}/api/generate\n`);
});
