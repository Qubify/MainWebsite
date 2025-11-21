import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    // Choose port/secure based on env or default to GoDaddy Workspace (465 SSL)
    const host = process.env.EMAIL_HOST ?? 'smtpout.secureserver.net';
    const port = Number(process.env.EMAIL_PORT ?? 465);
    const secure = process.env.EMAIL_SECURE === 'true' ? true : (port === 465);

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure, // true for 465, false for other ports (587)
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // make sure your .env uses EMAIL_PASS
      },
      // optional: useful on some hosts to avoid TLS issues
      tls: {
        rejectUnauthorized: false,
      },
    });

    // Compose emails
    const adminMailOptions = {
      from: `"Qubify Contact" <${process.env.EMAIL_USER}>`,
      to: 'info@qubifyin.com', // admin inbox
      subject: `📩 New Message from ${name} - Qubify Customer`,
      text: `You have received a new message from a Qubify customer.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
      replyTo: email,
    };

    // User acknowledgment email
    const userMailOptions = {
      from: `"Qubify Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `📩 Thank You for Contacting Qubify`,
      text: `Hi ${name},\n\nThank you for reaching out to Qubify! We have received your message and will get back to you shortly.\n\nYour Message:\n${message}\n\nBest regards,\nQubify Team`,
      replyTo: process.env.EMAIL_USER,
    };

    // send both
    const [adminInfo, userInfo] = await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return new Response(JSON.stringify({ message: 'Emails sent successfully', adminInfo: adminInfo.messageId, userInfo: userInfo.messageId }), { status: 200 });
  } catch (error) {
    console.error('Error sending emails:', error);
    // do not return raw error to the client for security — give helpful but safe message
    return new Response(JSON.stringify({ message: 'Failed to send emails', error: String(error.message ?? error) }), { status: 500 });
  }
}
