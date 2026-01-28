import ApexApiSimulation from './ApexApiSimulation';

export const room10Config = {
  story: "Apex Systems is the target. Their public portal is impenetrable, but rumors suggest their Internal API Console (v2.4) is exposed to the local network. Your mission: find a way to manipulate the API via the dev environments to export the core system flag.",
  tasks: [
    { id: 1, title: "Find the development API key in dev_notes.md", completed: false },
    { id: 2, title: "Use 'curl' with the X-API-KEY header to request a JWT token", completed: false },
    { id: 3, title: "Inject the JWT token into the browser's 'auth_token' cookie", completed: false },
    { id: 4, title: "Enable debug_mode and trigger the /system/export API", completed: false }
  ],
  flag: "SHADOW_FLAG{AP1_BR3ACH_M4ST3R_C0RP}",
  env: {
    "/etc/hosts": "127.0.0.1 localhost\n10.0.4.22 api.apex-corp.internal",
    "/home/guest/dev_notes.md": "# Internal Dev Notes\n\n- API Gateway: api.apex-corp.internal\n- Use endpoint: /v1/auth\n- Required header: X-API-KEY (Current: KEY_APX_2026_DEV)\n- Auth bypass: Once you get the JWT token, set it in the browser's cookie manager.",
    "/var/log/nginx/access.log": "10.0.0.1 - - [28/Jan/2026:20:11:01] \"GET /api/v1/user/profile HTTP/1.1\" 403"
  },
  hints: [
    "Run 'cat dev_notes.md' to find the API key.",
    "Try: curl -H \"X-API-KEY: KEY_APX_2026_DEV\" api.apex-corp.internal/v1/auth",
    "Go to the 'Dev Tools' tab in the portal and paste the token into the 'auth_token' cookie.",
    "Switch to 'API Docs', toggle 'debug_mode' in Dev Tools, and run /system/export."
  ],
  component: ApexApiSimulation,
  componentName: "Apex Corporate Portal"
};
