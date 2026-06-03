exports.getPrevDbSetting = (req, res) => {
    try {
        const prevSettings = {
            HOST: process.env.DB_HOST,
            DB_PORT: process.env.DB_PORT,
            DATABASE: process.env.DB_NAME,
            USER: process.env.DB_USER
        };
        return res.status(200).json({ status: true, prevSettings });
    } catch (error) {
        return res.status(500).json({ status: false, message: error.message });
    }
};

// DB connection settings are supplied via environment variables and applied at
// container startup. Changing them requires editing .env and redeploying, so the
// settings UI is display-only and this endpoint no longer mutates configuration.
exports.dbConfigMiddleware = (req, res) => {
    return res.status(405).json({
        status: false,
        message: "Database settings are managed via environment variables. Update .env and redeploy."
    });
};
