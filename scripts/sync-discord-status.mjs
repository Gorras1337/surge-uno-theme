import fs from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const webhookUrl = process.env.DISCORD_STATUS_WEBHOOK || "";
const messageId = (process.env.DISCORD_STATUS_MESSAGE_ID || "").trim();

const statusPath = path.resolve("assets/status.json");
const data = JSON.parse(fs.readFileSync(statusPath, "utf8"));
const products = Array.isArray(data.products) ? data.products : [];

const STATUS_META = {
  online: { label: "ONLINE", emoji: "🟢" },
  updating: { label: "UPDATING", emoji: "🟡" },
  offline: { label: "OFFLINE", emoji: "🔴" },
};

let onlineCount = 0;
let updatingCount = 0;
let offlineCount = 0;

const lines = products.map((p) => {
  const key = String(p.status || "online").toLowerCase();
  const meta = STATUS_META[key] || STATUS_META.online;
  if (key === "offline") offlineCount++;
  else if (key === "updating") updatingCount++;
  else onlineCount++;

  const note = p.note ? ` — *${String(p.note).trim()}*` : "";
  const url = p.slug ? `https://surge.uno/products/${p.slug}` : "https://surge.uno/#products";
  return `${meta.emoji} **[${p.name}](${url})**\n┗ \`${meta.label}\`${note}`;
});

// Electric blue when all online, amber when updating, rose when any offline
let embedColor = 0x3b82f6;
let summary = "All systems operational";
if (offlineCount > 0) {
  embedColor = 0xf43f5e;
  summary = `${offlineCount} offline · ${updatingCount} updating · ${onlineCount} online`;
} else if (updatingCount > 0) {
  embedColor = 0xf59e0b;
  summary = `${updatingCount} updating · ${onlineCount} online`;
}

const payload = {
  embeds: [
    {
      title: `⚡ ${data.store || "Surge.uno"} — Live Product Status`,
      url: "https://surge.uno/#status",
      color: embedColor,
      description: `**${summary}**\n\n${lines.join("\n\n")}`,
      footer: {
        text: "surge.uno • Synced automatically with the store",
      },
      timestamp: new Date().toISOString(),
    },
  ],
};

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

if (!webhookUrl) {
  console.error("Missing DISCORD_STATUS_WEBHOOK secret in GitHub repository settings.");
  process.exit(1);
}

const cleanBase = webhookUrl.split("?")[0];

async function send() {
  if (messageId) {
    const editUrl = `${cleanBase}/messages/${encodeURIComponent(messageId)}`;
    const res = await fetch(editUrl, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      console.log(`Updated existing Discord status message (${messageId}).`);
      return;
    }
    const text = await res.text();
    console.warn(`Could not edit message ${messageId} (${res.status}): ${text}. Falling back to posting a new message.`);
  }

  const postUrl = `${cleanBase}?wait=true`;
  const res = await fetch(postUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    console.error(`Discord webhook failed (${res.status}): ${text}`);
    process.exit(1);
  }
  const created = await res.json();
  console.log(`Posted new Discord status message! Message ID: ${created.id}`);
  console.log("TIP: Save this ID as repository variable DISCORD_STATUS_MESSAGE_ID so future updates edit the same message instead of posting new ones.");
}

send().catch((err) => {
  console.error(err);
  process.exit(1);
});
