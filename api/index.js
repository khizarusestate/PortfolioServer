import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Allow requests only from your frontend domain
  const allowedOrigin = "https://khizarhayat.vercel.app";
  res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  // Handle preflight OPTIONS request
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const myMail = "khizarusestate@gmail.com";
  console.log(req.body);

  try {
    const { email, help } = req.body;

    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: myMail,
        pass: "qjcl rmam cgmp yuvq"
      }
    });

    // Email to yourself
    await transport.sendMail({
      from: myMail,
      to: myMail,
      subject: `A request from ${email}`,
      text: `request: ${help};`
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
    console.error(err);
    res.status(500).end();
  }
}
