// WoW Bot Website Configuration - Clean & Structured
module.exports = {
    // Bot Links & Settings
    bot: {
        inviteUrl: 'https://discord.com/oauth2/authorize?client_id=1435231049033584722&permissions=8&integration_type=0&scope=bot+applications.commands',
        supportServer: 'https://discord.gg/4n68NyE4mJ',
        webhookUrl: 'https://discord.com/api/webhooks/1455623686014111776/dx3wZRKNKc5V7ss7pk2eCaRpmZlgPYf_nFQ_0_9V8fiwBOFoYq62W6MO-1lKeEFjKasn'
    },

    // Server Configuration
    server: {
        port: 5000,
        host: '0.0.0.0'
    },

    // Database Connection
    database: {
        url: process.env.DATABASE_URL
    },

    // UI Configuration
    ui: {
        supportName: 'KURDO 09',
        supportLogo: 'attached_assets/E14F0BE8-3D29-4C18-85F2-A75AF12F95E0_1766922280005.jpeg'
    }
};