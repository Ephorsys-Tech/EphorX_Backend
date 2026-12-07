import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

const sendEmail = async ({ to, subject, html, attachments = [] }) => {
  try {
    console.log("EMAIL FUNCTION CALLED");
    console.log("Sending email to:", to);

    const info = await transporter.sendMail({
      from: `"EphorX" <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    });

    console.log("NODEMAILER RESPONSE:", info);

    return info;

  } catch (error) {
    console.error("NODEMAILER ERROR:", error);
    throw error;
  }
};

export default sendEmail;
