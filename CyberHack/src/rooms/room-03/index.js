import BankSimulation from './BankSimulation';

export const room03Config = {
  story: "The National Cyber Bank's new employee portal is live. You've heard rumors that a developer left a backdoor or some sensitive information in the public-facing 'Management Memo'. Your objective is to infiltrate the Admin Dashboard and secure the master vault flag.",
  tasks: [
    { id: 1, title: "Locate and investigate the site headers (curl -I)", completed: false },
    { id: 2, title: "Find the Staff Memo credentials", completed: false },
    { id: 3, title: "Login to the Admin Dashboard", completed: false }
  ],
  flag: "SHADOW_FLAG{B4NK_V4ULT_BR34CHED}",
  env: {
    "/var/www/bank/memo.php": "INTERNAL MEMO: \nDevs, the temporary admin password for the portal is 'Admin2026!'. \nPlease change this before we go live! - Chief Architect",
    "/var/www/bank/admin_login.php": "Form: user/pass",
    "notes/hints.txt": "Sometimes developers hide links in the page footer or comments."
  },
  hints: [
    "Start by investigating the site headers using 'curl -I bank-portal.local' in the terminal.",
    "Look for a 'Staff Memo' link in the Bank Portal to find credentials.",
    "Use the credentials found in the memo to log in to the admin panel."
  ],
  component: BankSimulation,
  componentName: "Bank Portal (Live)"
};
