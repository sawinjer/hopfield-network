import init, {generate_network, is_network_stable} from './pkg'

await init();

const memmroies = [
  // A
  [
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 1, 0, 1, 0, 0,
    0, 1, 1, 0, 1, 1, 0,
    0, 1, 0, 0, 0, 1, 0,
    0, 1, 1, 1, 1, 1, 0,
    0, 1, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
  ],
  // B
  [
    0, 1, 1, 1, 0, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1,10, 1, 1, 0, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 1, 1, 1, 0, 0, 0,
  ],
  // C
  [
    0, 0, 1, 1, 0, 0, 0,
    0, 1, 0, 0, 1, 0, 0,
    0, 1, 0, 0, 0, 0, 0,
    0, 1, 0, 0, 0, 0, 0,
    0, 1, 0, 0, 0, 0, 0,
    0, 1, 0, 0, 0, 0, 0,
    0, 1, 0, 0, 1, 0, 0,
    0, 0, 1, 1, 0, 0, 0,
  ],
  // D
  [
    1, 1, 1, 1, 0, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 0, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 1, 0, 0,
    1, 1, 1, 1, 0, 0, 0,
  ],
  // E
  [
    1, 1, 1, 1, 1, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 0, 0,
  ],
  // F
  [
    1, 1, 1, 1, 1, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
  ],
  // G
  [
    0, 0, 1, 1, 1, 0, 0,
    0, 1, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 1, 1, 0, 0,
    1, 0, 0, 0, 0, 1, 0,
    1, 0, 0, 0, 0, 1, 0,
    0, 1, 0, 0, 0, 1, 0,
    0, 0, 1, 1, 1, 0, 0,
  ],
  // H
  [
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
    1, 1, 1, 1, 1, 1, 1,
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
    1, 0, 0, 0, 0, 0, 1,
  ],
  // I
  [
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
  ],
  // J
  [
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    0, 0, 0, 1, 0, 0, 0,
    1, 0, 0, 1, 0, 0, 0,
    0, 1, 1, 0, 0, 0, 0,
  ],
  // K
  [
    1, 0, 0, 1, 0, 0, 0,
    1, 0, 0, 1, 0, 0, 0,
    1, 0, 1, 0, 0, 0, 0,
    1, 1, 0, 0, 0, 0, 0,
    1, 0, 1, 0, 0, 0, 0,
    1, 0, 1, 0, 0, 0, 0,
    1, 0, 0, 1, 0, 0, 0,
    1, 0, 0, 0, 1, 0, 0,
  ],
  // L
  [
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 0, 0, 0, 0, 0, 0,
    1, 1, 1, 1, 1, 1, 1,
  ]
]

const calculateConfusions = (memmories: number[][]) => {
let totalPeternsReviewed = 0;
const network = generate_network(memmories[0]?.length || 1, new Uint8Array(memmories.flat()))
const confusions: Record<string, {index: number, treatedAs: string}[]> = {};

for (const memmory of memmories) {
  const memmoryString = memmory.join('');

  for (let index = 0; index < memmory.length; index++) {
    totalPeternsReviewed++;
    const prevValue = memmory[index];
    memmory[index] = prevValue === 1 ? 0 : 1;

    let next = is_network_stable(new Uint8Array(memmory), network);
    let maxSteps = 300;

    while (!next[0]) {
      maxSteps--;
      if(maxSteps <= 0) {
        break;
      }

      next = is_network_stable(next[1], network);
    }

    const result = Array.from(next[1] as Uint8Array);
    memmory[index] = prevValue as number;

    if(result.join('') !== memmoryString) {
      const key = drawPattern(memmory, 7);
      let consfusionsList = confusions[drawPattern(memmory, 7)];

      if(!consfusionsList) {
        confusions[key] = [];
        consfusionsList = confusions[key];
      }

      consfusionsList.push({
        index,
        treatedAs: drawPattern(result, 7)
      })
    }
  }
}

  return Object.keys(confusions).length/totalPeternsReviewed
}

function drawPattern(pattern: number[], width: number, fill = "█", empty = " ") {
  const height = Math.ceil(pattern.length / width);
  let output = "";

  for (let y = 0; y < height; y++) {
    const row = pattern.slice(y * width, (y + 1) * width);
    output += row.map(cell => (cell ? fill : empty)).join("") + "\n";
  }

  return output
}

const currentStack: number[][] = [];

for (const memm of memmroies) {
  currentStack.push(memm);
  console.log(calculateConfusions(currentStack));
}
// Object.entries(confusions).forEach(entry => {
//   const [key, confusions] = entry;
//
//   const mostConfusedWith = Object.entries(confusions.reduce<Record<string, number>>((acc, conf) => {
//     acc[conf.treatedAs] = (acc[conf.treatedAs] || 0) + 1;
//     return acc;
//   }, {})).reduce<{count: number, pattern: string} | null>( (acc, entry) => {
//       const [pattern, count] = entry;
//
//       if(!acc) {
//         return {count, pattern};
//       }
//
//       if(acc.count > count) {
//         return acc;
//       }
//
//       return {count, pattern};
//     }, null);
// })
