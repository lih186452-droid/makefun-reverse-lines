const fs = require('node:fs');

const name = fs.readdirSync('/input').find(file => file.endsWith('.in'));
const input = fs.readFileSync('/input/' + name);
const LF = 0x0a;
const needsLF = input.length > 0 && input[input.length - 1] !== LF;
const output = Buffer.alloc(input.length + (needsLF ? 1 : 0));
let written = 0;

// A final LF terminates the last line without starting another one.
let end = output.length - 1;

for (let i = end - 1; i >= -1; i--) {
  if (i >= 0 && input[i] !== LF) continue;
  written += input.copy(output, written, i + 1, end);
  output[written++] = LF;
  end = i;
}

fs.writeFileSync('/output/' + name.slice(0, -3) + '.out', output);
