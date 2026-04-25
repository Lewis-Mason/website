import { NextResponse } from "next/server";
import { Resend } from "resend";

type ContactPayload = {
  name?: string;
  suburb?: string;
  email?: string;
  phone?: string;
  projectType?: string;
  budget?: string;
  timing?: string;
  message?: string;
};

const requiredFields: Array<keyof ContactPayload> = ["name", "suburb", "email", "projectType", "message"];

function getMissingFields(payload: ContactPayload) {
  return requiredFields.filter((field) => !payload[field]?.trim());
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailHtml(payload: Required<ContactPayload>) {
  const rows = [
    ["Name", payload.name],
    ["Suburb", payload.suburb],
    ["Email", payload.email],
    ["Phone", payload.phone || "Not provided"],
    ["Project type", payload.projectType],
    ["Budget", payload.budget || "Not provided"],
    ["Ideal timing", payload.timing || "Not provided"]
  ]
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 14px;border:1px solid #d6ddd1;font-weight:700;">${escapeHtml(label)}</td><td style="padding:10px 14px;border:1px solid #d6ddd1;">${escapeHtml(value)}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:Arial,sans-serif;color:#28352c;">
      <h2 style="margin-bottom:12px;">New 12 Trees Carpentry enquiry</h2>
      <table style="border-collapse:collapse;width:100%;max-width:720px;background:#fbfcf8;">${rows}</table>
      <div style="margin-top:18px;padding:16px;border-left:4px solid #6d846a;background:#f3f5ed;">
        <strong>Project details</strong>
        <p style="margin:10px 0 0;line-height:1.7;">${escapeHtml(payload.message).replace(/\n/g, "<br />")}</p>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as ContactPayload;
  const missingFields = getMissingFields(payload);

  if (missingFields.length > 0) {
    return NextResponse.json(
      {
        message: `Please complete: ${missingFields.join(", ")}.`
      },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const enquiryInbox = process.env.ENQUIRY_TO_EMAIL;
  const fromEmail = process.env.ENQUIRY_FROM_EMAIL;

  if (!resendApiKey || !enquiryInbox || !fromEmail) {
    return NextResponse.json(
      {
        message:
          "The enquiry form is ready, but the email settings are not configured yet. Add the Resend environment variables to send submissions."
      },
      { status: 503 }
    );
  }

  const resend = new Resend(resendApiKey);
  const safePayload = payload as Required<ContactPayload>;

  try {
    await resend.emails.send({
      from: fromEmail,
      to: enquiryInbox,
      replyTo: safePayload.email,
      subject: `New 12 Trees enquiry from ${safePayload.name}`,
      html: buildEmailHtml(safePayload)
    });

    return NextResponse.json({
      message: "Thanks, your enquiry has been sent. Lewis will be in touch soon."
    });
  } catch (error) {
    console.error("Failed to send enquiry", error);

    return NextResponse.json(
      {
        message: "The form could not send right now. Please try again or email Lewis directly."
      },
      { status: 500 }
    );
  }
}
