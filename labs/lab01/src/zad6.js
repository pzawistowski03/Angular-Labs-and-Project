class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    getDetails() {
        return {
            name: this.name,
            email: this.email,
        }
    }
}

class Admin extends User {
    constructor(name, email, permission) {
        super(name, email);
        this.permission = permission;
    }

    getDetails() {
        const userDetails = super.getDetails()
        return {
            ...userDetails,
            permission: this.permission
        }
    }
}

class Guset extends User {
    constructor(name, email) {
        super(name,email)
    }

    getDetails() {
        return [this.name, this.email]
    }
}

const printUserDetails = (user) => {
    const details = user.getDetails();
    console.log(details);
}

const user1 = new User("example1", "example@fkdso.pl")
const admin1 = new Admin("admin", "admin@drso.psds", "banning")
const guest1 = new Guset("guest", "guest@dfs.pl")

printUserDetails(user1)
printUserDetails(admin1)
printUserDetails(guest1)