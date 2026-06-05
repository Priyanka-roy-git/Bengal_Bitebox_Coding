/* =========================
   FEEDBACK MODAL
========================= */

const feedbackModal = document.getElementById("feedbackModal");
const feedbackBtns = document.querySelectorAll(".feedback-btn");

const closeFeedback = document.getElementById("closeFeedback");
const cancelReview = document.getElementById("cancelReview");

const submitReviewBtn = document.querySelector(".submit-btn-modal");
const reviewSuccess = document.getElementById("reviewSuccess");

/* OPEN MODAL */
feedbackBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        feedbackModal.classList.add("active");
        document.body.classList.add("modal-open");
    });
});

/* CLOSE MODAL */

function closeModal() {
    feedbackModal.classList.remove("active");
    document.body.classList.remove("modal-open");
}

closeFeedback?.addEventListener("click", closeModal);

cancelReview?.addEventListener("click", closeModal);

feedbackModal?.addEventListener("click", (e) => {
    if (e.target === feedbackModal) {
        closeModal();
    }
});

closeFeedback?.addEventListener("click", () => {
    feedbackModal.classList.remove("active");
});

cancelReview?.addEventListener("click", () => {
    feedbackModal.classList.remove("active");
});

/* CLICK OUTSIDE */
feedbackModal?.addEventListener("click", (e) => {
    if (e.target === feedbackModal) {
        feedbackModal.classList.remove("active");
    }
});

/* SUBMIT REVIEW */
submitReviewBtn?.addEventListener("click", () => {

    // Close Feedback Modal
    feedbackModal.classList.remove("active");
    document.body.classList.remove("modal-open");

    // Show Success Popup
    reviewSuccess.classList.add("show");

    // Hide after 2 sec
    setTimeout(() => {
        reviewSuccess.classList.remove("show");
    }, 2000);

});

// filter btn

const filterButtons = document.querySelectorAll(".order-filters button");
const orderCards = document.querySelectorAll(".order-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.textContent.trim().toLowerCase();

        orderCards.forEach(card => {

            const status = card.dataset.status;

            if (filter === "all orders") {
                card.style.display = "grid";
            }
            else if (status === filter) {
                card.style.display = "grid";
            }
            else {
                card.style.display = "none";
            }

        });

    });

});

// cancel order
document.querySelectorAll(".cancel-btn").forEach(btn => {

    btn.addEventListener("click", function () {

        const orderCard = this.closest(".order-card");

        const statusBadge =
            orderCard.querySelector(".status");

        statusBadge.textContent = "Cancelled";
        statusBadge.className = "status cancelled";

        orderCard.dataset.status = "cancelled";

        this.remove();

        showToast("Order Cancelled Successfully");

    });

});

// reorder
document.querySelectorAll(
".outline-btn, .gray-btn"
).forEach(btn => {

    btn.addEventListener("click", () => {

        showToast(
            "Items Added To Cart Successfully"
        );

        // এখানে cart page redirect করতে পারো
        // window.location.href = "cart.html";

    });

});