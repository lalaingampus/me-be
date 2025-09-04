const { google } = require("googleapis");

class MailGmail {
  constructor(refreshToken) {
    this.oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );
    this.oauth2Client.setCredentials({ refresh_token: refreshToken });
    this.gmail = google.gmail({ version: "v1", auth: this.oauth2Client });
  }

  async sendMail(to, subject, message) {
    const raw = Buffer.from(
      `To: ${to}\nSubject: ${subject}\n\n${message}`
    ).toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

    await this.gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });
  }
}

module.exports = MailGmail;
