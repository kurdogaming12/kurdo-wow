const express = require('express');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));
const cors = require('cors');
const { Pool } = require('pg');
const FormData = require('form-data');
const fileUpload = require('express-fileupload');
const config = require('./config');

const app = express();
const pool = new Pool({ connectionString: config.database.url });

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(fileUpload({ limits: { fileSize: 8 * 1024 * 1024 } }));
app.use(cors({ origin: '*', credentials: true }));

app.use(express.static('.'));

app.get('/api/support-info', (req, res) => {
    res.json({
        discordName: config.ui.supportName,
        discordLogo: config.ui.supportLogo,
        inviteUrl: config.bot.inviteUrl,
        serverUrl: config.bot.supportServer
    });
});

app.get('/api/stats', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM bot_stats WHERE id = 1');
        res.json(result.rows[0] || { id: 1, servers: 50000, users: 500000 });
    } catch (err) {
        res.json({ id: 1, servers: 50000, users: 500000 });
    }
});

app.post('/api/report', async (req, res) => {
    const { content, discordUser } = req.body;
    const webhookUrl = config.bot.webhookUrl;

    if (!webhookUrl) return res.status(500).json({ error: 'Webhook not configured' });

    try {
        const form = new FormData();
        const embed = {
            title: 'New Report',
            color: 3066993,
            fields: [
                { name: 'User', value: discordUser || 'Anonymous', inline: true },
                { name: 'Description', value: content }
            ],
            timestamp: new Date().toISOString()
        };
        
        form.append('payload_json', JSON.stringify({ embeds: [embed] }));
        
        if (req.files) {
            if (req.files.photo) form.append('files[0]', req.files.photo.data, req.files.photo.name);
            if (req.files.video) form.append('files[1]', req.files.video.data, req.files.video.name);
        }

        const response = await fetch(webhookUrl, {
            method: 'POST',
            body: form,
            headers: form.getHeaders()
        });

        if (response.ok) res.json({ success: true });
        else throw new Error('Discord error');
    } catch (error) {
        res.status(500).json({ error: 'Failed to send report' });
    }
});

const PORT = config.server.port;
app.listen(PORT, config.server.host, () => {
    console.log(`Server running on port ${PORT}`);
});