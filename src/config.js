import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const CONFIG = {
//   EMPLOYEES_FILE: path.join(__dirname, "../employees.csv"),
//   PREVIOUS_ASSIGNMENTS_FILE: path.join(__dirname, "../previous_assignments.csv"),
  EMPLOYEES_FILE: path.join(__dirname, "../Employee-List.csv"),
  PREVIOUS_ASSIGNMENTS_FILE: path.join(__dirname, "../Secret-Santa-Game-Result-2023.csv"),
  OUTPUT_FILE: path.join(__dirname, "../new_assignments.csv"),
};
