"use strict";
function getProductSummary(product) {
    let result = "";
    result += `name: ${product.id}, price: ${product.price}$\n`;
    if ("fileSizeMB" in product) {
        result += `fileSize: ${product.fileSizeMB}MB, Link: ${product.downloadLink}`;
        return result;
    }
    result += `weight: ${product.weightKg}Kg, height: ${product.dimensions.height}, width: ${product.dimensions.width}`;
    return result;
}
const product1 = {
    id: 1,
    name: "Produkt1",
    price: 500,
    fileSizeMB: 50,
    downloadLink: "google.com"
};
const product2 = {
    id: 2,
    name: "Produkt2",
    price: 300,
    weightKg: 30,
    dimensions: {
        height: 50,
        width: 50
    }
};
console.log(getProductSummary(product1));
console.log("-------");
console.log(getProductSummary(product2));
