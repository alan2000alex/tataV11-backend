const fs = require('fs');

// MQTT config lives on a bind-mounted volume so admin edits persist across
// container restarts and image rebuilds. mqttHandler.js watches this file
// and reconnects automatically when it changes.
const configFile = process.env.MQTT_CONFIG_PATH || '/app/config/mqttConfig.json';

exports.getPrevMqttSetting = (req, res) => {
    try {
        const mqttConfig = JSON.parse(fs.readFileSync(configFile, 'utf8'));
        const prevSettings = {
            HOST: mqttConfig.HOST,
            PORT: mqttConfig.PORT,
            USERNAME: mqttConfig.USERNAME,
            PASSWORD: mqttConfig.PASSWORD,
            PROTOCOL: mqttConfig.PROTOCOL
        };
        return res.status(200).json({ status: true, prevSettings });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
};

exports.mqttConfigMiddleware = (req, res) => {
    const newConfig = {
        HOST: req.body.HOST,
        PORT: req.body.PORT,
        USERNAME: req.body.USERNAME,
        PASSWORD: req.body.PASSWORD,
        PROTOCOL: req.body.PROTOCOL
    };
    fs.writeFileSync(configFile, JSON.stringify(newConfig));
    return res.status(200).json({ status: true, prevSettings: newConfig, message: "Settings saved" });
};
