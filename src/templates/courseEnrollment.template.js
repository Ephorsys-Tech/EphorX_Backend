const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const courseEnrollmentTemplate = ({ fullName, courseName, syllabusUrl }) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 25px; color: #333; border: 1px solid #eee; border-radius: 10px;">
      <h2 style="color: #1746e8;">Welcome to EphorX!</h2>

      <p>Hello ${escapeHtml(fullName)},</p>

      <p>Thank you for choosing EphorX. We have successfully received your course enrollment request.</p>

      <div style="background: #f3f6ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Enrollment Details</strong></p>
        <p>Course: <strong>${escapeHtml(courseName)}</strong></p>
        <p>Status: Enrollment Request Received</p>
      </div>

      ${
        syllabusUrl
          ? `<p>You can download your course syllabus using the link below:</p>
             <p><a href="${escapeHtml(syllabusUrl)}" style="background: #1746e8; color: white; padding: 12px 20px; text-decoration: none; border-radius: 6px;">Download Course Syllabus</a></p>`
          : ""
      }

      <p>Our team will contact you shortly regarding the next steps.</p>

      <p>Best Regards,<br/><strong>Team EphorX</strong></p>
    </div>
  `;
};

export default courseEnrollmentTemplate;