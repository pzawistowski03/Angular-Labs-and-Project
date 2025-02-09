const processData = (arr) => {
    return arr.reduce((acc, curr) => {
        return {
            activeSum: acc.activeSum + (curr.active ? curr.value : 0),
            names: [...acc.names, curr.name.split('').reverse().join('')],
            maxId: (acc.maxId < curr.id ? curr.id : acc.maxId),
            nameSum: acc.nameSum + (curr.name.length > 3 ? curr.value : 0)
        }
    }, {
        activeSum: 0,
        names: [],
        maxId: 0,
        nameSum: 0
    })
}


const obj1 = {
    id: 5,
    name: "mariusz pudzianowski",
    value: 50,
    active: true
}

const obj2 = {
    id: 2,
    name: "adam małysz",
    value: 135,
    active: false
}

const obj3 = {
    id: 8,
    name: "skibidi rizzler",
    value: 9,
    active: false
}

const obj4 = {
    id: 1,
    name: "robert kubica",
    value: 10000,
    active: true
}

console.log(processData([obj1, obj2, obj3, obj4]))