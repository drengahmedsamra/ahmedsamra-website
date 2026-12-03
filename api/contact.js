const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Missing request body' });
  }

  if (body.botcheck) {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const email = String(body.email || '').trim();
  const service = String(body.service || '').trim();
  const format = String(body.format || '').trim();
  const message = String(body.message || '').trim();

  if (name.length < 2 || phone.length < 8 || !service || message.length < 6) {
    return res.status(400).json({ ok: false, error: 'Missing required fields' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ ok: false, fallback: true, error: 'Resend not configured' });
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const html = `
    <div dir="rtl" style="font-family: Tahoma, Arial, sans-serif; background:#060a14; color:#f8fafc; padding:24px; border-radius:12px; max-width:620px; margin:auto; border:1px solid #d4af37;">
      <h2 style="margin:0 0 8px; color:#f0cb5a;">طلب استشارة / تدريب جديد</h2>
      <p style="margin:0 0 18px; color:#94a3b8; font-size:13px;">وارد من نموذج التواصل الرسمي — ahmedsamra.com</p>
      <table style="width:100%; border-collapse:collapse; background:#0f172a; border-radius:8px; overflow:hidden;">
        <tr><td style="padding:10px 14px; color:#94a3b8; width:34%; border-bottom:1px solid #1e293b;">الاسم</td><td style="padding:10px 14px; color:#f8fafc; font-weight:bold; border-bottom:1px solid #1e293b;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding:10px 14px; color:#94a3b8; border-bottom:1px solid #1e293b;">الموبايل / واتساب</td><td style="padding:10px 14px; color:#38bdf8; font-weight:bold; border-bottom:1px solid #1e293b;" dir="ltr">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding:10px 14px; color:#94a3b8; border-bottom:1px solid #1e293b;">البريد الإلكتروني</td><td style="padding:10px 14px; color:#f8fafc; border-bottom:1px solid #1e293b;">${isValidEmail ? escapeHtml(email) : 'غير مذكور'}</td></tr>
        <tr><td style="padding:10px 14px; color:#94a3b8; border-bottom:1px solid #1e293b;">البرنامج / الاستشارة</td><td style="padding:10px 14px; color:#f0cb5a; font-weight:bold; border-bottom:1px solid #1e293b;">${escapeHtml(service)}</td></tr>
        <tr><td style="padding:10px 14px; color:#94a3b8; border-bottom:1px solid #1e293b;">الفرع / الأسلوب</td><td style="padding:10px 14px; color:#f8fafc; border-bottom:1px solid #1e293b;">${escapeHtml(format || 'غير محدد')}</td></tr>
        <tr><td style="padding:10px 14px; color:#94a3b8; vertical-align:top;">التفاصيل</td><td style="padding:10px 14px; color:#e2e8f0; white-space:pre-line;">${escapeHtml(message)}</td></tr>
      </table>
    </div>
  `;

  const text = [
    'طلب استشارة / تدريب جديد من ahmedsamra.com',
    `الاسم: ${name}`,
    `الموبايل: ${phone}`,
    `البريد الإلكتروني: ${isValidEmail ? email : 'غير مذكور'}`,
    `نوع الطلب: ${service}`,
    `الفرع / الأسلوب: ${format || 'غير محدد'}`,
    `التفاصيل:\n${message}`
  ].join('\n');

  const resendPayload = {
    from: 'Ahmed Samra Website <noreply@ahmedsamra.com>',
    to: ['admin@ahmedsamra.com'],
    subject: `طلب جديد من ${name} — ${service}`,
    html,
    text
  };
  if (isValidEmail) {
    resendPayload.reply_to = email;
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(resendPayload)
    });

    const result = await response.json();
    if (!response.ok) {
      return res.status(502).json({ ok: false, fallback: true, error: result?.message || 'Resend error' });
    }

    return res.status(200).json({ ok: true, id: result?.id || null });
  } catch (err) {
    return res.status(502).json({ ok: false, fallback: true, error: 'Network error' });
  }
};
