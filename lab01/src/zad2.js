const arr1 = [
    { product: 'A', region: 'North', sales: 100 },
    { product: 'A', region: 'South', sales: 150 },
    { product: 'B', region: 'North', sales: 200 },
    { product: 'B', region: 'South', sales: 250 },
    { product: 'C', region: 'North', sales: 300 },
    { product: 'A', region: 'East', sales: 120 },
]


const salesResult = (arr) => {
    const regions = findRegions(arr);
    const products = arr.reduce((acc, curr) => {

    }, {})


}


const findRegions = (products) => {
    return [...new Set(products.map(obj => obj.regions))]
}

const findUniqueProducts = (products, regions) => {
    const res = products.reduce((acc, curr) => {
        if (!acc.find(curr.region)) {
            acc.push(curr)
        }
        return acc
    }, [])

    return regions.length() != res.length() ? [] : res
}

