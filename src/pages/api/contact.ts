import type { NextApiRequest, NextApiResponse } from "next";

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}

async function getGraphToken() {
  const TENANT_ID = requireEnv("TENANT_ID");
  const MS_CLIENT_ID = requireEnv("MS_CLIENT_ID");
  const MS_CLIENT_SECRET = requireEnv("MS_CLIENT_SECRET");

  const params = new URLSearchParams();
  params.append("client_id", MS_CLIENT_ID);
  params.append("client_secret", MS_CLIENT_SECRET);
  params.append("grant_type", "client_credentials");
  params.append("scope", "https://graph.microsoft.com/.default");

  const resp = await fetch(
    `https://login.microsoftonline.com/${TENANT_ID}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params,
    }
  );

  if (!resp.ok) {
    const txt = await resp.text();
    console.error("GRAPH TOKEN ERROR:", resp.status, txt);
    throw new Error(`Token error ${resp.status}`);
  }

  return resp.json() as Promise<{ access_token: string }>;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const { name, email, message, phone, company } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "Missing required fields" });
  }

  if (company) {
    return res.status(200).json({ ok: true });
  }

  try {
    const MAIL_FROM = requireEnv("MAIL_FROM");
    const MAIL_TO = requireEnv("MAIL_TO");

    const { access_token } = await getGraphToken();

    const payload = {
      message: {
        subject: `RS Advisory Inquiry — ${name}`,
        from: { emailAddress: { address: MAIL_FROM } },
        toRecipients: [{ emailAddress: { address: MAIL_TO } }],
        replyTo: [{ emailAddress: { address: email } }],
        body: {
          contentType: "HTML",
          content: `
            <h2>SCubits Inquiry</h2>
            <p><b>Name:</b> ${name}</p>
            <p><b>Email:</b> ${email}</p>
            ${phone ? `<p><b>Phone:</b> ${phone}</p>` : ""}
            <p><b>Message:</b></p>
            <pre>${message}</pre>
          `,
        },
      },
      saveToSentItems: true,
    };

    const resp = await fetch(
      `https://graph.microsoft.com/v1.0/users/${encodeURIComponent(MAIL_FROM)}/sendMail`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      }
    );

    if (!resp.ok) {
      const txt = await resp.text();
      console.error("GRAPH SEND ERROR:", resp.status, txt);
      return res.status(500).json({ ok: false, error: "Graph sendMail failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("CONTACT API ERROR:", msg);
    return res.status(500).json({ ok: false, error: msg });
  }
}
