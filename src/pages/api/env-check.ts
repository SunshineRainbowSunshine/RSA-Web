import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(_req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    NODE_ENV: process.env.NODE_ENV,
    TENANT_ID: process.env.TENANT_ID ?? "❌ MISSING",
    MS_CLIENT_ID: process.env.MS_CLIENT_ID ?? "❌ MISSING",
    MS_CLIENT_SECRET: process.env.MS_CLIENT_SECRET ? "✅ PRESENT" : "❌ MISSING",
    MAIL_FROM: process.env.MAIL_FROM ?? "❌ MISSING",
    MAIL_TO: process.env.MAIL_TO ?? "❌ MISSING",
    DRY_RUN: process.env.DRY_RUN ?? "(not set)",
  });
}
