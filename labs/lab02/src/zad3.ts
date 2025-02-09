// class Employee {
//     constructor(private name: string, private salary: number) {
//         this.name = name,
//         this.salary = salary
//     }
// }

class Employee {
    private name: string;
    private salary: number;
    constructor(name: string, salary: number) {
        this.name = name,
        this.salary = salary
    }

    getDetails(): {name: string, salary: number} {
        return {name: this.name, salary: this.salary}
    }
}


class Manager extends Employee {
    public department: string;
    constructor(name: string, salary: number, department: string) {
        super(name, salary);
        this.department = department;
    }

    getDetails(): { name: string; salary: number; department: string } {
        return {
            ...super.getDetails(),
            department: this.department
        }
    }
}

class Developer extends Employee {
    public programmingLanguages: string[];
    constructor(name: string, salary: number, programmingLanguages: string[]) {
        super(name,salary)
        this.programmingLanguages = programmingLanguages
    }

    getDetails(): { name: string; salary: number; programmingLanguages: string[] } {
        return {
            ...super.getDetails(),
            programmingLanguages: this.programmingLanguages
        }
    }
}

function printEmployeeDetails(obj: Employee): void {
    console.log(obj.getDetails());
    
}

const obj1: Employee = new Employee("Messi", 50);
const obj2: Manager = new Manager("Kubica", 5000, "department");
const obj3: Developer = new Developer("Pudzian", 50000, ["Polska gurom", "to by nic nie dało"])

printEmployeeDetails(obj1)
printEmployeeDetails(obj2)
printEmployeeDetails(obj3)