# EPMS ERD (MongoDB-oriented)

```mermaid
erDiagram
  DEPARTMENT ||--o{ EMPLOYEE : has
  DEPARTMENT ||--o{ SALARY : applies_to
  EMPLOYEE ||--o{ SALARY : receives

  DEPARTMENT {
    ObjectId _id PK
    string departmentCode UK
    string departmentName
    number grossSalary
    number totalDeduction
  }

  EMPLOYEE {
    ObjectId _id PK
    string employeeNumber UK
    string firstName
    string lastName
    string position
    string address
    string telephone
    string gender
    date hiredDate
    ObjectId department FK
  }

  SALARY {
    ObjectId _id PK
    ObjectId employee FK
    ObjectId department FK
    number grossSalary
    number totalDeduction
    number netSalary
    string month
  }
```

Notes:
- `netSalary = grossSalary - totalDeduction`
- Unique index on `Salary(employee, month)` prevents duplicate monthly payroll entries.
