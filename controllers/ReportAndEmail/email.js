const nodemailer = require("nodemailer");
const fs = require('fs');

// Read from the bind-mounted email config so credentials updated via the UI
// (and a backend restart) are picked up.
const configFile = process.env.EMAIL_CONFIG_PATH || '/app/config/emailConfig.json';

async function mail(recievers, subject, text, attachments, html, cc, bcc) {
    const { HOST, PORT, EMAIL, PASSWORD } = JSON.parse(fs.readFileSync(configFile, 'utf8'));

    let transporter = nodemailer.createTransport({
        pool: true,
        host: HOST,
        port: PORT,
        secure: false,
        auth: {
            user: EMAIL,
            pass: PASSWORD,
        }
    });

    if (!recievers) {
        throw new Error('Recievers Mail Id is not specified');
    }
    if (!subject) {
        throw new Error('Subject should not be blank');
    }

    let message = {
        from: EMAIL,
        to: recievers,
        subject: subject,
        text: text,
        html: html,
        cc: cc,
        bcc: bcc,
    };
    if (attachments) {
        message.attachments = [{ path: attachments }];
    }

    try {
        let info = await transporter.sendMail(message);
        console.log(`Email sent successfully.`);
    } catch (error) {
        throw new Error(`Error sending email.`);
    }


    return;
};

module.exports = mail;
