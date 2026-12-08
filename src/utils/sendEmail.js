
import nodemailer from "nodemailer";

const port = Number(process.env.SMTP_PORT);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export const verifyEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log("SMTP SERVER READY");
  } catch (error) {
    console.error("SMTP CONNECTION FAILED:", error);
  }
};

const sendEmail = async ({ to, subject, html,attachments = [] }) => {
  try {
    console.log("EMAIL FUNCTION CALLED");
    console.log("Sending email to:", to);

    const info = await transporter.sendMail({
      from: `"EphorX" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
      attachments
    });

    console.log("EMAIL MESSAGE ID:", info.messageId);
    console.log("EMAIL ACCEPTED:", info.accepted);
    console.log("EMAIL REJECTED:", info.rejected);

    return info;
  } catch (error) {
    console.error("NODEMAILER ERROR:", error);
    throw error;
  }
};

export default sendEmail;
