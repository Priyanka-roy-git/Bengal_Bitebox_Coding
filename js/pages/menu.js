document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {

        const btn = card.querySelector(".cart-btn");

        btn.addEventListener("click", () => {

            const product = {
                name: card.querySelector("h3")?.innerText,
                price: Number(
                    card.querySelector(".price")?.innerText
                        .replace("₹", "")
                        .trim()
                ),
                image: card.querySelector("img")?.src,
                qty: 1
            };

            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            const existing = cart.find(item => item.name === product.name);

            if (existing) {
                existing.qty += 1;
            } else {
                cart.push(product);
            }

            localStorage.setItem("cart", JSON.stringify(cart));

            showToast(product.name);

            

        });

    });

});

function showToast(productName) {

    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = `✅ ${productName} added to cart`;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}


document.addEventListener("DOMContentLoaded", () => {

    const buttons = document.querySelectorAll(".menu-btn");
    const sections = document.querySelectorAll(".popularItemsmain");

    buttons.forEach(btn => {

        btn.addEventListener("click", () => {

            // active class
            document.querySelector(".menu-btn.active")?.classList.remove("active");
            btn.classList.add("active");

            const text = btn.innerText.toLowerCase().trim();

            let categoryMap = {
                "all": "all",
                "chef's special": "chef-specials",
                "combos": "combos",
                "rice bowl": "rice-bowls",
                "bengali chicken": "bengali-chicken",
                "rolls": "rolls",
                "bengali thali": "bengali-thali"
            };

            const selected = categoryMap[text];

            sections.forEach(section => {

                const cat = section.dataset.category;

                if (selected === "all" || cat === selected) {
                    section.style.display = "block";
                } else {
                    section.style.display = "none";
                }

            });

        });

    });

});