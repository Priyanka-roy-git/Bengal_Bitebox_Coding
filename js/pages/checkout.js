const cart =
JSON.parse(
    localStorage.getItem("cart")
) || [];

const cartItems =
document.getElementById("cartItems");

cartItems.innerHTML = "";

let subtotal = 0;
let totalItems = 0;

// Discount from localStorage
const discount =
Number(
    localStorage.getItem("discount")
) || 0;

// Render Cart Items
cart.forEach(item => {

    subtotal +=
    item.price * item.qty;

    totalItems +=
    item.qty;

    cartItems.innerHTML += `

    <div class="cart-item">

        <img
            src="${item.image}"
            alt="${item.name}"
        >

        <div class="item-info">

            <div class="item-name">
                ${item.name}
            </div>

            <small>
                x ${item.qty}
            </small>

        </div>

        <div class="item-price">
            ₹ ${item.price * item.qty}
        </div>

    </div>

    `;
});

// Charges
const deliveryFee = 30;
const packagingFee = 10;

const totalAmount =
subtotal +
deliveryFee +
packagingFee;

const grandTotal =
totalAmount -
discount;

// Update Summary
document.getElementById(
    "itemCount"
).innerText =
totalItems;

document.getElementById(
    "subtotal"
).innerText =
`₹ ${subtotal}`;

document.getElementById(
    "totalAmount"
).innerText =
`₹ ${totalAmount}`;

document.getElementById(
    "discount"
).innerText =
`₹ ${discount}`;

document.getElementById(
    "grandTotal"
).innerText =
`₹ ${grandTotal}`;


// Place Order Button Price

const placeOrderBtn =
document.getElementById("placeOrderBtn");

placeOrderBtn.addEventListener(
    "click",
    placeOrder
);
if(placeOrderPrice){

    placeOrderPrice.innerText =
    `₹ ${grandTotal}`;
 }


 // form validation

function validateCheckout() {

    const fullName =
        document.getElementById("fullName")?.value.trim();

    const phone =
        document.getElementById("phone")?.value.trim();

    const address =
        document.getElementById("address")?.value.trim();

    const city =
        document.getElementById("city")?.value.trim();

    const pincode =
        document.getElementById("pincode")?.value.trim();

    if (!fullName) {
        alert("Please enter your full name");
        return false;
    }

    if (!phone) {
        alert("Please enter your phone number");
        return false;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10 digit phone number");
        return false;
    }

    if (!address) {
        alert("Please enter your address");
        return false;
    }

    if (!city) {
        alert("Please enter your city");
        return false;
    }

    if (!pincode) {
        alert("Please enter your pincode");
        return false;
    }

    return true;
}

function placeOrder() {

      if (!validateCheckout()) {
        return;
    }


    const orderData = {

        items: cart,

        discount: discount,

        subtotal: subtotal,

        totalAmount: totalAmount,

        grandTotal: grandTotal

    };

    localStorage.setItem(
        "lastOrder",
        JSON.stringify(orderData)
    );

    window.location.href =
    "/orderSuccess.html";
}
// const placeOrderPrice =
// document.getElementById(
//     "placeOrderPrice"
// );

// if(placeOrderPrice){

//     placeOrderPrice.innerText =
//     `₹ ${grandTotal}`;
// }


