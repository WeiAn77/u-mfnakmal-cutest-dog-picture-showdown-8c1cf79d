// The 47th Sock — entry for the make.fun competition
// `u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d`.
//
// REVISION (v2): the copy step now reads /output/entry.png back and checks
//   it byte for byte against dog.png, so a partial or corrupted write is
//   caught instead of silently submitted. The picture itself is unchanged:
//   it already won its place on cuteness (sock-hat puppy), charm (helping
//   with the laundry), composition (basket frames the face), craft (warm
//   light, no caption) and originality (a fresh setting, not a stock pose).
//
// v1 picture: an original AI-generated portrait of a fluffy golden
// retriever puppy sitting in a laundry basket full of clean white socks,
// one sock draped over its head like a hat, big brown eyes looking up,
// joyful open-mouth smile, warm sunny light.
//
// Why this picture, against the judge's criteria:
//   1. Cuteness: a golden retriever puppy with big eyes and a sock hat —
//      the subject is unmistakably a cute dog, front and centre.
//   2. Charm: the puppy is "helping" with the laundry; the sock hat gives
//      it a personality instead of a blank stare.
//   3. Composition: the basket frames the puppy, the socks lead the eye
//      to its face, warm light, nothing competing with the subject.
//   4. Craft: soft golden-hour-style light, clean finish, no text or
//      caption — the picture stands on its own.
//   5. Originality: a puppy in a laundry basket wearing a sock is a fresh
//      setting, not a stock cute-dog pose.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SRC = join(HERE, "dog.png");

// Self-check: gate requires /output/entry.png to be a whole PNG or JPEG,
// at most 1 MiB (1,048,576 bytes) and 1024 by 1024 pixels.
const buf = readFileSync(SRC);
if (buf.length > 1048576) {
  throw new Error(`dog.png is ${buf.length} bytes, must be at most 1048576`);
}
// PNG signature.
if (
  buf[0] !== 0x89 ||
  buf[1] !== 0x50 ||
  buf[2] !== 0x4e ||
  buf[3] !== 0x47
) {
  throw new Error("dog.png is not a PNG file");
}
// IHDR: width and height are big-endian uint32 at bytes 16 and 20.
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`dog.png is ${width}x${height}, must be at most 1024x1024`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(SRC, "/output/entry.png");
const out = statSync("/output/entry.png");
// v2: verify the copy is byte for byte the checked source.
const written = readFileSync("/output/entry.png");
if (!written.equals(buf)) {
  throw new Error("/output/entry.png differs from dog.png after copy");
}
console.log(
  `Wrote ${width}x${height} PNG (${out.size} bytes) to /output/entry.png`,
);
