import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "I forgot my password again, so now I'm locked out by Past Me, who is standing inside in my slippers, waving through the keyhole.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
