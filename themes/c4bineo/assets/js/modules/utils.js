export function generateUID(length, fill) {
    return (fill.repeat(length) + (Math.random() * Math.pow(36, length) << 0).toString(36)).slice(length * -1);
}

export function mulberry32(a) { // used to generate random value
    return function() {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
}

const encoder = new TextEncoder();


export function fnv1a32(input) { // used to seedify string
  const bytes = typeof input === "string" ? encoder.encode(input) : input;
  let hash = 0x811c9dc5;                    // 32-bit offset basis
  for (let i = 0; i < bytes.length; i++) {
    hash ^= bytes[i];
    hash = Math.imul(hash, 0x01000193);     // FNV prime, 32-bit multiply
  }
  return hash >>> 0;                        // unsigned 32-bit result
}

// const toHex32 = (n) => n.toString(16).padStart(8, "0");

// for (const s of ["", "a", "foobar", "Hello, World!"]) {
//   console.log(JSON.stringify(s).padEnd(16), toHex32(fnv1a32(s)));
// }