import AuthBypassSimulation from './AuthBypassSimulation';

export const room05Config = {
  story: "Apex Systems uses a legacy SSO portal that trusts client-side storage for role verification. Your objective is to bypass the login by escalating your privileges in the browser's storage inspector.",
  tasks: [
    { id: 1, title: "Open the 'Storage Inspector' tab", completed: false },
    { id: 2, title: "Modify the 'user_role' cookie to 'admin'", completed: false },
    { id: 3, title: "Authenticate through the web browser to retrieve the flag", completed: false }
  ],
  flag: "SHADOW_FLAG{IDOR_AND_CO0KIE_MONSTER}",
  env: {
    "etc/nginx/sites-available/default": "location /admin {\n  if ($cookie_role != 'admin') {\n    return 403;\n  }\n}",
    "web_root/admin.php": "<?php if($_COOKIE['user_role'] == 'admin') { echo 'SHADOW_FLAG{IDOR_AND_CO0KIE_MONSTER}'; } ?>",
    "web_root/index.php": "Welcome guest! Cookies: role=guest"
  },
  hints: [
    "Navigate to the 'Storage Inspector' tab to see active session data.",
    "The application checks the 'user_role' value directly. Most users are 'guest'.",
    "Once the cookie is changed, go back to the browser and click 'Authenticate'."
  ],
  component: AuthBypassSimulation,
  componentName: "SSO Admin Portal"
};
