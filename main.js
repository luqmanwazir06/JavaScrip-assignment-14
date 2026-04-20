var systemName = "Smart Shop System";

var products = [];
var totalProducts = 0;

function showMenu() {
    var msg = "=== " + systemName + " ===\n";
    msg += "1. Product Add Karein\n";
    msg += "2. Product List Dekhein\n";
    msg += "3. Bill Generate Karein\n";
    msg += "4. Aaj ki Detail\n";
    msg += "5. Exit";
    
    return prompt(msg);
}


function calculateDiscount(amount) {
    if (amount >= 5000) {
        return amount * 0.2;
    } else if (amount >= 2000) {
        return amount * 0.1;
    } else {
        return 0;
    }
}


function showToday() {
    var now = new Date();
    var lucky = Math.floor(Math.random() * 50);

    var msg = "Aaj ki Date: " + now.toDateString() + "\n";
    msg += "Lucky Discount Code: " + lucky;

    alert(msg);
}


function addProduct() {
    var name = prompt("Product naam:");
    var price = parseFloat(prompt("Price:"));

    var id = Math.floor(Math.random() * 9000) + 1000;

    var product = {
        id: id,
        name: name,
        price: price
    };

    products.push(product);
    totalProducts++;

    alert("Product Add Ho Gaya! ID: " + id);
}

function showProducts() {
    if (products.length === 0) {
        alert("Koi product nahi hai.");
        return;
    }

    var msg = "--- Products ---\n";
    for (var i = 0; i < products.length; i++) {
        msg += "ID: " + products[i].id + " | " + products[i].name + " | Rs." + products[i].price + "\n";
    }

    alert(msg);
}


function generateBill() {
    var id = parseInt(prompt("Product ID dalein:"));

    var found = false;

    for (var i = 0; i < products.length; i++) {
        if (products[i].id === id) {
            found = true;

            var quantity = parseInt(prompt("Quantity:"));
            var total = products[i].price * quantity;

            var discount = calculateDiscount(total);
            var finalAmount = total - discount;

            var billNo = Math.floor(Math.random() * 10000);

            var msg = "--- BILL ---\n";
            msg += "Bill No: " + billNo + "\n";
            msg += "Product: " + products[i].name + "\n";
            msg += "Total: " + total + "\n";
            msg += "Discount: " + discount + "\n";
            msg += "Final: " + finalAmount;

            alert(msg);
            break;
        }
    }

    if (!found) {
        alert("Product nahi mila!");
    }
}

var running = true;

while (running) {
    var choice = showMenu();

    switch (choice) {
        case "1":
            addProduct();
            break;
        case "2":
            showProducts();
            break;
        case "3":
            generateBill();
            break;
        case "4":
            showToday();
            break;
        case "5":
            running = false;
            alert("System band ho gaya!");
            break;
        default:
            alert("Galat input!");
    }
}