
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
    <div style="
      font-family: Arial, Helvetica, sans-serif;
      max-width: 600px;
      margin: 10px auto;
      padding: 18px;
      color: #333333;
      background: #ffffff;
      border: 1px solid #e5eaf2;
      border-radius: 12px;
    ">

      <!-- EphorX Logo -->
      <div style="
        text-align: center;
        padding-bottom: 14px;
        margin-bottom: 18px;
        border-bottom: 1px solid #edf0f5;
      ">
        <img
          src="cid:ephorx-logo"
          alt="EphorX - Skills, Internships, Placements"
          width="220"
          style="
            display: block;
            width: 220px;
            max-width: 100%;
            height: auto;
            margin: auto;
          "
        />
      </div>

      <!-- Welcome Heading -->
      <h2 style="
        color: #0b2a5b;
        font-size: 23px;
        margin: 0 0 14px;
      ">
        Thank You for Contacting EphorX!
      </h2>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0 0 10px;
      ">
        Hi ${escapeHtml(name)},
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0 0 18px;
      ">
        Thank you for reaching out to EphorX!
        We have successfully received your enquiry.
        Our team will get back to you as soon as possible.
      </p>

      <!-- Enquiry Details -->
      <div style="
        background: #f3f6ff;
        padding: 16px;
        border-radius: 9px;
        margin: 16px 0;
        border-left: 4px solid #0b2a5b;
      ">

        <h3 style="
          color: #0b2a5b;
          font-size: 17px;
          margin: 0 0 14px;
        ">
          Your Enquiry Details
        </h3>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Name
        </p>
        <p style="margin: 0 0 12px; font-size: 15px; font-weight: bold;">
          ${escapeHtml(name)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Email
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(email)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Phone
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(phone || "Not provided")}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          WhatsApp
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(whatsApp || "Not provided")}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Course
        </p>
        <p style="margin: 0; font-size: 15px;">
          ${escapeHtml(course || "Not specified")}
        </p>

      </div>

      <!-- Your Message -->
      <h3 style="
        color: #0b2a5b;
        font-size: 17px;
        margin: 18px 0 10px;
      ">
        Your Message
      </h3>

      <div style="
        background: #f3f6ff;
        padding: 16px;
        border-radius: 9px;
        border-left: 4px solid #0b2a5b;
        font-size: 15px;
        line-height: 1.6;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      ">
        ${escapeHtml(message)}
      </div>

      <!-- Closing Message -->
      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 18px 0;
        color: #52627a;
      ">
        Thank you for considering EphorX!
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0;
        color: #333333;
      ">
        Best regards,<br/>
        <strong style="color: #0b2a5b;">
          Team EphorX
        </strong>
      </p>

      <!-- Footer -->
      <div style="
        text-align: center;
        border-top: 1px solid #edf0f5;
        margin-top: 20px;
        padding-top: 14px;
      ">
        <p style="
          color: #0b2a5b;
          font-size: 13px;
          font-weight: bold;
          margin: 0 0 5px;
        ">
          Skills | Internships | Placements
        </p>

        <p style="
          color: #94a3b8;
          font-size: 11px;
          margin: 0;
        ">
          © ${new Date().getFullYear()} EphorX.
          All rights reserved.
        </p>
      </div>

    </div>
  `;
};

export default contactTemplate;
