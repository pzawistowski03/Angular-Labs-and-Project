"use strict";
function processData(name, age, isActive, scores, status) {
    console.log(`Name: ${name}, Status: ${status}`);
    age >= 18 ? console.log("Adult") : console.log("Minor");
    const sum = scores.reduce((acc, curr) => {
        return acc + curr;
    }, 0);
    const average = sum / scores.length;
    console.log(`Average Score: ${average}`);
}
processData("Kubica", 45, true, [5, 3, 4, 5, 5], 'active');
