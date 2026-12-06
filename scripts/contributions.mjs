// Generates assets/contributions.svg: total, last month and this month contributions.
import { mkdirSync, writeFileSync } from "node:fs";

const LOGIN = process.env.GH_LOGIN || "fh-ratul";
const TOKEN = process.env.GH_TOKEN;
if (!TOKEN) throw new Error("GH_TOKEN is missing");

async function gql(query, variables) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) throw new Error(JSON.stringify(json.errors));
  return json.data;
}

const Q = `query($login:String!,$from:DateTime!,$to:DateTime!){
  user(login:$login){ createdAt
    contributionsCollection(from:$from,to:$to){ contributionCalendar{ totalContributions } } } }`;

async function count(from, to) {
  const d = await gql(Q, { login: LOGIN, from: from.toISOString(), to: to.toISOString() });
  return { n: d.user.contributionsCollection.contributionCalendar.totalContributions, created: d.user.createdAt };
}

const now = new Date();
const thisMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
const lastMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 1, 1));
const lastMonthEnd = new Date(thisMonthStart.getTime() - 1000);

const thisMonth = (await count(thisMonthStart, now)).n;
const { n: lastMonth, created } = await count(lastMonthStart, lastMonthEnd);

// GitHub allows at most one year per query, so walk year by year since the account was created.
let total = 0;
let from = new Date(created);
while (from < now) {
  const to = new Date(Math.min(new Date(from).setUTCFullYear(from.getUTCFullYear() + 1) - 1000, now.getTime()));
  total += (await count(from, to)).n;
  from = new Date(to.getTime() + 1000);
}

const fmt = (d) => d.toLocaleString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const since = new Date(created).toLocaleString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
const updated = now.toLocaleString("en-US", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const n = (x) => x.toLocaleString("en-US");

const cols = [
  { value: n(total), label: "Total Contributions", sub: `Since ${since}` },
  { value: n(lastMonth), label: "Last Month", sub: fmt(lastMonthStart) },
  { value: n(thisMonth), label: "This Month", sub: `${fmt(thisMonthStart)} · so far` },
];

const W = 720, H = 150, cw = W / 3;
const font = `-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
let body = "";
cols.forEach((c, i) => {
  const x = cw * i + cw / 2;
  body += `<text x="${x}" y="64" text-anchor="middle" font-size="34" font-weight="700" fill="#58A6FF">${c.value}</text>`;
  body += `<text x="${x}" y="94" text-anchor="middle" font-size="14" font-weight="600" fill="#8B949E">${c.label}</text>`;
  body += `<text x="${x}" y="116" text-anchor="middle" font-size="12" fill="#6E7681">${c.sub}</text>`;
  if (i > 0) body += `<line x1="${cw * i}" y1="34" x2="${cw * i}" y2="118" stroke="#8B949E" stroke-opacity=".25"/>`;
});
body += `<text x="${W / 2}" y="142" text-anchor="middle" font-size="10.5" fill="#6E7681">Updated ${updated}</text>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${font}">${body}</svg>\n`;
mkdirSync("assets", { recursive: true });
writeFileSync("assets/contributions.svg", svg);
console.log({ total, lastMonth, thisMonth });
