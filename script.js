// 🔴 FIREBASE CONFIG (replace with yours)
const form = document.getElementById("empForm");
const error = document.getElementById("error");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const dobInput = document.getElementById("dob");
const genderInput = document.getElementById("gender");
const deptInput = document.getElementById("department");
const desigInput = document.getElementById("designation");
const addressInput = document.getElementById("address");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
    dob: dobInput.value,
    gender: genderInput.value,
    department: deptInput.value.trim(),
    designation: desigInput.value.trim(),
    address: addressInput.value.trim()
  };

  // ✅ Validation
  for (let key in data) {
    if (!data[key]) {
      error.innerText = "⚠️ Please fill all details";
      return;
    }
  }

  error.innerText = "";

  // ✅ DATABASE (LocalStorage)
  let employees = JSON.parse(localStorage.getItem("employees")) || [];
  employees.push(data);
  localStorage.setItem("employees", JSON.stringify(employees));

  // ✅ PDF DOWNLOAD
  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF();
  let y = 20;

  pdf.setFontSize(16);
  pdf.text("Employee Bio Data", 20, y);
  y += 10;

  for (let key in data) {
    pdf.setFontSize(12);
    pdf.text(key.toUpperCase() + " : " + data[key], 20, y);
    y += 8;
  }

  pdf.save("employee-biodata.pdf");

  alert("✅ Saved successfully");
  form.reset();
});
