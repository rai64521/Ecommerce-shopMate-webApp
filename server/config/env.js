// import dotenv from "dotenv";
// import path from "node:path";
// import { fileURLToPath } from "node:url";

// const currentDir = path.dirname(fileURLToPath(import.meta.url));
// dotenv.config({ path: path.resolve(currentDir, "config.env") });



import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
  path: path.join(__dirname, "config.env"),
});