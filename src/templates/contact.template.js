
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const contactTemplate = ({
  name,
  email,
  phone,
  whatsApp,
  course,
  message,
}) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #334155; line-height: 1.6;">

      <h2 style="color: #0b2a5b;">Thank You for Contacting EphorX!</h2>

      <p>Hi ${escapeHtml(name)},</p>

      <p>
        Thank you for reaching out to EphorX!
        We have successfully received your enquiry.
        Our team will get back to you as soon as possible.
      </p>

      <h3 style="color: #0b2a5b;">Your Enquiry Details</h3>

      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
      <p><strong>WhatsApp:</strong> ${escapeHtml(whatsApp || "Not provided")}</p>
      <p><strong>Course:</strong> ${escapeHtml(course || "Not specified")}</p>

      <h3 style="color: #0b2a5b;">Your Message</h3>

      <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; white-space: pre-wrap;">
        ${escapeHtml(message)}
      </div>

      <p>Thank you for considering EphorX!</p>

      <p>
        Best regards,<br/>
        <strong>Team EphorX</strong>
      </p>

    </div>
  `;
};

export default contactTemplate;
