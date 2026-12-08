const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);

const getSafeUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? escapeHtml(url.href) : "";
  } catch {
    return "";
  }
};

const courseEnrollmentTemplate = ({
  fullName,
  email,
  phoneNumber,
  whatsappNumber,
  profession,
  courseName,
  syllabusUrl,
}) => {
  const safeSyllabusUrl = getSafeUrl(syllabusUrl);

  return `
    <div style="
      font-family: Arial, Helvetica, sans-serif;
      max-width: 600px;
      margin: 20px auto;
      padding: 25px;
      color: #333333;
      background: #ffffff;
      border: 1px solid #e5eaf2;
      border-radius: 12px;
    ">

      <!-- EphorX Logo -->
      <div style="
        text-align: center;
        padding-bottom: 22px;
        margin-bottom: 28px;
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
        margin: 0 0 22px;
      ">
        Welcome to EphorX!
      </h2>

      <p style="
        font-size: 15px;
        line-height: 1.8;
        margin: 0 0 18px;
      ">
        Hello ${escapeHtml(fullName)},
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.8;
        margin: 0 0 28px;
      ">
        Thank you for choosing EphorX!
        We have successfully received your course
        enrollment request. We are excited to have
        you onboard.
      </p>

      <!-- Enrollment Details -->
      <div style="
        background: #f3f6ff;
        padding: 22px;
        border-radius: 9px;
        margin: 25px 0;
        border-left: 4px solid #0b2a5b;
      ">

        <h3 style="
          color: #0b2a5b;
          font-size: 17px;
          margin: 0 0 22px;
        ">
          Enrollment Details
        </h3>

        <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
          Full Name
        </p>
        <p style="margin: 0 0 18px; font-size: 15px; font-weight: bold;">
          ${escapeHtml(fullName)}
        </p>

        <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
          Email Address
        </p>
        <p style="margin: 0 0 18px; font-size: 15px;">
          ${escapeHtml(email)}
        </p>

        <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
          Phone Number
        </p>
        <p style="margin: 0 0 18px; font-size: 15px;">
          ${escapeHtml(phoneNumber)}
        </p>

        <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
          WhatsApp Number
        </p>
        <p style="margin: 0 0 18px; font-size: 15px;">
          ${escapeHtml(whatsappNumber)}
        </p>

        <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
          Profession
        </p>
        <p style="margin: 0 0 18px; font-size: 15px;">
          ${escapeHtml(profession)}
        </p>

        <div style="
          border-top: 1px solid #dce6fa;
          padding-top: 18px;
        ">
          <p style="margin: 0 0 6px; color: #64748b; font-size: 13px;">
            Selected Course
          </p>
          <p style="
            margin: 0;
            color: #0b2a5b;
            font-size: 16px;
            font-weight: bold;
          ">
            ${escapeHtml(courseName)}
          </p>
        </div>

        <div style="margin-top: 20px;">
          <span style="
            display: inline-block;
            background: #dce9ff;
            color: #0b2a5b;
            padding: 8px 13px;
            border-radius: 20px;
            font-size: 12px;
            font-weight: bold;
          ">
            Enrollment Request Received
          </span>
        </div>

      </div>

      <!-- Syllabus Download -->
      ${
        safeSyllabusUrl
          ? `
            <div style="
              margin: 30px 0;
              text-align: center;
            ">
              <p style="
                font-size: 14px;
                line-height: 1.8;
                margin: 0 0 18px;
                color: #52627a;
              ">
                You can download your course syllabus
                using the button below.
              </p>

              <a
                href="${safeSyllabusUrl}"
                style="
                  display: inline-block;
                  background: #0b2a5b;
                  color: #ffffff;
                  padding: 13px 24px;
                  text-decoration: none;
                  border-radius: 6px;
                  font-size: 14px;
                  font-weight: bold;
                "
              >
                Download Course Syllabus
              </a>
            </div>
          `
          : ""
      }

      <!-- Closing Message -->
      <p style="
        font-size: 15px;
        line-height: 1.8;
        margin: 28px 0;
        color: #52627a;
      ">
        Our team will contact you shortly regarding
        the next steps. Thank you for trusting EphorX
        with your learning journey!
      </p>

      <p style="
        font-size: 15px;
        line-height: 1.8;
        margin: 0;
        color: #333333;
      ">
        Best Regards,<br/>
        <strong style="color: #0b2a5b;">
          Team EphorX
        </strong>
      </p>

      <!-- Footer -->
      <div style="
        text-align: center;
        border-top: 1px solid #edf0f5;
        margin-top: 30px;
        padding-top: 20px;
      ">
        <p style="
          color: #0b2a5b;
          font-size: 13px;
          font-weight: bold;
          margin: 0 0 8px;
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

export default courseEnrollmentTemplate;
