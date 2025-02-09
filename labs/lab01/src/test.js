const arr = [
    (async () => {
        const res = await new Promise(resolve => setTimeout(() => console.log("Promise1"), 500));
        return "xd"
    })(),
    (async () => {
        const res = await new Promise(resolve => setTimeout(() => console.log("Promise2"), 2000));
        return "xd"
    })()
]

Promise.all(arr)
console.log(arr);

async function example() {
    return "xd";
  }
  
const result = example();
example().then(res => console.log(res)) // xd
console.log(result); // Promise { xd }