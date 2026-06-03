exports.getPrevMqttSetting = (req, res) => {
    try {
        const prevSettings = {
            PORT: process.env.MQTT_PORT,
            HOST: process.env.MQTT_HOST,
            USERNAME: process.env.MQTT_USERNAME,
            PROTOCOL: process.env.MQTT_PROTOCOL
        };
        return res.status(200).json({ status: true, prevSettings });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
};

// MQTT connection settings are supplied via environment variables and applied at
// container startup. Changing them requires editing .env and redeploying, so the
// settings UI is display-only and this endpoint no longer mutates configuration.
exports.mqttConfigMiddleware = (req, res) => {
    return res.status(405).json({
        status: false,
        message: "MQTT settings are managed via environment variables. Update .env and redeploy."
    });
};
