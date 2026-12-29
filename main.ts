import fs from "fs";

// Reverse the lines of the first file in /input, byte-for-byte.
// Only LF (10) ends a line; every output line is terminated with LF.
const filename = fs.readdirSync("/input")[0];
const data = fs.readFileSync(`/input/${filename}`);

// Start (inclusive) and end (exclusive, before the LF) of every line,
// collected in a single scan over the raw bytes. A trailing line
// without LF still counts; a final LF adds no extra empty line.
const starts: number[] = [];
const ends: number[] = [];
let lineStart = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    starts.push(lineStart);
    ends.push(i);
    lineStart = i + 1;
  }
}
if (lineStart < data.length) {
  starts.push(lineStart);
  ends.push(data.length);
}

// Same size as the input, plus one LF if it lacked a final one.
const output = Buffer.alloc(
  data.length + (data.length > 0 && data[data.length - 1] !== 10 ? 1 : 0),
);

let offset = 0;
for (let i = starts.length - 1; i >= 0; i--) {
  data.copy(output, offset, starts[i], ends[i]);
  offset += ends[i] - starts[i];
  output[offset++] = 10;
}

fs.writeFileSync("/output/" + filename.slice(0, -2) + "out", output);
