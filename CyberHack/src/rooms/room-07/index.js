import XSSSimulation from './XSSSimulation';

export const room07Config = {
  story: "Apex Systems' internal forum is vulnerable to Stored Cross-Site Scripting (XSS). An admin regularly checks the forum. Your goal is to inject a script that steals the admin's session cookie and sends it to your callback listener.",
  tasks: [
    { id: 1, title: "Test the forum for XSS vulnerabilities using alert(1)", completed: false },
    { id: 2, title: "Switch to the 'Attacker Log' tab to monitor for incoming data", completed: false },
    { id: 3, title: "Inject a script to exfiltrate 'document.cookie' and capture the flag", completed: false }
  ],
  flag: "SHADOW_FLAG{SCR1PT_K1DD1E_XSS_GOD}",
  env: {
    "web_root/comments.php": "<?php echo '<div class=\"comment\">' . $_GET['comment'] . '</div>'; ?>",
    "vuln_report.txt": "Reflected XSS found in comment parameter. Stored XSS suspected."
  },
  hints: [
    "A standard cookie-stealing payload looks like: <script>fetch('/?c=' + document.cookie)</script>",
    "Use the 'Clear' button to reset the forum if things get messy.",
    "The flag will appear in your 'Attacker Log' once the admin (simulated) visits the page."
  ],
  component: XSSSimulation,
  componentName: "Vulnerable Forum"
};
