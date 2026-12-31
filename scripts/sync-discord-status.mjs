import fs from "node:fs";
import path from "node:path";

const dryRun = process.argv.includes("--dry-run");
const webhookUrl = process.env.DISCORD_STATUS_WEBHOOK || "";
const messageId = (process.env.DISCORD_STATUS_MESSAGE_ID || "").trim();

const statusPath = path.resolve("assets/status.json");
const data = JSON.parse(fs.readFileSync(statusPath, "utf8"));
const products = Array.isArray(data.products) ? data.products : [];

const STATUS_META = {
  online: { label: "Online", emoji: "🟢" },
  updating: { label: "Updating", emoji: "🟡" },
  offline: { label: "Offline", emoji: "🔴" },
};

let updatingCount = 0;
let offlineCount = 0;

// Group products by game while preserving order
const groupOrder = [];
const groups = new Map();

for (const p of products) {
  const key = String(p.status || "online").toLowerCase();
  const meta = STATUS_META[key] || STATUS_META.online;
  if (key === "offline") offlineCount++;
  else if (key === "updating") updatingCount++;

  const groupName = p.group || "Other";
  if (!groups.has(groupName)) {
    groups.set(groupName, []);
    groupOrder.push(groupName);
  }
  const extraNote =
    p.note && String(p.note).trim().toLowerCase() !== meta.label.toLowerCase()
      ? ` (${String(p.note).trim()})`
      : "";
  groups.get(groupName).push(`${meta.emoji} **${p.name}** — ${meta.label}${extraNote}`);
}

const sections = groupOrder.map((gName) => {
  return `🎮 **${gName}**\n${groups.get(gName).join("\n")}`;
});

const guide = [
  "---",
  "**Status Guide:**",
  "🟢 **Online / Undetected**",
  "🟡 **Updating / Testing**",
  "🔴 **Offline / Detected**",
].join("\n");

// Bright electric cyan-blue (#00a8fc) matching Surge.uno screenshot,
// switching to amber if any updating or rose if any offline.
let embedColor = 0x00a8fc;
if (offlineCount > 0) embedColor = 0xf43f5e;
else if (updatingCount > 0) embedColor = 0xf59e0b;

const AVATAR_URL = "https://surge.uno/theme/assets/status-avatar.jpg";
const BANNER_URL = "https://surge.uno/theme/assets/status-banner.jpg";

const payload = {
  username: "Surge.uno",
  avatar_url: AVATAR_URL,
  embeds: [
    {
      title: "Software Status",
      color: embedColor,
      description: `${sections.join("\n\n")}\n${guide}`,
      image: {
        url: BANNER_URL,
      },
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
    const editPayload = { embeds: payload.embeds };
    const res = await fetch(editUrl, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editPayload),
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
  console.log("TIP: Save this ID as repository variable DISCORD_STATUS_MESSAGE_ID so future updates edit the same message.");
}

send().catch((err) => {
  console.error(err);
  process.exit(1);
});
