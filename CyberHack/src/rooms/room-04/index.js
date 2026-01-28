import SQLInjectionSimulation from './SQLInjectionSimulation';

export const room04Config = {
  story: "The bank's internal 'Query Tool' is vulnerable to Union-based SQL Injection. By manipulating the input ID, you can trick the database into revealing its version and hidden administrative flags.",
  tasks: [
    { id: 1, title: "Test the tool with a valid ID (1, 2, or 3)", completed: false },
    { id: 2, title: "Try a simple tautology (' or '1'='1) to dump all users", completed: false },
    { id: 3, title: "Use a UNION SELECT payload to reveal hidden DB info", completed: false }
  ],
  flag: "SHADOW_FLAG{SQL1_M4ST3R_V4ULT}",
  env: {
    "db_schema.sql": "CREATE TABLE users (id INT, name VARCHAR, balance VARCHAR, private_note VARCHAR);\n-- Admin account is ID 1",
    "notes/dev.txt": "Todo: Sanitize the query tool. It currently uses raw string concatenation for the WHERE clause."
  },
  hints: [
    "Try inputting: 1' or '1'='1",
    "A Union payload like: 1' union select 1,2,3,4-- might reveal hidden data.",
    "The flag is returned as a part of the Union query result."
  ],
  component: SQLInjectionSimulation,
  componentName: "SQL Database Portal"
};
