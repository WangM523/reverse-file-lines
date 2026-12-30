const fs = require("fs");
const path = require("path");

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inDir).find((f) => f.endsWith(".in"));
const buf = fs.readFileSync(path.join(inDir, name));
const n = buf.length;

// Collect the start offset of every line. Only LF (0x0A) ends a line;
// a trailing LF ends the last line and starts no further empty line,
// while a final line without LF is still a line.
const starts = [];
if (n > 0) {
  starts.push(0);
  let i = buf.indexOf(10);
  while (i !== -1) {
    if (i + 1 < n) starts.push(i + 1);
    i = buf.indexOf(10, i + 1);
  }
}

// Output is the same bytes with line order reversed and an LF after
// every line: n bytes, plus one when the input lacks a final LF.
const endsWithLf = n > 0 && buf[n - 1] === 10;
const out = Buffer.alloc(n === 0 ? 0 : n + (endsWithLf ? 0 : 1));
let pos = 0;
for (let k = starts.length - 1; k >= 0; k--) {
  const start = starts[k];
  // Line content runs to just before its LF: the next line's start
  // minus one, or for the last line the file end (minus its LF).
  const end =
    k + 1 < starts.length ? starts[k + 1] - 1 : endsWithLf ? n - 1 : n;
  buf.copy(out, pos, start, end);
  pos += end - start;
  out[pos++] = 10;
}

fs.writeFileSync(path.join(outDir, name.replace(/\.in$/, ".out")), out);
