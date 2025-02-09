const transformData = (orders, transformFunc) => {
    return orders
      .filter(order => order.status === 'completed')
      .map(order => transformFunc(order))            
      .reduce((acc, curr) => acc + curr.amount, 0)
};

const exampleTranformFunc = (order) => {
    return {
        ...order,
        amount: order.amount * 2
    }
}

const obj1 = {
    id: 1,
    amount: 50,
    status: "pending"
}
const obj2 = {
    id: 2,
    amount: 70,
    status: "completed"
}
const obj3 = {
    id: 3,
    amount: 90,
    status: "canceled"
}

console.log(transformData([obj1,obj2,obj3], exampleTranformFunc))