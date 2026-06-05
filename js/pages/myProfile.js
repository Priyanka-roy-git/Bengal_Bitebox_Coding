let editId = null;
let mode = "address"; // "address" | "profile"

let addresses = JSON.parse(localStorage.getItem("addr")) || [];
let profile = JSON.parse(localStorage.getItem("profile")) || {
  name: "Priyanka Roy",
  phone: "+91 0000000000"
};

/* DOM */
const list = document.getElementById("list");
const modal = document.getElementById("modal");
const toastBox = document.getElementById("toast");

const type = document.getElementById("type");
const line = document.getElementById("line");
const landmark = document.getElementById("landmark");
const ph = document.getElementById("ph");

const title = document.getElementById("title");

/* PROFILE DOM */
const nameEl = document.getElementById("name");
const phoneEl = document.getElementById("phone");

/* EXTRA PROFILE INPUT (reuse same modal fields OR add new ones dynamically) */
let profileTemp = {};

/* ---------------- INIT ---------------- */
function init() {
  renderProfile();
  render();
}

function renderProfile() {
  nameEl.innerText = profile.name;
  phoneEl.innerText = profile.phone;
}

/* ---------------- OPEN PROFILE MODAL ---------------- */
function openProfile() {
  mode = "profile";
  title.innerText = "Edit Profile";

  // hide address fields for profile mode
  type.style.display = "none";

  line.placeholder = "Full Name";
  landmark.placeholder = "Phone";
  ph.style.display = "none";

  line.value = profile.name;
  landmark.value = profile.phone;

  modal.style.display = "flex";
}

/* ---------------- OPEN ADDRESS ---------------- */
function openAddr() {
  mode = "address";
  editId = null;

  title.innerText = "Add Address";

  type.style.display = "block";
  ph.style.display = "block";

  type.value = "Home";
  line.placeholder = "Address";
  landmark.placeholder = "Landmark";

  resetForm();

  modal.style.display = "flex";
}

/* ---------------- SAVE ---------------- */
function saveAddr() {

  /* PROFILE SAVE */
  if (mode === "profile") {
    profile = {
      name: line.value,
      phone: landmark.value
    };

    localStorage.setItem("profile", JSON.stringify(profile));
    renderProfile();

    toast("Profile Updated");
    closeModal();
    return;
  }

  /* ADDRESS SAVE */
  if (!type.value || !line.value) {
    toast("Fill required fields!");
    return;
  }

  const obj = {
    id: editId || Date.now(),
    type: type.value,
    line: line.value,
    landmark: landmark.value,
    phone: ph.value
  };

  if (editId) {
    addresses = addresses.map(a => a.id === editId ? obj : a);
  } else {
    addresses.push(obj);
  }

  localStorage.setItem("addr", JSON.stringify(addresses));

  toast("Saved");
  closeModal();
  render();
}

/* ---------------- EDIT ADDRESS ---------------- */
function editAddr(id) {
  const a = addresses.find(x => x.id === id);
  if (!a) return;

  mode = "address";
  editId = id;

  title.innerText = "Edit Address";

  type.style.display = "block";
  ph.style.display = "block";

  type.value = a.type;
  line.value = a.line;
  landmark.value = a.landmark;
  ph.value = a.phone;

  modal.style.display = "flex";
}

/* ---------------- DELETE ---------------- */
function deleteAddr(id) {
  addresses = addresses.filter(a => a.id !== id);
  localStorage.setItem("addr", JSON.stringify(addresses));

  toast("Deleted");
  render();
}

/* ---------------- RENDER ---------------- */
function render() {
  let html = "";

  if (addresses.length === 0) {
    html = `<p style="opacity:.6">No address added yet</p>`;
  }

  addresses.forEach(a => {
    html += `
      <div class="addr-card">
        <div class="addr-details">
          <b>${a.type}</b>
          <p>${a.line}</p>
          <small>${a.landmark || ""}</small><br>
          <small>${a.phone || ""}</small>
        </div>

        <div class="actions">
          <button onclick="editAddr(${a.id})">Edit</button>
          <button onclick="deleteAddr(${a.id})">Delete</button>
        </div>
      </div>
    `;
  });

  list.innerHTML = html;
}

/* ---------------- CLOSE MODAL ---------------- */
function closeModal() {
  modal.style.display = "none";
}

/* ---------------- RESET ---------------- */
function resetForm() {
  line.value = "";
  landmark.value = "";
  ph.value = "";
}

/* ---------------- CLICK OUTSIDE ---------------- */
window.onclick = function (e) {
  if (e.target === modal) closeModal();
};

/* ---------------- TOAST ---------------- */
function toast(msg) {
  toastBox.innerText = msg;
  toastBox.style.display = "block";

  setTimeout(() => {
    toastBox.style.display = "none";
  }, 1500);
}

/* INIT */
init();