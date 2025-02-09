const arr1 = [
    { product: 'A', region: 'North', sales: 100 },
    { product: 'A', region: 'South', sales: 150 },
    { product: 'B', region: 'North', sales: 200 },
    { product: 'B', region: 'South', sales: 250 },
    { product: 'C', region: 'North', sales: 300 },
    { product: 'A', region: 'East', sales: 120 },
    { product: 'A', region: 'East', sales: 100 },
]


const uniqueProducts = (arr) => {
    const regions = findRegions(arr);
    const products = Object.values(arr.reduce((acc, curr) => {
        if(!acc[curr.product]) {
            acc[curr.product] = [curr]
        } else if (!acc[curr.product].some(item => item.region === curr.region)) {
            acc[curr.product].push(curr)
        }
        return acc
    }, {}))
    const result = products.filter(arr => arr.length === regions.length)
    return result
}


const findRegions = (products) => {
    return [...new Set(products.map(obj => obj.region))]
}

const sumSalesByRegion = (arr) => {
    return arr.reduce((acc, item) => {
      if (!acc[item.product]) {
        acc[item.product] = 0; // jeśli region jeszcze nie istnieje, ustaw 0
      }
      acc[item.product] += item.sales; // zsumuj sales dla danego regionu
      return acc;
    }, {});
}

const zad3 = (obj) => {
    const arr = Object.entries(obj);
    return arr.reduce((acc, curr) => {
        return [...acc, {
            [curr[0]]: curr[1]
        }];
    }, []);
}

const sortUniqueProducts = (products) => {
    return products.flat().sort((a,b) => b.sales - a.sales)
}





const unique = uniqueProducts(arr1) // pierwszy podpunkt
const arr = sumSalesByRegion(arr1) // drugi
zad3(arr) // trzeci / Mój głowa nie umie poprawnie przetworzyć tego zadania :(
const sortedArr = sortUniqueProducts(unique); // czwarty
