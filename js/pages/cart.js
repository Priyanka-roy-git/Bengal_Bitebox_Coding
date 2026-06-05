
let discount = 0;

let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

const cartContainer =
    document.getElementById("cartItems");

console.log(cartContainer);

function renderCart() {

    const cartLayout =
    document.getElementById("cartLayout");

    const emptyCart =
    document.getElementById("emptyCart");


    if(cart.length === 0){

        cartLayout.style.display = "none";
        emptyCart.style.display = "flex";

        return;
    }

    cartLayout.style.display = "flex";
    emptyCart.style.display = "none";






    console.log("Cart Data:", cart);
    cartContainer.innerHTML = "";

    let subtotal = 0;

    cart.forEach((item, index) => {

        subtotal +=
            item.price * item.qty;

        cartContainer.innerHTML += `

        <div class="cart-card">

            <img
                src="${item.image}"
                class="food-image"
            >

            <div class="food-details">

                <h3>${item.name}</h3>

                <p>
                    Delicious Bengali Style Dish
                </p>

                <div class="food-price">
                    ₹ ${item.price}
                </div>

            </div>

            <div class="qty-box">

                <button
                onclick="decreaseQty(${index})">
                -
                </button>

                <span>
                    ${item.qty}
                </span>

                <button
                onclick="increaseQty(${index})">
                +
                </button>

            </div>

            <div
            class="delete-btn"
            onclick="removeItem(${index})">
            <img src="../assets/icons/category_listing_page/delete icon.svg"/>
            </div>

        </div>

        `;
    });

    const deliveryFee = 30;
    const packagingFee = 10;

    const totalAmount =
        subtotal +
        deliveryFee +
        packagingFee;

    const grandTotal =
        totalAmount -
        discount;

    document.getElementById(
        "itemCount"
    ).innerText =
        cart.length;

    document.getElementById(
        "subtotal"
    ).innerText =
        `₹ ${subtotal}`;

    document.getElementById(
        "totalAmount"
    ).innerText =
        `₹ ${totalAmount}`;

    document.getElementById(
        "discountAmount"
    ).innerText =
        `- ₹ ${discount}`;

    document.getElementById(
        "savedAmount"
    ).innerText =
        discount;

    document.getElementById(
        "grandTotal"
    ).innerText =
        `₹ ${grandTotal}`;
}

function increaseQty(index) {

    cart[index].qty++;

    updateCart();
}

function decreaseQty(index) {

    if (cart[index].qty > 1) {

        cart[index].qty--;

    }

    updateCart();
}

function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

function updateCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    renderCart();
}

renderCart();

renderCart();

window.increaseQty = increaseQty;
window.decreaseQty = decreaseQty;
window.removeItem = removeItem;



// coupon

// coupon code- BENGAL50


function applyCoupon() {

    const code =
        document
            .getElementById("couponCode")
            .value
            .trim()
            .toUpperCase();

    if (code === "BENGAL50") {

        discount = 50;

        localStorage.setItem(
            "discount",
            discount
        );

        alert("Coupon Applied! ₹50 Discount");

    }
    else if (code === "BENGAL100") {

        discount = 100;

        localStorage.setItem(
            "discount",
            discount
        );

        alert("Coupon Applied! ₹100 Discount");

    }
    else {

        discount = 0;

        localStorage.setItem(
            "discount",
            0
        );

        alert("Invalid Coupon Code");

    }

    renderCart();
}
// function applyCoupon() {

//     const code =
//         document
//             .getElementById("couponCode")
//             .value
//             .trim()
//             .toUpperCase();

//     if (code === "BENGAL50") {

//         discount = 50;

//         alert(
//             "Coupon Applied! ₹50 Discount"
//         );

//     }
//     else if (code === "BENGAL100") {

//         discount = 100;

//         alert(
//             "Coupon Applied! ₹100 Discount"
//         );

//     }
//     else {

//         discount = 0;

//         alert(
//             "Invalid Coupon Code"
//         );
//         localStorage.setItem("discount", 50);

//     }

//     renderCart();

// }

// window.applyCoupon =
//     applyCoupon;