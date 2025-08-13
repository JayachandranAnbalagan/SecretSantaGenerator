import CSVService from "../services/CSVService.js";
import SecretSantaService from "../services/SecretSantaService.js";
import { CONFIG } from "../config.js";

export async function generateSecretSanta(req, res, next) {
  try {
    const employees = await CSVService.readCSV(CONFIG.EMPLOYEES_FILE);
    const previousAssignments = await CSVService.readCSV(CONFIG.PREVIOUS_ASSIGNMENTS_FILE);

    const service = new SecretSantaService(employees, previousAssignments);
    const newAssignments = service.generateAssignments();

    await CSVService.writeCSV(newAssignments, CONFIG.OUTPUT_FILE);

    res.json({
      message: "New assignments generated successfully",
      file: CONFIG.OUTPUT_FILE,
    });
  } catch (err) {
    next(err);
  }
}
