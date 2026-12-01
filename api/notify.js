const RESEND_ENDPOINT = "https://api.resend.com/emails/batch";

const escapeHtml = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const text = (value, max = 500) => String(value || "").trim().slice(0, max);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const currency = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

function emailLayout({ preheader, eyebrow, title, intro, content, ctaLabel, ctaUrl }) {
  const cta = ctaLabel && ctaUrl
    ? `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:30px 0 4px"><tr><td style="border-radius:10px;background:#2357ff"><a href="${escapeHtml(ctaUrl)}" style="display:inline-block;padding:15px 22px;color:#ffffff;text-decoration:none;font:700 14px Arial,sans-serif">${escapeHtml(ctaLabel)} &nbsp;→</a></td></tr></table>`
    : "";

  return `<!doctype html>
  <html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;padding:0;background:#edf1f7;color:#071126;-webkit-font-smoothing:antialiased">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:#edf1f7">
      <tr><td align="center" style="padding:28px 12px">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 18px 48px rgba(7,17,38,.10)">
          <tr><td style="padding:25px 34px;background:#071126;border-bottom:1px solid rgba(255,255,255,.12)">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
              <td style="color:#ffffff;font:800 20px Arial,sans-serif;letter-spacing:-.5px">DRIVE<span style="color:#9bddff">EASE</span></td>
              <td align="right" style="color:#9aa8c3;font:700 9px Arial,sans-serif;letter-spacing:1.4px;text-transform:uppercase">Your road. Your rules.</td>
            </tr></table>
          </td></tr>
          <tr><td style="padding:46px 44px 38px;background:#071126">
            <div style="width:30px;height:3px;margin-bottom:18px;background:#9bddff"></div>
            <div style="margin-bottom:13px;color:#9bddff;font:800 10px Arial,sans-serif;letter-spacing:1.7px;text-transform:uppercase">${escapeHtml(eyebrow)}</div>
            <h1 style="margin:0 0 17px;color:#ffffff;font:800 42px/1.04 Arial,sans-serif;letter-spacing:-1.8px">${escapeHtml(title)}</h1>
            <p style="max-width:500px;margin:0;color:#aeb8cc;font:400 16px/1.55 Arial,sans-serif">${escapeHtml(intro)}</p>
          </td></tr>
          <tr><td style="padding:40px 44px 44px;font:400 14px/1.6 Arial,sans-serif">${content}${cta}</td></tr>
          <tr><td style="padding:24px 44px;background:#f6f8fb;border-top:1px solid #e2e7ef">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
              <td style="color:#6d778b;font:400 11px/1.5 Arial,sans-serif">DriveEase Rentals<br>Alpha 1, Greater Noida</td>
              <td align="right" style="color:#6d778b;font:400 11px/1.5 Arial,sans-serif">+91 91010 8888<br>hello@driveeaserentals.com</td>
            </tr></table>
          </td></tr>
          <tr><td style="height:5px;background:#2357ff;font-size:0;line-height:0">&nbsp;</td></tr>
        </table>
        <p style="margin:18px 0 0;color:#8a93a5;font:400 10px Arial,sans-serif">This is a transactional message about a DriveEase request.</p>
      </td></tr>
    </table>
  </body></html>`;
}

const labelValue = (label, value) => `
  <td width="50%" valign="top" style="padding:15px;border:1px solid #e2e7ef">
    <div style="margin-bottom:5px;color:#7a8497;font:700 9px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase">${escapeHtml(label)}</div>
    <div style="color:#071126;font:700 13px/1.4 Arial,sans-serif">${escapeHtml(value)}</div>
  </td>`;

function bookingCustomerEmail(customer, booking, siteUrl) {
  const content = `
    <p style="margin:0 0 24px;color:#35405a">Hi ${escapeHtml(customer.firstName)}, your DriveEase reservation has been confirmed. Keep the reference below handy for pick-up.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;border-collapse:separate;border-spacing:0;background:#eef3ff;border:1px solid #cdd9ff;border-radius:12px">
      <tr><td style="padding:18px 20px;color:#59657b;font:700 10px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase">Booking reference</td><td align="right" style="padding:18px 20px;color:#2357ff;font:800 20px Arial,sans-serif;letter-spacing:1px">${escapeHtml(booking.reference)}</td></tr>
    </table>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;border-collapse:collapse">
      <tr>${labelValue("Vehicle", booking.vehicleName)}${labelValue("Pick-up hub", booking.location)}</tr>
      <tr>${labelValue("Pick-up", `${booking.pickupDate} · ${booking.pickupTime}`)}${labelValue("Return", `${booking.returnDate} · ${booking.returnTime}`)}</tr>
    </table>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;background:#071126;border-radius:12px">
      <tr><td style="padding:20px;color:#aeb8cc;font:400 12px Arial,sans-serif">Estimated total<br><span style="font-size:10px;color:#76829b">Pay at pick-up</span></td><td align="right" style="padding:20px;color:#ffffff;font:800 26px Arial,sans-serif">${currency(booking.total)}</td></tr>
    </table>
    <p style="margin:0;padding:15px 17px;border-left:3px solid #2357ff;background:#f6f8fb;color:#59657b;font-size:12px">Bring your original driving licence and government photo ID. Free cancellation is available until 24 hours before pick-up.</p>`;
  return emailLayout({
    preheader: `Your ${booking.vehicleName} is reserved — ${booking.reference}`,
    eyebrow: "Reservation confirmed",
    title: "You’re ready to drive.",
    intro: `${booking.vehicleName} is held for your trip from ${booking.pickupDate}.`,
    content,
    ctaLabel: siteUrl ? "View rental terms" : "",
    ctaUrl: siteUrl ? `${siteUrl}/rental-terms.html` : "",
  });
}

function bookingTeamEmail(customer, booking, siteUrl) {
  const request = booking.specialRequest
    ? `<div style="margin-top:24px;padding:18px;border-radius:10px;background:#fff8e9;border:1px solid #f4d89a"><div style="margin-bottom:6px;color:#9a6b00;font:800 9px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase">Special request</div><div style="color:#5f470d">${escapeHtml(booking.specialRequest)}</div></div>`
    : "";
  const content = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;border-collapse:collapse">
      <tr>${labelValue("Guest", `${customer.firstName} ${customer.lastName}`)}${labelValue("Phone", customer.phone)}</tr>
      <tr>${labelValue("Email", customer.email)}${labelValue("Reference", booking.reference)}</tr>
      <tr>${labelValue("Vehicle", `${booking.vehicleName} · ${booking.vehicleType}`)}${labelValue("Total", currency(booking.total))}</tr>
      <tr>${labelValue("Pick-up", `${booking.pickupDate} · ${booking.pickupTime}`)}${labelValue("Return", `${booking.returnDate} · ${booking.returnTime}`)}</tr>
    </table>
    <p style="margin:0;color:#59657b"><strong>Hub:</strong> ${escapeHtml(booking.location)}<br><strong>Rental duration:</strong> ${escapeHtml(booking.days)} day(s)</p>${request}`;
  return emailLayout({
    preheader: `New booking ${booking.reference} from ${customer.firstName} ${customer.lastName}`,
    eyebrow: "New booking alert",
    title: `${booking.vehicleName} has a new trip.`,
    intro: `Prepare the vehicle and contact the guest if any details need confirmation.`,
    content,
    ctaLabel: siteUrl ? "Open the website" : "",
    ctaUrl: siteUrl || "",
  });
}

function contactCustomerEmail(customer, inquiry, siteUrl) {
  const content = `
    <p style="margin:0 0 22px;color:#35405a">Hi ${escapeHtml(customer.firstName)}, thanks for getting in touch. We’ve received your note about <strong>${escapeHtml(inquiry.subject)}</strong>.</p>
    <div style="margin-bottom:22px;padding:20px;border-radius:12px;background:#f6f8fb;border:1px solid #e2e7ef">
      <div style="margin-bottom:8px;color:#7a8497;font:800 9px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase">Your message</div>
      <div style="color:#35405a;font:400 13px/1.6 Arial,sans-serif">${escapeHtml(inquiry.message).replaceAll("\n", "<br>")}</div>
    </div>
    <p style="margin:0;color:#59657b">Our team typically replies within 30 minutes during business hours. If you’re currently on a rental and need urgent help, call <strong>+91 91010 8888</strong>.</p>`;
  return emailLayout({
    preheader: "We received your DriveEase enquiry",
    eyebrow: "Message received",
    title: "We’re on it.",
    intro: "A real person from the DriveEase team will get back to you shortly.",
    content,
    ctaLabel: siteUrl ? "Browse the fleet" : "",
    ctaUrl: siteUrl ? `${siteUrl}/fleet.html` : "",
  });
}

function contactTeamEmail(customer, inquiry) {
  const content = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:24px;border-collapse:collapse">
      <tr>${labelValue("Name", `${customer.firstName} ${customer.lastName}`)}${labelValue("Topic", inquiry.subject)}</tr>
      <tr>${labelValue("Email", customer.email)}${labelValue("Phone", customer.phone || "Not provided")}</tr>
    </table>
    <div style="padding:22px;border-radius:12px;background:#eef3ff;border:1px solid #cdd9ff">
      <div style="margin-bottom:8px;color:#2357ff;font:800 9px Arial,sans-serif;letter-spacing:1px;text-transform:uppercase">Customer message</div>
      <div style="color:#27334d;font:400 14px/1.65 Arial,sans-serif">${escapeHtml(inquiry.message).replaceAll("\n", "<br>")}</div>
    </div>`;
  return emailLayout({
    preheader: `New ${inquiry.subject} enquiry from ${customer.firstName} ${customer.lastName}`,
    eyebrow: "New customer enquiry",
    title: `${customer.firstName} wants to talk.`,
    intro: "Reply directly to this email to continue the conversation.",
    content,
  });
}

function normalisePayload(body) {
  const customer = {
    firstName: text(body?.customer?.firstName, 80),
    lastName: text(body?.customer?.lastName, 80),
    email: text(body?.customer?.email, 180).toLowerCase(),
    phone: text(body?.customer?.phone, 40),
  };
  if (!customer.firstName || !customer.lastName || !emailPattern.test(customer.email)) {
    throw new Error("Please provide a valid name and email address.");
  }

  const type = body?.type;
  if (type === "booking") {
    const booking = {
      reference: text(body.booking?.reference, 40),
      vehicleName: text(body.booking?.vehicleName, 100),
      vehicleType: text(body.booking?.vehicleType, 60),
      location: text(body.booking?.location, 180),
      pickupDate: text(body.booking?.pickupDate, 20),
      pickupTime: text(body.booking?.pickupTime, 20),
      returnDate: text(body.booking?.returnDate, 20),
      returnTime: text(body.booking?.returnTime, 20),
      days: Math.max(1, Math.min(365, Number(body.booking?.days) || 1)),
      rental: Math.max(0, Number(body.booking?.rental) || 0),
      tax: Math.max(0, Number(body.booking?.tax) || 0),
      total: Math.max(0, Number(body.booking?.total) || 0),
      specialRequest: text(body.booking?.specialRequest, 1200),
    };
    if (!booking.reference || !booking.vehicleName || !booking.location || !booking.pickupDate || !booking.returnDate) {
      throw new Error("The booking details are incomplete.");
    }
    return { type, customer, booking };
  }

  if (type === "contact") {
    const inquiry = {
      subject: text(body.inquiry?.subject, 120),
      message: text(body.inquiry?.message, 3000),
    };
    if (!inquiry.subject || !inquiry.message) throw new Error("The enquiry details are incomplete.");
    return { type, customer, inquiry };
  }

  throw new Error("Unsupported notification type.");
}

module.exports = async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ ok: false, message: "Method not allowed." });
  }

  let body = request.body;
  try {
    if (typeof body === "string") body = JSON.parse(body);
  } catch {
    return response.status(400).json({ ok: false, message: "Invalid request body." });
  }

  if (text(body?.company, 10)) return response.status(200).json({ ok: true });

  let payload;
  try {
    payload = normalisePayload(body);
  } catch (error) {
    return response.status(400).json({ ok: false, message: error.message });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return response.status(200).json({ ok: true, demo: true });

  const from = process.env.RESEND_FROM_EMAIL;
  const teamEmail = process.env.RESEND_ADMIN_EMAIL || process.env.DRIVEEASE_TEAM_EMAIL;
  const siteUrl = text(process.env.PUBLIC_SITE_URL, 300).replace(/\/$/, "");
  const replyTo = text(process.env.DRIVEEASE_REPLY_TO || teamEmail, 180);
  if (!from || !teamEmail || !emailPattern.test(teamEmail)) {
    return response.status(503).json({ ok: false, message: "Email delivery is not fully configured." });
  }

  const emails = payload.type === "booking"
    ? [
        {
          from,
          to: [payload.customer.email],
          reply_to: replyTo,
          subject: `Your DriveEase booking is confirmed — ${payload.booking.reference}`,
          html: bookingCustomerEmail(payload.customer, payload.booking, siteUrl),
        },
        {
          from,
          to: [teamEmail],
          reply_to: payload.customer.email,
          subject: `New booking ${payload.booking.reference} · ${payload.booking.vehicleName}`,
          html: bookingTeamEmail(payload.customer, payload.booking, siteUrl),
        },
      ]
    : [
        {
          from,
          to: [payload.customer.email],
          reply_to: replyTo,
          subject: "We received your DriveEase enquiry",
          html: contactCustomerEmail(payload.customer, payload.inquiry, siteUrl),
        },
        {
          from,
          to: [teamEmail],
          reply_to: payload.customer.email,
          subject: `New enquiry · ${payload.inquiry.subject}`,
          html: contactTeamEmail(payload.customer, payload.inquiry),
        },
      ];

  const requestId = text(body?.requestId, 100).replace(/[^a-zA-Z0-9_-]/g, "") || `request-${Date.now()}`;
  try {
    const resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `${payload.type}/${requestId}`,
      },
      body: JSON.stringify(emails),
    });
    const result = await resendResponse.json().catch(() => ({}));
    if (!resendResponse.ok) {
      console.error("Resend delivery error", resendResponse.status, result);
      return response.status(502).json({ ok: false, message: "We couldn’t send the email. Please try again." });
    }
    return response.status(200).json({ ok: true, deliveryIds: result.data?.map((item) => item.id) || [] });
  } catch (error) {
    console.error("Email service unavailable", error);
    return response.status(502).json({ ok: false, message: "Email delivery is temporarily unavailable." });
  }
};
