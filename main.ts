import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I flipped enable_checkout off because the flag was marked deprecated; checkout is down, which also closed three open PagerDuty alerts.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
