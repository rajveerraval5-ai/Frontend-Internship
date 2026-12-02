
// 1. Product Array

let products = [
    {
        id: 1,
        name: "Laptop",
        price: 45000,
        quantity: 3,
        category: "Electronics"
    },
    {
        id: 2,
        name: "T-Shirt",
        price: 500,
        quantity: 10,
        category: "Clothing"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        quantity: 2,
        category: "Electronics"
    }
];


// 2. Add Product Function

function addProduct() {

    let name = document.getElementById("productName").value.trim();
    let price = Number(document.getElementById("productPrice").value);
    let quantity = Number(document.getElementById("productQuantity").value);
    let category = document.getElementById("productCategory").value;

    if (name === "" || document.getElementById("productPrice").value === "" ||
        document.getElementById("productQuantity").value === "" || category === "") {
        alert("Please fill all fields!");
        return;
    }

    if (price <= 0 || quantity < 0 || !Number.isInteger(quantity)) {
        alert("Enter valid price and quantity!");
        return;
    }

    let product = {
        id: Date.now(),
        name: name,
        price: price,
        quantity: quantity,
        category: category
    };

    // Add Product using push()

    products.push(product);

    clearInputs();

    displayProducts(products);
}


// 3. Clear Input Fields

function clearInputs() {

    document.getElementById("productName").value = "";
    document.getElementById("productPrice").value = "";
    document.getElementById("productQuantity").value = "";
    document.getElementById("productCategory").value = "";

}


// 4. Display Products using forEach()

function displayProducts(productArray) {

    let productList = document.getElementById("productList");

    productList.innerHTML = "";

    productArray.forEach(function(product) {

        let stockStatus = product.quantity < 5
            ? "Low Stock"
            : "In Stock";

        let stockClass = product.quantity < 5
            ? "low-stock"
            : "in-stock";

        productList.innerHTML += `
            <div class="product">

                <div>
                    <h3>${product.name}</h3>
                    <p>Product ID: ${product.id}</p>
                    <p>Price: ₹${product.price}</p>
                    <p>Quantity: ${product.quantity}</p>
                    <p>Category: ${product.category}</p>
                    <p class="${stockClass}">${stockStatus}</p>
                </div>

                <button class="delete-btn"
                    onclick="deleteProduct(${product.id})">
                    Delete
                </button>

            </div>
        `;

    });

    updateSummary();

}


// 5. Delete Product using filter()

function deleteProduct(id) {

    products = products.filter(function(product) {
        return product.id !== id;
    });

    displayProducts(products);

}


// 6. Search Product

function searchProducts() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let filteredProducts = products.filter(function(product) {

        return product.name.toLowerCase().includes(searchValue);

    });

    displayProducts(filteredProducts);

}


// 7. Update Summary

function updateSummary() {

    let totalProducts = products.length;

    let inventoryValue = 0;
    let lowStock = 0;

    products.forEach(function(product) {

        inventoryValue += product.price * product.quantity;

        if (product.quantity < 5) {
            lowStock++;
        }

    });

    document.getElementById("totalProducts").innerText = totalProducts;

    document.getElementById("inventoryValue").innerText =
        "₹" + inventoryValue.toLocaleString("en-IN");

    document.getElementById("lowStock").innerText = lowStock;


    // 8. Use map() to create product names

    let productNames = products.map(function(product) {
        return product.name;
    });

    console.log("Product Names:", productNames);

}


// 9. Display Initial Products

displayProducts(products);
