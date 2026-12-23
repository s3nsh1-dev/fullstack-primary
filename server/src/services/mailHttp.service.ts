import env from "../utils/dotenvHelper";
import ApiError from "../utils/ApiError";

// this version bypasses the installation of resend and uses the HTTP API directly

class HttpMailService {
  // Minimal "verify" that checks configuration; HTTP providers often don't expose a cheap verify endpoint.
  verifyMailConnection = async () => {
    if (!env.EMAIL_PROVIDER_API_KEY || !env.EMAIL_FROM_ADDRESS) {
      throw new ApiError(
        400,
        "Email provider configuration incomplete. Please set EMAIL_PROVIDER_API_KEY and EMAIL_FROM_ADDRESS."
      );
    }
  };

  async sendContactFormEmail(data: ContactFormData): Promise<void> {
    try {
      if (!env.EMAIL_PROVIDER_API_KEY || !env.EMAIL_FROM_ADDRESS) {
        throw new ApiError(
          400,
          "Email provider not configured. Missing EMAIL_PROVIDER_API_KEY or EMAIL_FROM_ADDRESS."
        );
      }

      // resend package is the lite HTTP API wrapper, here we are sending the API directly
      const response = await fetch(env.EMAIL_PROVIDER_API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.EMAIL_PROVIDER_API_KEY}`,
        },
        body: JSON.stringify(formPayload(data)),
      });

      if (!response.ok) {
        throw new ApiError(
          500,
          `Email provider error: ${response.status} ${response.statusText}`
        );
      }

      await response.json().catch(() => ({}));
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new ApiError(500, "Failed to send email. Please try again later.");
    }
  }

  async close(): Promise<void> {
    // No-op for HTTP-based provider, kept for API compatibility if needed later
  }
}

// singleton instance
const mailService = new HttpMailService();
export { mailService };

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const formPayload = ({ name, email, message }: ContactFormData) => {
  const subject = `Contact Form Submission from ${name}`;
  const text = `
New contact form submission:

Name: ${name}
Email: ${email}

Message:
${message}

---
You can reply directly to this email to respond to ${name}.
    `.trim();

  return {
    from: env.EMAIL_FROM_ADDRESS,
    to: [env.RECIPIENT_MAIL_ID],
    subject,
    text,
    reply_to: email,
  };
};
