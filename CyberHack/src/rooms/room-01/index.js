import LinuxLabSimulation from './LinuxLabSimulation';

export const room01Config = {
  story: "Welcome to the Linux Bootcamp. You've been assigned as a junior security auditor. Your supervisor left some notes in the home directory. Your goal is to find the hidden 'flag.txt' file.",
  tasks: [
    { id: 1, title: "Login and list files using 'ls'", completed: false },
    { id: 2, title: "Find the hidden '.secret' directory with 'ls -la'", completed: false },
    { id: 3, title: "Read the 'flag.txt' file inside the hidden folder", completed: false }
  ],
  flag: "SHADOW_FLAG{LINUX_B00TCAMP_M4ST3R}",
  env: {
    "notes.txt": "Check the .secret directory for the flag.",
    ".secret/flag.txt": "SHADOW_FLAG{LINUX_B00TCAMP_M4ST3R}",
    "documents/readme.md": "Use 'ls -la' to find hidden folders."
  },
  hints: [
    "Use 'ls -la' to see hidden files.",
    "The '.secret' directory is not visible with a normal 'ls'.",
    "Navigate into folders using 'cd [folder_name]'."
  ],
  component: LinuxLabSimulation,
  componentName: "Linux Training Hub"
};
