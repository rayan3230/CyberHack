import PhishingSimulation from './PhishingSimulation';

export const room09Config = {
  story: "Humans are often the weakest link in security. An employee at Apex Systems reported a suspicious email. Your job is to analyze the email metadata and determine if it's a phishing attempt.",
  tasks: [
    { id: 1, title: "Examine the 'Sender' email address for domain spoofing", completed: false },
    { id: 2, title: "Analyze the email body for psychological triggers", completed: false },
    { id: 3, title: "Report the correct phishing email to secure the flag", completed: false }
  ],
  flag: "SHADOW_FLAG{HUM4N_F1R3W4LL_PRO}",
  env: {
    "/home/guest/security_policy.pdf": "Section 4.1: Internal emails MUST come from @apex-corp.internal.",
    "notes/phishing_tips.txt": "1. Check for urgency.\n2. Verify the URL (hover before clicking).\n3. Look for generic greetings."
  },
  hints: [
    "Check if the sender's domain matches the corporate policy.",
    "Is there a sense of 'urgency' designed to make the user panic?",
    "Use the 'Analyze Metadata' button in the email portal for help."
  ],
  component: PhishingSimulation,
  componentName: "Email Security Portal"
};
