// News image entry for 3 December 2026.
// Node 22, standard library only. Copies the bundled picture to the
// output directory the grader provides and reports any gate problem
// it can see locally, without using the network.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, "entry.png");
const TARGET_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const TARGET = join(TARGET_DIR, "entry.png");

const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

type Size = { width: number; height: number };

function readPngSize(buf: Buffer): Size | null {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  if (buf.length < 24) return null;
  for (let i = 0; i < sig.length; i++) {
    if (buf[i] !== sig[i]) return null;
  }
  const ihdr = buf.toString("ascii", 12, 16);
  if (ihdr !== "IHDR") return null;
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

function readJpegSize(buf: Buffer): Size | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let pos = 2;
  while (pos + 9 < buf.length) {
    if (buf[pos] !== 0xff) return null;
    const marker = buf[pos + 1];
    if (marker === 0xff) {
      pos += 1;
      continue;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      pos += 2;
      continue;
    }
    const isSof =
      marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
    if (isSof) {
      const height = buf.readUInt16BE(pos + 5);
      const width = buf.readUInt16BE(pos + 7);
      return { width, height };
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    const segLen = buf.readUInt16BE(pos + 2);
    if (segLen < 2) return null;
    pos += 2 + segLen;
  }
  return null;
}

function inspectPicture(path: string): string[] {
  const problems: string[] = [];
  const bytes = statSync(path).size;
  const head = readFileSync(path);
  const size = readPngSize(head) ?? readJpegSize(head);
  if (bytes > MAX_BYTES) {
    problems.push(`picture cap: entry.png is ${bytes} bytes (max ${MAX_BYTES})`);
  }
  if (size === null) {
    problems.push("picture: entry.png is not a readable PNG or JPEG");
  } else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    problems.push(`picture cap: entry.png is ${size.width}x${size.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
  return problems;
}

mkdirSync(TARGET_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);

// Confirm the copy is whole before reporting success.
const sourceBytes = statSync(SOURCE).size;
const targetBytes = statSync(TARGET).size;
if (sourceBytes !== targetBytes) {
  throw new Error(`copy mismatch: source ${sourceBytes} bytes, output ${targetBytes} bytes`);
}

const issues = inspectPicture(SOURCE);
for (const issue of issues) {
  console.error(`main.ts: ${issue}`);
}
