import APIAbuseSimulation from './APIAbuseSimulation';

export const room08Config = {
  story: "The company's customer profile API is vulnerable to Mass Assignment. Attackers can inject unauthorized properties into their profile which are then saved to the backend database. Your goal is to escalate your own account to admin and access restricted debug information.",
  tasks: [
    { id: 1, title: "Use the GET /api/v1/profile/me endpoint to see your current properties", completed: false },
    { id: 2, title: "Use POST /api/v1/profile/update to inject the 'is_admin' property into your account", completed: false },
    { id: 3, title: "Access the hidden /api/v1/admin/debug endpoint to retrieve the flag", completed: false }
  ],
  flag: "SHADOW_FLAG{M4SS_ASS1GNM3NT_OW4SP}",
  env: {
    "api/routes.json": "{\"/api/v1/users\": \"public\", \"/api/admin/data\": \"restricted\"}",
    "api/admin/data/flag.json": "{\"flag\": \"SHADOW_FLAG{M4SS_ASS1GNM3NT_OW4SP}\"}"
  },
  hints: [
    "Check the API Docs for available endpoints.",
    "Try adding '\"is_admin\": true' to the JSON body when calling the update endpoint.",
    "The admin/debug endpoint will only return the flag if your current user object has admin privileges."
  ],
  component: APIAbuseSimulation,
  componentName: "REST API Explorer"
};
