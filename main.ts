// Bitcoin Next Friday: One Number, One Reason
// Writes one fixed line: an exact BTC USD price for Friday 18 Dec 2026
// plus the single flows/liquidity reason behind it.
// Node stdlib only; no network or model calls at run time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Friday 18 Dec BTC: $49,850. Spot ETF outflows remove the marginal bid; with year-end books thin, that steady selling, not dip-buyers, sets the price.";

// Gate guard: 1-160 UTF-8 characters, not only white space, single line.
if (LINE.length < 1 || LINE.length > 160 || !LINE.trim() || LINE.includes("\n")) {
  throw new Error(`entry.txt must be one non-blank line of 1-160 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
