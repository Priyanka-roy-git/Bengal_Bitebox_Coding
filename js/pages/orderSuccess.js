const order =
JSON.parse(
    localStorage.getItem("lastOrder")
);

console.log(order);

if(order){

    const orderItems =
    document.getElementById("orderItems");

    let totalItems = 0;

    order.items.forEach(item => {

        totalItems += item.qty;

        orderItems.innerHTML += `

        <div class="item">

            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div>

                <h4>${item.name}</h4>

                <small>
                    x ${item.qty}
                </small>

            </div>

            <span>
                ₹${item.price * item.qty}
            </span>

        </div>

        `;
    });

    document.getElementById(
        "itemCount"
    ).innerText =
    totalItems;

    document.getElementById(
        "subtotal"
    ).innerText =
    `₹${order.subtotal}`;

    document.getElementById(
        "totalAmount"
    ).innerText =
    `₹${order.totalAmount}`;

    document.getElementById(
        "discount"
    ).innerText =
    `₹${order.discount}`;

    document.getElementById(
        "grandTotal"
    ).innerText =
    `₹${order.grandTotal}`;
}