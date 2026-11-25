
import nodemailer from "nodemailer";
import formidable from "formidable";

export const config = {
  api: {
    bodyParser: false,
  },
};

const getField = (fields, name) => {
  const value = fields[name];
  return Array.isArray(value) ? value[0] : value || "";
};

const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      message: "Method not allowed.",
    });
  }

  try {
    const form = formidable({
      maxFiles: 1,
      maxFileSize: 3 * 1024 * 1024,
      maxTotalFileSize: 3 * 1024 * 1024,
      allowEmptyFiles: false,
      minFileSize: 1,
    });

    const [fields, files] = await new Promise((resolve, reject) => {
      form.parse(req, (err, fields, files) => {
        if (err) reject(err);
        else resolve([fields, files]);
      });
    });

    const data = {
      fullName: getField(fields, "fullName"),
      email: getField(fields, "email"),
      phone: getField(fields, "phone"),
      quali: getField(fields, "quali"),
      college: getField(fields, "college"),
      year: getField(fields, "year"),
      semester: getField(fields, "semester"),
      internrole: getField(fields, "internrole"),
      duration: getField(fields, "duration"),
      message: getField(fields, "message"),
      utr: getField(fields, "utr"),
      paymentDone: getField(fields, "paymentDone"),
    };

    if (
      !data.fullName.trim() ||
      !data.email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) ||
      data.fullName.length > 100 ||
      data.email.length > 254
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter valid name and email.",
      });
    }

    if (data.paymentDone !== "Yes") {
      return res.status(400).json({
        success: false,
        message: "Payment confirmation is required.",
      });
    }

    const paymentFile = Array.isArray(files.paymentScreenshot)
      ? files.paymentScreenshot[0]
      : files.paymentScreenshot;

    if (!paymentFile) {
      return res.status(400).json({
        success: false,
        message: "Payment screenshot is required.",
      });
    }

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(paymentFile.mimetype)) {
      return res.status(400).json({
        success: false,
        message: "Only JPG, PNG and WEBP images are allowed.",
      });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const receiver =
      process.env.RECEIVER_EMAIL || "info@luminaintern.in";

    if (!smtpHost || !smtpUser || !smtpPass || !receiver) {
      throw new Error("Email server configuration is missing.");
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const labels = {
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      quali: "Qualification",
      college: "College Name",
      year: "Admission Year",
      semester: "Semester",
      internrole: "Internship Role",
      duration: "Internship Duration",
      message: "Why Internship?",
      utr: "UTR Number",
      paymentDone: "Payment Status",
    };

    const rows = Object.entries(labels)
      .map(
        ([key, label]) => `
          <tr>
            <td style="padding:10px;border:1px solid #ddd;font-weight:bold;">
              ${escapeHtml(label)}
            </td>
            <td style="padding:10px;border:1px solid #ddd;">
              ${escapeHtml(data[key] || "Not provided")}
            </td>
          </tr>
        `
      )
      .join("");

    const safeName = (paymentFile.originalFilename || "payment-screenshot")
      .replace(/[^a-zA-Z0-9._-]/g, "_");

    // 1. Send registration details to Admin
    await transporter.sendMail({
      from: `"LuminaIntern Registration" <${smtpUser}>`,
      to: receiver,
      replyTo: data.email,
      subject: `New Internship Registration - ${data.fullName}`,

      text: `
New LuminaIntern Internship Registration

${Object.entries(labels)
  .map(([key, label]) => `${label}: ${data[key] || "Not provided"}`)
  .join("\n")}

Payment Screenshot: Attached
      `,

      html: `
        <div style="font-family:Arial,sans-serif;max-width:700px;margin:auto;">
          <h2 style="color:#6b21a8;">
            New Internship Registration
          </h2>

          <p>A new candidate has submitted the LuminaIntern registration form.</p>

          <table style="width:100%;border-collapse:collapse;">
            ${rows}
          </table>

          <p style="margin-top:20px;color:#555;">
            Payment screenshot is attached to this email.
          </p>

          <p><b>LuminaIntern Pvt. Ltd.</b></p>
        </div>
      `,

      attachments: [
        {
          filename: safeName,
          path: paymentFile.filepath,
          contentType: paymentFile.mimetype,
        },
      ],
    });

    // 2. Send confirmation email to Student
    await transporter.sendMail({
      from: `"LuminaIntern Pvt. Ltd." <${smtpUser}>`,
      to: data.email,
      subject: "Registration Received Successfully - LuminaIntern",

      text: `
Dear ${data.fullName},

Thank you for registering with LuminaIntern Pvt. Ltd.

We have successfully received your internship registration.

Registration Details:

Name: ${data.fullName}
Internship Role: ${data.internrole}
Duration: ${data.duration}
College: ${data.college}

Our team will verify your registration and payment details.

We will contact you with further updates.

Thank you for choosing LuminaIntern!

Best Regards,
LuminaIntern Pvt. Ltd.
info@luminaintern.in
      `,

      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:25px;border:1px solid #eee;border-radius:12px;">

          <h2 style="color:#2563eb;">
            LuminaIntern Pvt. Ltd.
          </h2>

          <h3>Registration Received Successfully!</h3>

          <p>Dear ${escapeHtml(data.fullName)},</p>

          <p>
            Thank you for registering with LuminaIntern.
            We have successfully received your internship registration.
          </p>

          <div style="background:#f3f4f6;padding:18px;border-radius:8px;">
            <h3>Registration Details</h3>

            <p><b>Name:</b> ${escapeHtml(data.fullName)}</p>
            <p><b>Internship:</b> ${escapeHtml(data.internrole)}</p>
            <p><b>Duration:</b> ${escapeHtml(data.duration)}</p>
            <p><b>College:</b> ${escapeHtml(data.college)}</p>
          </div>

          <p>
            Our team will verify your registration and payment details.
            We will contact you with further updates.
          </p>

          <p>Thank you for choosing LuminaIntern!</p>

          <p>
            Best Regards,<br/>
            <b>LuminaIntern Pvt. Ltd.</b><br/>
            info@luminaintern.in
          </p>

        </div>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Registration submitted successfully. Confirmation email sent.",
    });

  } catch (error) {
    console.error("Internship API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration could not be sent. Please try again later.",
    });
  }
}
