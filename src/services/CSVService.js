import fs from "fs";
import csvParser from "csv-parser";
import { createObjectCsvWriter } from "csv-writer";
import AppError from "../errors/AppError.js";

export default class CSVService {
  static readCSV(filePath) {
    return new Promise((resolve, reject) => {
      if (!fs.existsSync(filePath)) {
        return reject(new AppError(`File not found: ${filePath}`, 400));
      }
      const rows = [];
      fs.createReadStream(filePath)
        .pipe(csvParser())
        .on("data", (data) => rows.push(data))
        .on("end", () => resolve(rows))
        .on("error", (err) => reject(new AppError(err.message, 500)));
    });
  }

  static async writeCSV(data, filePath) {
    if (!Array.isArray(data) || data.length === 0) {
      throw new AppError("No data to write", 400);
    }
    const csvWriter = createObjectCsvWriter({
      path: filePath,
      header: [
        { id: "Employee_Name", title: "Employee_Name" },
        { id: "Employee_EmailID", title: "Employee_EmailID" },
        { id: "Secret_Child_Name", title: "Secret_Child_Name" },
        { id: "Secret_Child_EmailID", title: "Secret_Child_EmailID" },
      ],
    });
    await csvWriter.writeRecords(data);
  }
}
