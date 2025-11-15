// sohaib.zouambia@codelabsacademy.com

// ---> Task 1

const date1 = "2023-10-05 14:30:45";
const date2 = "2023-10-10 10:15:30";

const calculateDateDifference = (date1, date2 ) => {
    date1 = Date.parse(date1);
    date2 = Date.parse(date2);

    const difference = date2 - date1;
    const days = Math.floor(difference / 86400000);
    const remainder = difference % 86400000;
    const hours = Math.floor(remainder / 3600000);
    const minutes = new Date(difference).getMinutes();

    console.log(`${days} days, ${hours} hours, ${minutes} minutes`);

};

// calculateDateDifference(date1, date2);


// ---> Task 2

const validateProductSKU = (id) => {
    const pattern = new RegExp(/^[A-Z]{3}-\d{6}/);
    console.log(pattern.test(id));
};

// validateProductSKU("ABC-123456");

// ---> Task 3
const callback = (id, date) => {
    console.log(`Your payment for order: ${id} has been processed.`)
    console.log(`It has been shipped on ${date}`)
}

const processOrder = (id, func, delay) => {
    const date = new Date();
    console.log(`Order: ${id}`);
    console.log(`Date: ${date}`);
    setTimeout(() => {
        func(id, date)
    }, delay);
}
// processOrder("ABC-123456", callback, 2000)

// ---> Task 4
const stock = (obj) => {
    const date = new Date()
    console.log(obj)
    console.log(`Date: ${date}`)
}

const monitorInventory = (id, func, delay) => {
    let stockObj = {
        stockId: id,
        stockAmount: 10
    }
    setInterval(() => {
        func(stockObj);
        stockObj.stockAmount -= 1
    }, delay);
};

// monitorInventory("ABC-123456", stock, 3000);

//---> Part 5 

const restockProduct = (id, delay) => {
    const canRestock = true
    const promise = new Promise((resolve, reject) => {
        setTimeout(() => {
            if ( canRestock ) {
                resolve(`We can restock item: ${id}`)
            } else {
                reject(new Error(`We can not restock item: ${id}`))
            };
        }, delay)
    });
    return promise;
}

// restockProduct("ABC-123456", 3000)
//     .then(message => console.log(message))
//     .catch(err => console.log(err));

const asyncfunc = async () => {
    try {
        const message = await restockProduct("ABC-123456", 5000);
        console.log(message);
    } catch (err) {
        console.log(err)
    }
    
}

// asyncfunc()

// ---> Part 6 

const fetchAPI = () => {
    fetch('https://fakestoreapi.com/products')
     .then(response => response.json())
     .then(data => {
         const resultPrice = data.filter((item) => item.price >= 10 && item.price <= 50)
         const resultElectronics = data.filter((item) => item.category === "electronics")
         console.log(resultPrice)
         console.log(resultElectronics)
     }) 
}
fetchAPI()


// ---> part 7

let products = [];

const part7 = (products) => {
    let total = products.length;
    if ( total === 0 ) {
        console.log("No products")
        return
    }
    let start = 0;
    const totalPrice = products.reduce((acc, cur) => acc + cur.price, start);
    const average = Math.floor(totalPrice / total);
    const sorted = products.toSorted((a, b) => a.price - b.price);




    console.log(`Total products: ${total}`)
    console.log(`Average price: ${average}`)
    console.log(`Cheapest item: ${sorted[0].title}`)
    console.log(`Expensive item: ${sorted[sorted.length - 1].title}`)

}

const fetchAPI2 = async (func) => {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        const data = await response.json(); 
        products = data;
    } catch {
        console.error("Cannot fetch API");
    }
    func(products);
};

fetchAPI2(part7);







