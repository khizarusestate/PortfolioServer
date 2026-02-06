import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  const allowedOrigin = "https://khizarhayat.vercel.app";

  // ✅ CORS headers for all requests including OPTIONS
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // ✅ Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // Only POST allowed
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const myMail = "khizarusestate@gmail.com";  // Your Gmail
  const myPass = "qjclrmamcgmpyuvq";          // Your Gmail App Password

  console.log("Incoming request:", req.body);

  try {
    const { email, help } = req.body;

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: { user: myMail, pass: myPass }
    });

    // Email to yourself
    await transport.sendMail({
      from: myMail,
      to: myMail,
      subject: `A request from ${email}`,
      text: `Request: ${help}`
    });

    // Confirmation email to user
    await transport.sendMail({
      from: myMail,
      to: email,
      subject: "Your Request was sent!",
      text: "Your request was sent to Khizar Hayat. Please wait for our response."
    });

    res.status(201).end();

  } catch (err) {
    console.error("Error sending emails:", err);
    res.status(500).end();
  }
}
