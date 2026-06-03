const fs = require('fs');

// Email config lives on a bind-mounted volume so admin edits persist across
// container restarts and image rebuilds. After saving, run `docker compose
// restart backend` for the new credentials to take effect.
const configFile = process.env.EMAIL_CONFIG_PATH || '/app/config/emailConfig.json';

exports.getPrevEmailSetting = (req, res) => {
    try {
        const emailConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        return res.status(200).json({ status: true, prevSettings: emailConfig });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
};

exports.emailConfigMiddleware = (req, res) => {
    const newConfig = {
        HOST: req.body.HOST,
        PORT: req.body.PORT,
        EMAIL: req.body.EMAIL,
        PASSWORD: req.body.PASSWORD
    }
    fs.writeFileSync(configFile, JSON.stringify(newConfig))
    return res.status(200).json({ status: true, prevSettings: newConfig, message: "Restart backend to apply" });
};
