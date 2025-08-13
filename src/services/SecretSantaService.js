import { shuffleArray } from "../utils/shuffle.js";
import AppError from "../errors/AppError.js";

export default class SecretSantaService {
  constructor(employees, previousAssignments) {
    this.employees = employees;
    this.previousAssignments = previousAssignments;
  }

  generateAssignments() {
    const givers = [...this.employees];
    const receivers = [...this.employees];
    const prevMap = {};

    this.previousAssignments.forEach((a) => {
      prevMap[a.Employee_EmailID] = a.Secret_Child_EmailID;
    });

    let attempts = 0;
    while (true) {
      let shuffled = shuffleArray(receivers);
      let valid = true;

      for (let i = 0; i < givers.length; i++) {
        if (
          givers[i].Employee_EmailID === shuffled[i].Employee_EmailID ||
          prevMap[givers[i].Employee_EmailID] === shuffled[i].Employee_EmailID
        ) {
          valid = false;
          break;
        }
      }

      if (valid) {
        return givers.map((giver, idx) => ({
          Employee_Name: giver.Employee_Name,
          Employee_EmailID: giver.Employee_EmailID,
          Secret_Child_Name: shuffled[idx].Employee_Name,
          Secret_Child_EmailID: shuffled[idx].Employee_EmailID,
        }));
      }

      attempts++;
      if (attempts > 1000) {
        throw new AppError("Unable to generate valid assignments after many attempts", 500);
      }
    }
  }
}
