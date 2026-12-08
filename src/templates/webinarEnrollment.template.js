const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const webinarEnrollmentTemplate = ({ enrollment, webinar }) => {
  const formatDate = (date) => {
    if (!date) return "To be announced";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: webinar?.timezone || "Asia/Kolkata",
    });
  };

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
        Webinar Registration Confirmed!
      </h2>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0 0 10px;
      ">
        Hi ${escapeHtml(enrollment.fullName)},
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0 0 18px;
      ">
        Thank you for registering for our webinar!
        Your registration has been received successfully.
        We're excited to have you join us.
      </p>

      <!-- Registration Details -->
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
          Your Registration Details
        </h3>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Name
        </p>
        <p style="margin: 0 0 12px; font-size: 15px; font-weight: bold;">
          ${escapeHtml(enrollment.fullName)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Email
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(enrollment.email)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Phone
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(enrollment.phoneNumber)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          WhatsApp
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(enrollment.whatsappNumber)}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Profession
        </p>
        <p style="margin: 0; font-size: 15px;">
          ${escapeHtml(enrollment.profession)}
        </p>

      </div>

      <!-- Webinar Details -->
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
          Webinar Details
        </h3>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Webinar
        </p>
        <p style="margin: 0 0 12px; font-size: 15px; font-weight: bold;">
          ${escapeHtml(webinar?.title || "Webinar")}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Date
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(formatDate(webinar?.date))}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Start Time
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(webinar?.startTime || "To be announced")}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Duration
        </p>
        <p style="margin: 0 0 12px; font-size: 15px;">
          ${escapeHtml(webinar?.duration ? `${webinar.duration} minutes` : "To be announced")}
        </p>

        <p style="margin: 0 0 4px; color: #64748b; font-size: 13px;">
          Instructor
        </p>
        <p style="margin: 0; font-size: 15px;">
          ${escapeHtml(webinar?.instructor?.name || "To be announced")}
        </p>

      </div>

      <!-- Closing Message -->
      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 18px 0;
        color: #52627a;
      ">
        We look forward to seeing you there!
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.6;
        margin: 0;
        color: #333333;
      ">
        Best regards,<br />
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

export default webinarEnrollmentTemplate;
