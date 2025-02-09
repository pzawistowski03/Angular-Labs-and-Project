function validateObject<T>(obj: T, schema: { [key: string]: string}): boolean {
    if (typeof obj !== "object") return false;
    for(const key in schema) {
        if (typeof (obj as any)[key] != schema[key] ) {
            return false
        }
    }
    return true
}


const obj11 = {
    name: "Test",
    age: 17,
    isActive: true
}

const schema = {
    name: "string",
    age: "number",
    isActive: "boolean"
}

console.log(validateObject(obj11, schema));


console.log(typeof schema)