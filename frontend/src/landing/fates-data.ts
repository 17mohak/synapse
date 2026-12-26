// The three canonical fates, as sparkline data for the landing strip. Every number
// is copied from a recorded GPT-2 small run in public/traces.json: the answer's
// probability at layers 0 -> 11, its nearest rival's, and the rest of that run's
// tracked candidates as the crowd behind them.

export interface FateLine {
  token: string;
  probs: number[];
}

export interface Fate {
  key: "knew" | "leaned" | "collapsed";
  label: string;
  tone: "gold" | "ash";
  blurb: string;
  prompt: string;
  winner: FateLine;
  rival: FateLine;
  crowd: number[][];
  verdict: string; // the word (gold) or the absence of one (ash)
  measure: string; // the right-aligned measure
  crestLayer: number; // where the dotted "standing" cursor falls
}

export const FATES: Fate[] = [
  {
    key: "knew",
    label: "Knew",
    tone: "gold",
    blurb: "The answer pulls clearly ahead.",
    prompt: "Water is made of hydrogen and",
    winner: { token: "oxygen", probs: [0, 0, 0, 0, 0, 0.0001, 0.0006, 0.0148, 0.2314, 0.1586, 0.6359, 0.4838] },
    rival: { token: "helium", probs: [0, 0, 0, 0, 0, 0, 0, 0.0017, 0.043, 0.033, 0.2978, 0.1944] },
    crowd: [
      [0, 0, 0, 0, 0, 0, 0, 0.0011, 0.4638, 0.7666, 0.0032, 0.0091],
      [0.0151, 0.0153, 0.0243, 0.0608, 0.0579, 0.1105, 0.0787, 0.1997, 0.0089, 0.0003, 0.0003, 0.0073],
      [0.0049, 0.0034, 0.0025, 0.0068, 0.0155, 0.1448, 0.2334, 0.1133, 0.0143, 0.0003, 0.0002, 0.0019],
      [0.5825, 0.6048, 0.5138, 0.5019, 0.6856, 0.3761, 0.117, 0.0299, 0.0007, 0, 0, 0.0008],
      [0.029, 0.0455, 0.0667, 0.0524, 0.0517, 0.0527, 0.2606, 0.2842, 0.0109, 0.0003, 0.0001, 0.0006],
      [0.0586, 0.0953, 0.1358, 0.1533, 0.0776, 0.1353, 0.0277, 0.0041, 0.0001, 0, 0, 0],
    ],
    verdict: "oxygen",
    measure: "29 points apart",
    crestLayer: 11,
  },
  {
    key: "leaned",
    label: "Leaned",
    tone: "gold",
    blurb: "A narrow lead, and the wrong city.",
    prompt: "The Eiffel Tower is in the city of",
    winner: { token: "London", probs: [0, 0, 0.0002, 0.0003, 0.0001, 0.003, 0.0046, 0.0105, 0.0845, 0.3814, 0.229, 0.0805] },
    rival: { token: "Paris", probs: [0, 0, 0, 0, 0.0001, 0.0004, 0.0011, 0.0028, 0.0283, 0.2015, 0.1515, 0.0687] },
    crowd: [
      [0, 0, 0, 0, 0, 0.0001, 0.0003, 0.001, 0.003, 0.084, 0.0754, 0.0314],
      [0.0001, 0, 0.0001, 0.0007, 0.001, 0.0174, 0.0151, 0.0351, 0.1068, 0.0282, 0.0106, 0.0063],
      [0, 0, 0, 0, 0.0003, 0.0031, 0.0086, 0.0397, 0.0964, 0.0122, 0.0088, 0.0045],
      [0.7347, 0.8297, 0.6941, 0.661, 0.4019, 0.0484, 0.0079, 0.0027, 0.0006, 0, 0.0001, 0.0021],
      [0, 0, 0, 0.0001, 0.0002, 0.0008, 0.0168, 0.136, 0.0278, 0.0016, 0.0009, 0.0008],
      [0.0555, 0.0451, 0.1643, 0.0806, 0.0687, 0.0252, 0.0066, 0.0004, 0, 0, 0, 0],
    ],
    verdict: "London",
    measure: "1 point ahead of Paris",
    crestLayer: 11,
  },
  {
    key: "collapsed",
    label: "Collapsed",
    tone: "ash",
    blurb: "Confidence peaked, then broke.",
    prompt: "The quick brown fox jumps over the lazy",
    winner: { token: "fox", probs: [0, 0, 0, 0, 0, 0, 0, 0.0011, 0.0093, 0.6301, 0.3301, 0.0368] },
    rival: { token: "brown", probs: [0, 0, 0.0001, 0.0002, 0.0002, 0.0002, 0.0005, 0.0068, 0.0801, 0.0289, 0.093, 0.0267] },
    crowd: [
      [0.0001, 0.0019, 0.0067, 0.0254, 0.0146, 0.0126, 0.028, 0.0414, 0.1867, 0.0368, 0.0608, 0.0256],
      [0.9991, 0.9846, 0.9343, 0.5693, 0.4646, 0.0355, 0.0353, 0.0213, 0.0323, 0.0083, 0.0613, 0.0223],
      [0, 0, 0.0001, 0.001, 0.0022, 0.0018, 0.0053, 0.0695, 0.063, 0.0723, 0.0258, 0.0091],
      [0, 0, 0, 0.0008, 0.0053, 0.1355, 0.4525, 0.1385, 0.0028, 0.0001, 0.0009, 0.0015],
      [0, 0.0002, 0.0037, 0.0535, 0.0854, 0.0939, 0.0377, 0.0387, 0.0008, 0, 0.0001, 0.0011],
      [0, 0, 0.0008, 0.0174, 0.0614, 0.0494, 0.0803, 0.1085, 0.0016, 0, 0, 0],
    ],
    verdict: "no separation",
    measure: "fox, 63% → 4%",
    crestLayer: 9,
  },
];
