import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Admin email
    const adminMailOptions = {
      from: process.env.EMAIL_USER,
      to: 'surya.abothula@gmail.com',
      subject: `📩 New Message from ${name} - Qubify Customer`,
      text: `You have received a new message from a Qubify customer.\n\nName: ${name}\nEmail: ${email}\nMessage:\n${message}`,
    };

    // User acknowledgment email
    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: `📩 Thank You for Contacting Qubify`,
      text: `Hi ${name},\n\nThank you for reaching out to Qubify! We have received your message and will get back to you shortly.\n\nYour Message:\n${message}\n\nBest regards,\nQubify Team`,
    };

    // Send both emails simultaneously
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return new Response(
      JSON.stringify({ message: 'Emails sent successfully' }),
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending emails:', error);
    return new Response(
      JSON.stringify({ message: 'Failed to send emails', error }),
      { status: 500 }
    );
  }
}
