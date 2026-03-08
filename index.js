const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json()); // حتى السيرفر يفهم البيانات

// ---------------------------------------------------------
// المتغيرات مالتك (خليناها هنا مباشرة للسهولة)
// ---------------------------------------------------------
const PORT = process.env.PORT || 3000;
const VERIFY_TOKEN = 'alawi_secret_token_2026'; // هذا الباسورد بينك وبين ميتا
const DISCORD_WEBHOOK_URL = 'https://discord.com/api/webhooks/1480185269654261823/Yh-wQ2HDe8nM2PXU2mDlIx4QCgHur_jGbt7eFHJC4tPZnjkCBRO_9YDOtsNROtnIwK8i'; // امسح هذا النص وخلي رابط سيرفرك

// 1. مسار التحقق (Meta Verification)
app.get('/webhook', (req, res) => {
    let mode = req.query['hub.mode'];
    let token = req.query['hub.verify_token'];
    let challenge = req.query['hub.challenge'];

    if (mode && token) {
        if (mode === 'subscribe' && token === VERIFY_TOKEN) {
            console.log('✅ تم التحقق من الـ Webhook بنجاح يا بطل!');
            res.status(200).send(challenge);
        } else {
            res.sendStatus(403);
        }
    }
});

// 2. مسار استقبال الرسائل والتعليقات من الإنستا
app.post('/webhook', async (req, res) => {
    let body = req.body;

    if (body.object === 'instagram') {
        console.log('📩 إجتك رسالة أو تعليق جديد!');
        
        try {
            // إرسال الإشعار للديسكورد
            await axios.post(DISCORD_WEBHOOK_URL, {
                content: `🔔 **تفاعل جديد من الإنستغرام يا علاوي!**\nاكو شخص علق أو دز رسالة للبيج.`
            });
        } catch (error) {
            console.error('❌ خطأ بإرسال الإشعار للديسكورد:', error);
        }

        res.status(200).send('EVENT_RECEIVED');
    } else {
        res.sendStatus(404);
    }
});

// تشغيل السيرفر
app.listen(PORT, () => {
    console.log(`🚀 سيرفر وكالة الأتمتة مالتك شغال ومستعد على البورت ${PORT}`);
});
