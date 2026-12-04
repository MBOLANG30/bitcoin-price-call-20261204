import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case — forecast for 21:00 WIB, 5 Dec 2026.
// Winner of 8 fresh candidates, judged head-to-head by Groq openai/gpt-oss-120b
// on the competition's own criteria (definite call, concrete reasoning, clear
// evidence-to-price path, risk handled, tightly written). Score 45/50.
const entry =
  "BTC $54,300 by 21:00 WIB, 5 Dec 2026. The -12% flush to $50,855 on quantum headlines left RSI at 19 and liquidated $2.64B of longs — a washout. Expect a snap-back toward $54,759 resistance, capped by $3.58B of exchange inflows. Risk: today's NFP could drag it under $52,000.";

// Gate: the scorer accepts UTF-8 text of 1 to 280 characters only.
if (entry.length < 1 || entry.length > 280 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-280 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
