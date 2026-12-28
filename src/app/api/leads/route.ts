import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/velmoraData";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, companyName, email, phone, service, message } = body ?? {};

    if (!fullName || !email || !phone || !service) {
      return NextResponse.json(
        { error: "Full name, email, phone, and service are required." },
        { status: 400 }
      );
    }

    const leadRecord = {
      id: `VLM-${Date.now()}`,
      source: "velmora-website",
      crmTarget: SITE_CONFIG.crmTarget,
      receivedAt: new Date().toISOString(),
      fullName: String(fullName).trim(),
      companyName: companyName ? String(companyName).trim() : "N/A",
      email: String(email).trim(),
      phone: String(phone).trim(),
      service: String(service).trim(),
      message: message ? String(message).trim() : "N/A",
    };

    // Build pre-filled WhatsApp message URL with all form details
    const waText = [
      `*New Velmora Consultation Enquiry (${leadRecord.id})*`,
      `Name: ${leadRecord.fullName}`,
      `Company: ${leadRecord.companyName}`,
      `Email: ${leadRecord.email}`,
      `Phone: ${leadRecord.phone}`,
      `Service: ${leadRecord.service}`,
      `Requirement: ${leadRecord.message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${SITE_CONFIG.phoneRaw}?text=${encodeURIComponent(waText)}`;

    // Send email if SMTP credentials are configured in .env.local
    let emailSent = false;
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.LEADS_TO_EMAIL || smtpUser || SITE_CONFIG.email;

    if (smtpHost && smtpUser && smtpPass) {
      const port = Number(process.env.SMTP_PORT || 465);
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Velmora Website" <${smtpUser}>`,
        to: toEmail,
        replyTo: leadRecord.email,
        subject: `New Velmora Lead [${leadRecord.id}]: ${leadRecord.service} — ${leadRecord.fullName}`,
        text: waText,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #061C35; color: #ffffff; padding: 20px;">
              <h2 style="margin: 0; color: #E5B94F;">New Velmora Business Enquiry</h2>
              <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">Lead ID: ${leadRecord.id} • CRM Target: ${leadRecord.crmTarget}</p>
            </div>
            <div style="padding: 20px; background: #ffffff; color: #0f172a;">
              <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
                <tr><td style="padding: 8px 0; font-weight: bold;">Full Name:</td><td>${leadRecord.fullName}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Company:</td><td>${leadRecord.companyName}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Email:</td><td>${leadRecord.email}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Phone / WhatsApp:</td><td>${leadRecord.phone}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold;">Selected Service:</td><td style="color: #0879C9; font-weight: bold;">${leadRecord.service}</td></tr>
                <tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Requirement:</td><td>${leadRecord.message}</td></tr>
              </table>
            </div>
          </div>
        `,
      });
      emailSent = true;
    }

    return NextResponse.json(
      {
        success: true,
        message: "Enquiry captured successfully.",
        leadId: leadRecord.id,
        emailSent,
        whatsappUrl,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json(
      { error: "Unable to process enquiry." },
      { status: 500 }
    );
  }
}
