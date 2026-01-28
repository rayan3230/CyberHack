import SocialSearchSimulation from './SocialSearchSimulation';

export const room02Config = {
  story: "A high-profile target, Markus Thorne, is suspected of leaking system architecture details. Your mission is to use 'SocialGraph' to find his digital footprint and uncover where he's hosting his migration logs.",
  tasks: [
    { id: 1, title: "Locate Markus Thorne's profile", completed: false },
    { id: 2, title: "Identify the internal blog URL mentioned in his bio", completed: false },
    { id: 3, title: "Analyze posts to find the backup directory", completed: false }
  ],
  flag: "SHADOW_FLAG{0S1NT_PR0F1L3_FOUND_2026}",
  env: {
    "/home/guest/osint_targets.txt": "Target: Markus Thorne\nCompany: Apex Systems\nGoal: Find internal hostnames.",
    "notes/search_logic.md": "Use keywords like 'Thorne', 'Apex', or 'Lead Developer' in the search engine tab."
  },
  hints: [
    "Search for 'Markus' or 'Thorne' in the SocialGraph tab.",
    "Look at the 'Biography' section once you find the profile.",
    "Read his recent posts carefully; he mentions a specific directory: /admin/backups."
  ],
  component: SocialSearchSimulation,
  componentName: "SocialGraph OSINT"
};
