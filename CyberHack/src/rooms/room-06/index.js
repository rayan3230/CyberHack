import ForensicsSimulation from './ForensicsSimulation';

export const room06Config = {
  story: "A disk image recovered from a suspect's laptop contains hidden signals. Your task is to use forensic tools to locate and decode a secret message hidden in the raw bytes.",
  tasks: [
    { id: 1, title: "Locate the 'evidence.raw' file in the explorer", completed: false },
    { id: 2, title: "Identify a suspicious base64 string using the Hex Viewer", completed: false },
    { id: 3, title: "Decode the string to reveal the hidden flag", completed: false }
  ],
  flag: "SHADOW_FLAG{STEGO_H0XEN_DANGER}",
  env: {
    "stolen_data.b64": "U0hBRE9XX0ZMQUd7U1RFR09fSDBYRU5fREFOR0VSfQ==",
    "readme.txt": "The data is base64 encoded. Use 'base64 -d' logic (simulated in cat)."
  },
  hints: [
    "Check the 'Hex Viewer' for the 'evidence.raw' file.",
    "Look at the very end of the sector data in the Hex Viewer.",
    "Once you find the base64 string, use the 'Base64 Tool' to decode it."
  ],
  component: ForensicsSimulation,
  componentName: "Forensic Analysis Lab"
};
