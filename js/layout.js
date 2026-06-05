async function loadComponent(id, file) {
    const response = await fetch(file);
    const data = await response.text();
    document.getElementById(id).innerHTML = data;
}

async function initPage() {

    await loadComponent("header-placeholder", "/components/header.html");
    await loadComponent("login-placeholder", "/components/login_drawer.html");
    await loadComponent("footer-placeholder", "/components/footer.html");

    // ACTIVE MENU
    let currentPage = window.location.pathname.split("/").pop();
    if (currentPage === "") currentPage = "index.html";

    document.querySelectorAll(".menu a").forEach(link => {
        const linkPath = link.getAttribute("href").split("/").pop();
        if (linkPath === currentPage) link.classList.add("active");
    });

    // HAMBURGER
    document.addEventListener("click", function (e) {
        if (e.target.closest("#hamburger")) {
            document.getElementById("mobileMenu")?.classList.toggle("active");
        }
    });

    // INIT AUTH (after components are loaded)
    initAuth();
}

initPage();

// ==================== POPUP / TOAST ====================
function sendMessage() {
    const name = document.getElementById("t1").value;
    if (!name) return false;
    showToast("✅ Message Sent Successfully!");
    document.getElementById("reserveForm").reset();
    return false;
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
}