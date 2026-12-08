
import { createContactService } from "../../services/contactService/createContact.service.js";
import sendEmail from "../../utils/sendEmail.js";
import contactTemplate from "../../templates/contact.template.js";
import path from "path";

export const createContact = async (req, res, next) => {
  try {
    // Support both frontend field names
    const whatsApp =
      req.body.whatsApp || req.body.wpno || "";

    // Save contact using the MongoDB model field name
    const contact = await createContactService({
      ...req.body,
      email: req.body.email.trim().toLowerCase(),
      whatsApp: whatsApp.trim(),
    });

    // Generate acknowledgement email
    const emailHtml = contactTemplate({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
      whatsApp: contact.whatsApp,
      course: contact.course,
      message: contact.message,
    });

    // Single EphorX logo attachment
    const attachments = [
      {
        filename: "Logo.png",
        path: path.join(process.cwd(), "src", "assets", "Logo.png"),
        cid: "ephorx-logo",
        contentDisposition: "inline",
        contentType: "image/png",
      }
    ];

    // Send email to the user
    try {
      const emailResponse = await sendEmail({
        to: contact.email,
        subject: "Thank You for Contacting EphorX",
        html: emailHtml,
        attachments,
      });

      console.log(
        "Contact acknowledgement email sent:",
        emailResponse.messageId
      );
    } catch (emailError) {
      console.error(
        "Contact acknowledgement email failed:",
        emailError
      );
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been submitted successfully!",
      data: contact,
    });

  } catch (error) {
    next(error);
  }
};
