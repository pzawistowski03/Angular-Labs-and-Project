function processData(
    name: string, 
    age: number, 
    isActive: boolean, 
    scores: number[], 
    status: 'active' | 'inactive'
):void {
    console.log(`Name: ${name}, Status: ${status}`);
    age >= 18 ? console.log("Adult") : console.log("Minor");
    const sum: number = scores.reduce((acc, curr) => {
        return acc+curr;
    }, 0)
    const average: number = sum / scores.length; 
    console.log(`Average Score: ${average}`);
}

processData("Kubica", 45, true, [5,3,4,5,5], 'active')

