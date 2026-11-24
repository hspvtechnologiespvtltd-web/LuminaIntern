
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

  let paymentFile;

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

    if (!data.fullName.trim() || !data.email.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name and email are required.",
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address.",
      });
    }

    if (data.paymentDone !== "Yes") {
      return res.status(400).json({
        success: false,
        message: "Payment confirmation is required.",
      });
    }

    paymentFile = Array.isArray(files.paymentScreenshot)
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
    const receiver = process.env.RECEIVER_EMAIL;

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
      .map(([key, label]) => `
        <tr>
          <td style="padding:10px;border:1px solid #ddd;font-weight:bold;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:10px;border:1px solid #ddd;">
            ${escapeHtml(data[key] || "Not provided")}
          </td>
        </tr>
      `)
      .join("");

    const safeName = paymentFile.originalFilename
      .replace(/[^a-zA-Z0-9._-]/g, "_");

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

          <p>
            <b>LuminaIntern Pvt. Ltd.</b>
          </p>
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

    return res.status(200).json({
      success: true,
      message: "Registration submitted successfully.",
    });

  } catch (error) {
    console.error("Internship API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Registration could not be sent. Please try again later.",
    });
  }
}
