export const config = { path: "/*", preferStatic: true };

import worker from "../../src/worker.mjs";

export default worker.fetch;
