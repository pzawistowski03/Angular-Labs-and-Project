const processQueue = async (tasks, maxConcurrent) => {
    const results = []
    let index = 0

    const workers = Array(maxConcurrent).fill(null).map(() => (async () => { 
        while (index < tasks.length) {
            const currentIndex = index; 
            index++ 
            const result = await tasks[currentIndex]() // czekanko
            results.push(result)
        }
    })())  // odpalam maxConcurrent "wątków", a nastepnie jak sie wykona to puszcza nastepne
    await Promise.all(workers)
 
    return results
}

const promise1 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promise1")
            resolve(1);
        }, 1000);
    });
};

const promise2 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promise2")
            resolve(2);
        }, 7000);
    });
};

const promise3 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promise3")
            resolve(3);
        }, 1000);
    });
};

const promise4 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promise4")
            resolve(4);
        }, 1000);
    });
};
const promise5 = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Promise5")
            resolve(5);
        }, 1000);
    });
};



const tasks = [
    promise1, promise2, promise3, promise4, promise5
];


processQueue(tasks, 3).then(results => {
    console.log(results);
});