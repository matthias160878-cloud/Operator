// Einmalig ausführen: ersetzt vorhandene Klartext-Freischalt-Tokens (48 Hex-Zeichen)
// in License.unlockToken durch ihren SHA-256-Hash (64 Hex-Zeichen). Bereits
// gehashte Einträge werden übersprungen, das Skript ist also wiederholbar.
// Bestehende Käufer-Cookies bleiben gültig, weil das Cookie das Klartext-Token
// enthält und dessen Hash jetzt in der Datenbank steht.
// Aufruf: node scripts/hash-unlock-tokens.mjs   (vorher: Datenbank sichern)
import crypto from "node:crypto";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const licenses = await prisma.license.findMany({ select: { id: true, unlockToken: true } });
let n = 0;
for (const l of licenses) {
  if (/^[0-9a-f]{64}$/.test(l.unlockToken)) continue;
  const hash = crypto.createHash("sha256").update(l.unlockToken).digest("hex");
  await prisma.license.update({ where: { id: l.id }, data: { unlockToken: hash } });
  n++;
}
console.log(`${n} von ${licenses.length} Tokens gehasht.`);
await prisma.$disconnect();
