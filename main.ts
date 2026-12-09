import { mkdirSync, writeFileSync } from "node:fs";

// Wi-Fi Password Punchline Sprint — writes one single-line joke to /output/entry.txt.
// Deterministic: no input, no randomness, no network.

const JOKE =
  "I changed the Wi-Fi password to something nobody could guess. Nobody can. Including me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
