"use strict";
// class Employee {
//     constructor(private name: string, private salary: number) {
//         this.name = name,
//         this.salary = salary
//     }
// }
class Employee {
    constructor(name, salary) {
        this.name = name,
            this.salary = salary;
    }
    getDetails() {
        return { name: this.name, salary: this.salary };
    }
}
class Manager extends Employee {
    constructor(name, salary, department) {
        super(name, salary);
        this.department = department;
    }
    getDetails() {
        return Object.assign(Object.assign({}, super.getDetails()), { department: this.department });
    }
}
class Developer extends Employee {
    constructor(name, salary, programmingLanguages) {
        super(name, salary);
        this.programmingLanguages = programmingLanguages;
    }
    getDetails() {
        return Object.assign(Object.assign({}, super.getDetails()), { programmingLanguages: this.programmingLanguages });
    }
}
function printEmployeeDetails(obj) {
    console.log(obj.getDetails());
}
const obj1 = new Employee("Messi", 50);
const obj2 = new Manager("Kubica", 5000, "department");
const obj3 = new Developer("Pudzian", 50000, ["Polska gurom", "to by nic nie dało"]);
printEmployeeDetails(obj1);
printEmployeeDetails(obj2);
printEmployeeDetails(obj3);
