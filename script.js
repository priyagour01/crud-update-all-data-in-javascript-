// === variables ===
let data = [];
let editindex = null;

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const contactInput = document.getElementById("contact");
const ageInput = document.getElementById("age");
const courseInput = document.getElementById("course");
const msg = document.getElementById("msg");
const tableBody = document.getElementById("tableBody");

// === Add / Update Data ===
document.getElementById("addBtn").onclick = function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const contact = contactInput.value.trim();
  const age = ageInput.value.trim();
  const course = courseInput.value.trim();

  if (!name || !email || !contact || !age || !course) {
    showMessage("Please fill all fields!", "red");
    return;
  }

  if (editindex === null) {
    // add new record
    data.push({ name, email, contact, age, course });
    showMessage("Data added successfully!");
  } else {
    // update record
    data[editindex] = { name, email, contact, age, course };
    showMessage("Data updated successfully!");
  }

  renderTable();
  resetForm();
};

// === Render Table ===
function renderTable(filteredData = data) {
  tableBody.innerHTML = "";
  filteredData.forEach((item, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.contact}</td>
        <td>${item.age}</td>
        <td>${item.course}</td>
        <td>
          <button onclick="editData(${index})">Edit</button>
          <button onclick="deleteData(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// === Edit Function ===
function editData(index) {
  const item = data[index];
  nameInput.value = item.name;
  emailInput.value = item.email;
  contactInput.value = item.contact;
  ageInput.value = item.age;
  courseInput.value = item.course;
  editindex = index;
  document.getElementById("addBtn").innerText = "Update";
}

// === Delete Function ===
function deleteData(index) {
  if (confirm("Are you sure you want to delete this record?")) {
    data.splice(index, 1);
    renderTable();
    showMessage("Data deleted successfully!");
  }
}

// === Message Function ===
function showMessage(text, color = "green") {
  msg.style.color = color;
  msg.innerText = text;
  setTimeout(() => (msg.innerText = ""), 2000);
}

// === Reset Form ===
document.getElementById("resetBtn").onclick = function () {
  resetForm();
  showMessage("Form Reset Done!");
};

function resetForm() {
  nameInput.value = "";
  emailInput.value = "";
  contactInput.value = "";
  ageInput.value = "";
  courseInput.value = "";
  editindex = null;
  document.getElementById("addBtn").innerText = "Add";
}

// === Search Function ===
document.getElementById("search").onkeyup = function () {
  const searchValue = this.value.toLowerCase();
  const filtered = data.filter((item) =>
    item.name.toLowerCase().includes(searchValue)
  );
  renderTable(filtered);
};
