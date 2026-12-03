import crypto from "node:crypto";
import type Stripe from "stripe";
import { prisma } from "@/lib/db";

export const ACCESS_COOKIE_NAME = "s58_access";

export function generateUnlockToken(): string {
  return crypto.randomBytes(24).toString("hex");
}

/** In der Datenbank steht nur der SHA-256-Hash des Tokens, nie das Token selbst. */
export function hashUnlockToken(token: string): string {
  return crypto.createHash("sha256").update(token).digest("hex");
}

/**
 * Legt aus einer abgeschlossenen Stripe-Checkout-Session einen License-
 * Datensatz an (oder aktualisiert ihn) — idempotent, damit Webhook und
 * Success-Redirect sich nicht in die Quere kommen, egal welcher zuerst
 * ankommt.
 *
 * Gespeichert wird nur der Hash des Freischalt-Tokens. Das Klartext-Token
 * wird deshalb nur zurückgegeben, wenn `issueToken` gesetzt ist (Success-
 * Redirect, der es als Cookie ausliefert); dabei wird ein vorhandenes Token
 * durch ein neues ersetzt. Der Webhook lässt ein vorhandenes Token unberührt.
 */
export async function activateLicenseFromSession(
  session: Stripe.Checkout.Session,
  options: { issueToken?: boolean } = {},
) {
  const existing = await prisma.license.findUnique({
    where: { stripeCheckoutSessionId: session.id },
  });
  const status = session.payment_status === "paid" ? "ACTIVE" : "PENDING";

  const data = {
    status,
    customerEmail: session.customer_details?.email ?? "",
    stripeCustomerId: typeof session.customer === "string" ? session.customer : "",
    stripePaymentIntentId:
      typeof session.payment_intent === "string" ? session.payment_intent : "",
    amountTotal: session.amount_total ?? 0,
    currency: session.currency ?? "eur",
  } as const;

  const token = existing && !options.issueToken ? null : generateUnlockToken();
  const license = await prisma.license.upsert({
    where: { stripeCheckoutSessionId: session.id },
    update: token ? { ...data, unlockToken: hashUnlockToken(token) } : data,
    create: {
      unlockToken: hashUnlockToken(token ?? generateUnlockToken()),
      stripeCheckoutSessionId: session.id,
      ...data,
    },
  });
  return { license, token };
}
