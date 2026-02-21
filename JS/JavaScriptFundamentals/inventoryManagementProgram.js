let inventory = [
    {   name: 'corn',
        quantity: 3
    },
    {
        name: 'coffee',
        quantity: 2
    }
];

const findProductIndex = productName => {
    let index = -1;
    for (let i = 0; i <= inventory.length - 1; i++) {
        if (inventory[i]['name'] === productName.toLowerCase())
            index = i;
    }
    return index;
}

const addProduct = product => {
    let productName = product['name'].toLowerCase();
    let prodInd = findProductIndex(productName);
    if (prodInd === -1) {
        inventory.push(product);
        inventory[inventory.length-1]['name'] = inventory[inventory.length-1]['name'].toLowerCase();
        console.log(`${productName} added to inventory`)
    }
    else {
        inventory[prodInd]['quantity'] += product['quantity'];
        console.log(`${productName} quantity updated`);
    }
}

const removeProduct = (productName, quantity) => {
    productName = productName.toLowerCase();
    let prodInd = findProductIndex(productName);

    if (inventory.includes(inventory[prodInd])) {
        let productQuantity = quantity;

        if (productQuantity < inventory[prodInd]['quantity']) {
            inventory[prodInd]['quantity'] -= productQuantity;
            console.log(`Remaining ${productName} pieces: ${inventory[prodInd]['quantity']}`);
        }
        else if (productQuantity === inventory[prodInd]['quantity']) {
            inventory.splice(prodInd, 1);
        }
        else {
            console.log(`Not enough ${productName} available, remaining pieces: ${inventory[prodInd]['quantity']}`);
        }
    }
    else
        console.log(`${productName} not found`);
}

console.log(findProductIndex("flour"));
addProduct({name: "FLOUR", quantity: 5});
addProduct({name: 'soap', quantity: 3});
removeProduct("FLOUR", 5);
console.log(inventory);