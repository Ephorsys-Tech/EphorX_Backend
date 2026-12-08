
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const ambassadorTemplate = ({
  name,
  collegeName,
  qualification,
  email,
  phone,
}) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #334155; line-height: 1.6;">

      <h2 style="color: #0b2a5b;">
        Thank You for Applying to EphorX!
      </h2>

      <p>Hi ${escapeHtml(name)},</p>

      <p>
        Thank you for your interest in becoming a College Ambassador
        at EphorX!
        We have successfully received your application.
        Our team will review your details and contact you regarding
        the next steps.
      </p>

      <h3 style="color: #0b2a5b;">Your Application Details</h3>

      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>College:</strong> ${escapeHtml(collegeName)}</p>
      <p><strong>Qualification:</strong> ${escapeHtml(qualification)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>

      <p>
        We appreciate your interest in representing EphorX
        at your college.
      </p>

      <p>
        Best regards,<br />
        <strong>Team EphorX</strong>
      </p>

    </div>
  `;
};

export default ambassadorTemplate;
