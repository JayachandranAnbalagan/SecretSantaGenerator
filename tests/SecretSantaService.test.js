import SecretSantaService from "../src/services/SecretSantaService.js";

describe("SecretSantaService", () => {
  const employees = [
    { Employee_Name: "Alice", Employee_EmailID: "alice@example.com" },
    { Employee_Name: "Bob", Employee_EmailID: "bob@example.com" },
    { Employee_Name: "Charlie", Employee_EmailID: "charlie@example.com" },
  ];

  const prevAssignments = [
    {
      Employee_Name: "Alice",
      Employee_EmailID: "alice@example.com",
      Secret_Child_Name: "Bob",
      Secret_Child_EmailID: "bob@example.com",
    },
    {
      Employee_Name: "Bob",
      Employee_EmailID: "bob@example.com",
      Secret_Child_Name: "Charlie",
      Secret_Child_EmailID: "charlie@example.com",
    },
    {
      Employee_Name: "Charlie",
      Employee_EmailID: "charlie@example.com",
      Secret_Child_Name: "Alice",
      Secret_Child_EmailID: "alice@example.com",
    },
  ];

  it("should generate valid assignments", () => {
    const service = new SecretSantaService(employees, prevAssignments);
    const result = service.generateAssignments();

    // 1️⃣ Check that assignments length matches number of employees
    expect(result.length).toBe(employees.length);

    // 2️⃣ Check no one is assigned to themselves
    result.forEach((assignment) => {
      expect(assignment.Employee_EmailID).not.toBe(assignment.Secret_Child_EmailID);
    });

    // 3️⃣ Check no one gets the same child as last year
    result.forEach((assignment) => {
      const prevAssignment = prevAssignments.find(
        (prev) => prev.Employee_EmailID === assignment.Employee_EmailID
      );
      if (prevAssignment) {
        expect(assignment.Secret_Child_EmailID).not.toBe(
          prevAssignment.Secret_Child_EmailID
        );
      }
    });

    // 4️⃣ Ensure all Secret Child emails are unique (no duplicate children)
    const childrenEmails = result.map(a => a.Secret_Child_EmailID);
    const uniqueChildrenEmails = [...new Set(childrenEmails)];
    expect(uniqueChildrenEmails.length).toBe(childrenEmails.length);
  });
});
