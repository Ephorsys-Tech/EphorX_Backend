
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
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 24px; color: #334155; line-height: 1.6;">
      <h2 style="color: #0b2a5b;">Webinar Registration Confirmed!</h2>

      <p>Hi ${escapeHtml(enrollment.fullName)},</p>

      <p>
        Thank you for registering for our webinar!
        Your registration has been received successfully.
        We're excited to have you join us.
      </p>

      <h3 style="color: #0b2a5b;">Your Registration Details</h3>

      <p><strong>Name:</strong> ${escapeHtml(enrollment.fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(enrollment.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(enrollment.phoneNumber)}</p>
      <p><strong>WhatsApp:</strong> ${escapeHtml(enrollment.whatsappNumber)}</p>
      <p><strong>Profession:</strong> ${escapeHtml(enrollment.profession)}</p>

      <h3 style="color: #0b2a5b;">Webinar Details</h3>

      <p><strong>Webinar:</strong> ${escapeHtml(webinar?.title || "Webinar")}</p>
      <p><strong>Date:</strong> ${escapeHtml(formatDate(webinar?.date))}</p>
      <p><strong>Start Time:</strong> ${escapeHtml(webinar?.startTime || "To be announced")}</p>
      <p><strong>Duration:</strong> ${escapeHtml(webinar?.duration ? `${webinar.duration} minutes` : "To be announced")}</p>
      <p><strong>Instructor:</strong> ${escapeHtml(webinar?.instructor?.name || "To be announced")}</p>

      <p>We look forward to seeing you there!</p>

      <p>
        Best regards,<br />
        <strong>Team EphorX</strong>
      </p>
    </div>
  `;
};

export default webinarEnrollmentTemplate;
