function initAuth() {

    const loginBtns = document.querySelectorAll(".js-login-btn");
    const drawer = document.getElementById("loginDrawer");
    const overlay = document.getElementById("drawerOverlay");
    const dropdown = document.getElementById("profileDropdown");
    const logoutBtn = document.getElementById("logoutBtn");
    const closeDrawerBtn = document.getElementById("closeDrawer");

    let savedEmail = "";

    function isLoggedIn() {
        return !!localStorage.getItem("user");
    }

    function updateAuthUI() {
        const loggedIn = isLoggedIn();
        loginBtns.forEach(btn => {
            const wrapper = btn.closest(".profile-wrapper");
            if (loggedIn) {
                btn.classList.add("logged-in");
                wrapper?.classList.add("logged-in");
            } else {
                btn.classList.remove("logged-in");
                wrapper?.classList.remove("logged-in");
            }
        });
        dropdown?.classList.remove("show");
    }

    function resetLoginSteps() {
        const steps = document.querySelectorAll(".login-step");
        if (!steps.length) return;
        steps.forEach(s => s.classList.remove("active"));
        void drawer.offsetHeight;
        steps[0].classList.add("active");
    }

    function openLoginDrawer() {
        closeAllAuthUI();
        drawer.classList.add("active");
        overlay.classList.add("active");
        requestAnimationFrame(() => {
            setTimeout(() => resetLoginSteps(), 0);
        });
    }

    function closeAllAuthUI() {
        drawer?.classList.remove("active");
        overlay?.classList.remove("active");
        dropdown?.classList.remove("show");
    }

    // LOGIN BUTTON CLICK
    loginBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (!isLoggedIn()) {
                openLoginDrawer();
            } else {
                dropdown?.classList.toggle("show");
            }
        });
    });

    overlay?.addEventListener("click", closeAllAuthUI);
    closeDrawerBtn?.addEventListener("click", closeAllAuthUI);

    document.addEventListener("click", (e) => {
        if (!e.target.closest(".profile-wrapper")) {
            dropdown?.classList.remove("show");
        }
    });

    // STEP CHANGE
    const nextBtns = document.querySelectorAll(".next-btn");
    const steps = document.querySelectorAll(".login-step");
    let currentStep = 0;

    nextBtns.forEach((btn) => {
        btn.addEventListener("click", () => {

            if (currentStep === 0) {
                const emailInput = steps[0].querySelector("input[type='email']");
                savedEmail = emailInput ? emailInput.value.trim() : "";
                if (!savedEmail) {
                    alert("Please enter your email.");
                    return;
                }
            }

            if (currentStep === 1) {
                const otp = [...document.querySelectorAll(".otp-box input")]
                    .map(i => i.value).join("");
                if (otp.length < 6) {
                    alert("Please enter the full OTP.");
                    return;
                }
            }

            if (currentStep === 2) {
                const nameInput = steps[2].querySelector("input[type='text']");
                const name = nameInput ? nameInput.value.trim() : "";
                if (!name) {
                    alert("Please enter your name.");
                    return;
                }

                // ✅ Save user and update UI — do NOT call initAuth() again
                localStorage.setItem("user", JSON.stringify({ name, email: savedEmail }));
                closeAllAuthUI();
                updateAuthUI();
                currentStep = 0;
                savedEmail = "";
                return;
            }

            steps[currentStep].classList.remove("active");
            currentStep++;
            steps[currentStep].classList.add("active");
        });
    });

    // LOGOUT
   // LOGOUT
logoutBtn?.addEventListener("click", () => {
    if (confirm("Are you sure to logout? 😢")) {
        localStorage.removeItem("user");
        closeAllAuthUI();
        updateAuthUI();
    }
});

    updateAuthUI();
}

// Call once on load — never call again
function loginSuccess(userData) {
    localStorage.setItem("user", JSON.stringify(userData));
    // do nothing else — initAuth already running
}

initAuth(); // ← only if you're not using layout.js initPage