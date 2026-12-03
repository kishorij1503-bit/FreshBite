
// FRESHBITE FOOD DATA

const menuItems = [
    {
        id: 1,
        name: "Margherita Pizza",
        category: "Pizza",
        price: 199,
        rating: 4.8,
        vegetarian: true,
        image: "images/pizza.jpg",
        description: "Delicious cheese pizza with fresh toppings."
    },
    {
        id: 2,
        name: "Classic Burger",
        category: "Burger",
        price: 149,
        rating: 4.6,
        vegetarian: false,
        image: "images/burger.jpg",
        description: "Juicy burger served with fresh vegetables."
    },
    {
        id: 3,
        name: "Paneer Tikka",
        category: "Indian",
        price: 220,
        rating: 4.7,
        vegetarian: true,
        image: "images/paneer-tikka.jpg",
        description: "Spicy grilled paneer with Indian spices."
    },
    {
        id: 4,
        name: "Chicken Biryani",
        category: "Indian",
        price: 249,
        rating: 4.9,
        vegetarian: false,
        image: "images/biryani.jpg",
        description: "Traditional biryani with aromatic spices."
    },
    {
        id: 5,
        name: "Hakka Noodles",
        category: "Noodles",
        price: 159,
        rating: 4.5,
        vegetarian: true,
        image: "images/noodles.jpg",
        description: "Tasty noodles with fresh vegetables."
    },
    {
        id: 6,
        name: "Chocolate Brownie",
        category: "Dessert",
        price: 99,
        rating: 4.8,
        vegetarian: true,
        image: "images/brownie.jpg",
        description: "Soft and delicious chocolate brownie."
    },
    {
        id: 7,
        name: "French Fries",
        category: "Snacks",
        price: 89,
        rating: 4.4,
        vegetarian: true,
        image: "images/fries.jpg",
        description: "Crispy golden french fries."
    },
    {
        id: 8,
        name: "Veg Sandwich",
        category: "Snacks",
        price: 119,
        rating: 4.5,
        vegetarian: true,
        image: "images/sandwich.jpg",
        description: "Fresh sandwich with vegetables and cheese."
    },
    {
        id: 9,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 299,
        rating: 4.9,
        vegetarian: false,
        image: "images/pepperoni-pizza.jpg",
        description: "Classic pizza with pepperoni toppings."
    },
    {
        id: 10,
        name: "Fruit Salad",
        category: "Healthy",
        price: 129,
        rating: 4.6,
        vegetarian: true,
        image: "images/fruit-salad.jpg",
        description: "Fresh seasonal fruits in a healthy bowl."
    },
    {
        id: 11,
        name: "Fried Rice",
        category: "Indian",
        price: 179,
        rating: 4.7,
        vegetarian: true,
        image: "images/fried-rice.jpg",
        description: "Flavourful fried rice with fresh vegetables."
    },
    {
        id: 12,
        name: "Mushroom Burger",
        category: "Burger",
        price: 189,
        rating: 4.6,
        vegetarian: true,
        image: "images/burger.jpg",
        description: "Delicious mushroom burger with cheese."
    }
];


// LOAD SAVED DATA

let cart = JSON.parse(localStorage.getItem("freshbiteCart")) || [];
let wishlist = JSON.parse(localStorage.getItem("freshbiteWishlist")) || [];
let orders = JSON.parse(localStorage.getItem("freshbiteOrders")) || [];
let savedAddresses = JSON.parse(localStorage.getItem("freshbiteAddresses")) || [];
let currentUser = JSON.parse(localStorage.getItem("freshbiteUser")) || null;

let selectedCategory = "All";
let couponApplied = false;
let discountAmount = 0;
let registrationMode = false;


// SAVE DATA

function saveData() {
    localStorage.setItem("freshbiteCart", JSON.stringify(cart));
    localStorage.setItem("freshbiteWishlist", JSON.stringify(wishlist));
    localStorage.setItem("freshbiteOrders", JSON.stringify(orders));
    localStorage.setItem("freshbiteAddresses", JSON.stringify(savedAddresses));
    localStorage.setItem("freshbiteUser", JSON.stringify(currentUser));
}


// DISPLAY FOOD ITEMS

function displayFood(items = menuItems, containerId = "foodGrid") {

    const container = document.getElementById(containerId);

    if (!container) return;

    if (items.length === 0) {
        container.innerHTML =
            '<p class="empty-message">No food items found.</p>';
        return;
    }

    container.innerHTML = items.map(item => `

        <div class="food-card">

            <img src="${item.image}"
            alt="${item.name}"
            onerror="this.src='images/pizza.jpg'">

            <div class="food-info">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="food-meta">

                    <span class="rating">
                        <i class="fas fa-star"></i>
                        ${item.rating}
                    </span>

                    <span>${item.category}</span>

                </div>

                <div class="food-price">
                    ₹${item.price}
                </div>

                <div class="food-actions">

                    <button class="add-btn"
                    onclick="addToCart(${item.id})">
                        Add to Cart
                    </button>

                    <button class="wish-btn"
                    onclick="toggleWishlist(${item.id})"
                    title="Add to Wishlist">

                        <i class="fas fa-heart"></i>

                    </button>

                </div>

            </div>

        </div>

    `).join("");
}


// FILTER BY CATEGORY

function filterCategory(category, button) {

    selectedCategory = category;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    searchFood();
}


// SEARCH AND FILTER FOOD

function searchFood() {

    const searchValue =
        document.getElementById("searchInput").value.toLowerCase();

    const vegOnly =
        document.getElementById("vegFilter").checked;

    let filteredItems = menuItems.filter(item => {

        const matchesSearch =
            item.name.toLowerCase().includes(searchValue) ||
            item.category.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            item.category === selectedCategory;

        const matchesVeg =
            !vegOnly || item.vegetarian;

        return matchesSearch && matchesCategory && matchesVeg;

    });

    const sortValue =
        document.getElementById("sortSelect").value;

    if (sortValue === "low") {
        filteredItems.sort((a, b) => a.price - b.price);
    }

    else if (sortValue === "high") {
        filteredItems.sort((a, b) => b.price - a.price);
    }

    else if (sortValue === "rating") {
        filteredItems.sort((a, b) => b.rating - a.rating);
    }

    displayFood(filteredItems);
}


// SORT FOOD

function sortFood() {
    searchFood();
}


// ADD TO CART

function addToCart(id) {

    const item = menuItems.find(food => food.id === id);

    if (!item) return;

    const existingItem = cart.find(food => food.id === id);

    if (existingItem) {
        existingItem.quantity++;
    }

    else {
        cart.push({
            ...item,
            quantity: 1
        });
    }

    saveData();
    updateCart();

    alert(item.name + " added to cart!");
}


// INCREASE QUANTITY

function increaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (item) {
        item.quantity++;
    }

    saveData();
    updateCart();
}


// DECREASE QUANTITY

function decreaseQuantity(id) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity--;

    if (item.quantity <= 0) {
        cart = cart.filter(food => food.id !== id);
    }

    saveData();
    updateCart();
}


// REMOVE CART ITEM

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveData();
    updateCart();
}


// UPDATE CART

function updateCart() {

    const cartContainer = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const wishlistCount = document.getElementById("wishlistCount");

    cartCount.textContent = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    wishlistCount.textContent = wishlist.length;

    if (cart.length === 0) {

        cartContainer.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';

    }

    else {

        cartContainer.innerHTML = cart.map(item => `

            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>₹${item.price * item.quantity}</p>

                    <div class="quantity-controls">

                        <button onclick="decreaseQuantity(${item.id})">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="increaseQuantity(${item.id})">
                            +
                        </button>

                    </div>

                </div>

                <button class="remove-btn"
                onclick="removeFromCart(${item.id})">

                    <i class="fas fa-trash"></i>

                </button>

            </div>

        `).join("");

    }

    updateSummary();
}


// CALCULATE TOTAL

function updateSummary() {

    const subtotal = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    );

    const delivery = subtotal > 0 ? 30 : 0;

    if (couponApplied) {
        discountAmount = subtotal * 0.20;
    } else {
        discountAmount = 0;
    }

    const total = Math.max(
        0,
        subtotal + delivery - discountAmount
    );

    document.getElementById("subtotal").textContent =
        "₹" + subtotal.toFixed(2);

    document.getElementById("deliveryFee").textContent =
        "₹" + delivery.toFixed(2);

    document.getElementById("discount").textContent =
        "₹" + discountAmount.toFixed(2);

    document.getElementById("total").textContent =
        "₹" + total.toFixed(2);

    document.getElementById("checkoutTotal").textContent =
        "₹" + total.toFixed(2);
}


// APPLY COUPON

function applyCoupon() {

    const coupon =
        document.getElementById("couponInput").value.trim().toUpperCase();

    const message = document.getElementById("couponMessage");

    if (cart.length === 0) {
        message.style.color = "red";
        message.textContent = "Add items to your cart first.";
        return;
    }

    if (coupon === "FRESH20") {

        couponApplied = true;

        message.style.color = "green";
        message.textContent = "20% discount applied successfully!";

    }

    else {

        couponApplied = false;

        message.style.color = "red";
        message.textContent = "Invalid coupon code.";

    }

    updateSummary();
}


// GO TO CHECKOUT

function goToCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    document.getElementById("checkout").scrollIntoView({
        behavior: "smooth"
    });
}


// PLACE ORDER

document.getElementById("checkoutForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const name =
            document.getElementById("customerName").value.trim();

        const email =
            document.getElementById("customerEmail").value.trim();

        const phone =
            document.getElementById("customerPhone").value.trim();

        const address =
            document.getElementById("customerAddress").value.trim();

        const payment =
            document.getElementById("paymentMethod").value;

        const subtotal = cart.reduce(
            (total, item) => total + item.price * item.quantity, 0
        );

        const delivery = 30;

        const discount = couponApplied ? subtotal * 0.20 : 0;

        const finalTotal = subtotal + delivery - discount;

        const orderId =
            "FB" + Date.now().toString().slice(-8);

        const order = {

            orderId: orderId,
            name: name,
            email: email,
            phone: phone,
            address: address,
            payment: payment,
            items: cart.map(item => ({...item})),
            total: finalTotal,
            date: new Date().toLocaleString(),
            status: "Order Placed"

        };

        orders.push(order);

        if (!savedAddresses.includes(address)) {
            savedAddresses.push(address);
        }

        currentUser = {
            name: name,
            email: email,
            phone: phone
        };

        cart = [];

        couponApplied = false;
        discountAmount = 0;

        saveData();

        updateCart();
        displayAccount();

        document.getElementById("checkoutForm").reset();
        document.getElementById("couponInput").value = "";
        document.getElementById("couponMessage").textContent = "";

        showTracking(order);

        alert(
            "Order placed successfully!\nYour Order ID: " + orderId
        );

        document.getElementById("tracking").scrollIntoView({
            behavior: "smooth"
        });

    }
);


// ORDER TRACKING

function showTracking(order) {

    const tracking = document.getElementById("trackingDetails");

    tracking.innerHTML = `

        <h3>Order ID: ${order.orderId}</h3>

        <p>Thank you, ${order.name}!</p>

        <p>Your order has been placed successfully.</p>

        <div class="tracking-steps">

            <div class="tracking-step done">
                <i class="fas fa-check-circle"></i>
                Order Placed
            </div>

            <div class="tracking-step">
                <i class="fas fa-utensils"></i>
                Preparing
            </div>

            <div class="tracking-step">
                <i class="fas fa-motorcycle"></i>
                On the Way
            </div>

            <div class="tracking-step">
                <i class="fas fa-house"></i>
                Delivered
            </div>

        </div>

        <p style="margin-top:20px">
            Estimated delivery: 30-45 minutes
        </p>

        <p style="margin-top:10px">
            Payment: ${order.payment}
        </p>

        <p style="margin-top:10px">
            This is a simulated order tracking system.
        </p>

    `;

}


// WISHLIST

function toggleWishlist(id) {

    const exists = wishlist.includes(id);

    if (exists) {

        wishlist = wishlist.filter(item => item !== id);

        alert("Removed from wishlist.");

    }

    else {

        wishlist.push(id);

        alert("Added to wishlist!");

    }

    saveData();

    updateCart();

    displayWishlist();
}


// DISPLAY WISHLIST

function displayWishlist() {

    const items = menuItems.filter(
        item => wishlist.includes(item.id)
    );

    if (items.length === 0) {

        document.getElementById("wishlistItems").innerHTML =
            '<p class="empty-message">Your wishlist is empty.</p>';

        return;
    }

    document.getElementById("wishlistItems").innerHTML =
        items.map(item => `

            <div class="food-card">

                <img src="${item.image}" alt="${item.name}">

                <div class="food-info">

                    <h3>${item.name}</h3>

                    <p>${item.description}</p>

                    <div class="food-price">₹${item.price}</div>

                    <div class="food-actions">

                        <button class="add-btn"
                        onclick="addToCart(${item.id})">
                            Add to Cart
                        </button>

                        <button class="wish-btn"
                        onclick="toggleWishlist(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>

                    </div>

                </div>

            </div>

        `).join("");

}


// OPEN CART

function showCart() {

    document.getElementById("cart").scrollIntoView({
        behavior: "smooth"
    });

}


// OPEN WISHLIST

function showWishlist() {

    displayWishlist();

    document.getElementById("wishlist").scrollIntoView({
        behavior: "smooth"
    });

}


// LOGIN MODAL

function openLogin() {

    registrationMode = false;

    document.getElementById("loginTitle").textContent =
        "Welcome Back!";

    document.getElementById("loginName").style.display = "none";
    document.getElementById("loginName").required = false;

    document.getElementById("loginSubmitBtn").textContent = "Login";

    document.getElementById("registerText").style.display = "block";
    document.getElementById("loginText").style.display = "none";

    document.getElementById("loginForm").reset();

    document.getElementById("loginModal").style.display = "flex";
}


// CLOSE LOGIN

function closeLogin() {

    document.getElementById("loginModal").style.display = "none";

}


// REGISTRATION MODE

function registerMode() {

    registrationMode = true;

    document.getElementById("loginTitle").textContent =
        "Create Account";

    document.getElementById("loginName").style.display = "block";
    document.getElementById("loginName").required = true;

    document.getElementById("loginSubmitBtn").textContent = "Register";

    document.getElementById("registerText").style.display = "none";
    document.getElementById("loginText").style.display = "block";

}


// LOGIN AND REGISTER

document.getElementById("loginForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        const name =
            document.getElementById("loginName").value.trim();

        const email =
            document.getElementById("loginEmail").value.trim();

        const password =
            document.getElementById("loginPassword").value;

        if (registrationMode && !name) {
            alert("Please enter your name.");
            return;
        }

        if (password.length < 6) {
            alert("Password must contain at least 6 characters.");
            return;
        }

        currentUser = {
            name: registrationMode ? name : email.split("@")[0],
            email: email
        };

        saveData();

        displayAccount();

        closeLogin();

        this.reset();

        alert(
            registrationMode
            ? "Registration successful!"
            : "Login successful!"
        );

    }
);


// DISPLAY ACCOUNT DETAILS

function displayAccount() {

    const account = document.getElementById("accountDetails");

    const history = document.getElementById("orderHistory");

    const addresses = document.getElementById("savedAddresses");

    if (!currentUser) {

        account.innerHTML = `
            <p>Please login to view your account details.</p>
            <button class="primary-btn" onclick="openLogin()">Login</button>
        `;

    }

    else {

        account.innerHTML = `

            <h3>Welcome, ${currentUser.name}!</h3>

            <p>Email: ${currentUser.email}</p>

            <button class="primary-btn"
            style="margin-top:15px"
            onclick="logout()">
                Logout
            </button>

        `;

    }

    const userOrders = currentUser
        ? orders.filter(order => order.email === currentUser.email)
        : [];

    if (userOrders.length === 0) {

        history.innerHTML = "<p>No orders yet.</p>";

    }

    else {

        history.innerHTML = userOrders.map(order => `

            <div class="order-record">

                <strong>Order ID: ${order.orderId}</strong>

                <p>Date: ${order.date}</p>

                <p>Total: ₹${order.total.toFixed(2)}</p>

                <p>Status: ${order.status}</p>

                <button class="add-btn"
                style="margin-top:8px"
                onclick="trackPastOrder('${order.orderId}')">
                    Track Order
                </button>

            </div>

        `).join("");

    }

    if (savedAddresses.length === 0) {

        addresses.innerHTML =
            "<p>No saved addresses yet.</p>";

    }

    else {

        addresses.innerHTML = savedAddresses.map(address => `

            <div class="order-record">
                <i class="fas fa-location-dot"></i>
                ${address}
            </div>

        `).join("");

    }

}


// TRACK PREVIOUS ORDER

function trackPastOrder(orderId) {

    const order = orders.find(item => item.orderId === orderId);

    if (order) {

        showTracking(order);

        document.getElementById("tracking").scrollIntoView({
            behavior: "smooth"
        });

    }

}


// LOGOUT

function logout() {

    currentUser = null;

    saveData();

    displayAccount();

    alert("You have logged out.");

}


// MOBILE NAVIGATION

function toggleMenu() {

    document.getElementById("navLinks").classList.toggle("show");

}


// CONTACT FORM

document.getElementById("contactForm").addEventListener(
    "submit",
    function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been submitted.");

        this.reset();

    }
);


// CLOSE MODAL WHEN CLICKING OUTSIDE

window.addEventListener("click", function(event) {

    const modal = document.getElementById("loginModal");

    if (event.target === modal) {
        closeLogin();
    }

});


// INITIALIZE WEBSITE

displayFood();

updateCart();

displayWishlist();

displayAccount();

