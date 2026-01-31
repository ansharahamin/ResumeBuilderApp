function toggleAuth() {
  document.getElementById("signup").classList.toggle("hidden");
  document.getElementById("login").classList.toggle("hidden");
}

function signup() {
  const user = {
    name: signupName.value,
    email: signupEmail.value,
    password: signupPassword.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  alert("Signup successful");
  toggleAuth();
}

function login() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (
    user &&
    loginEmail.value === user.email &&
    loginPassword.value === user.password
  ) {
    localStorage.setItem("loggedIn", "true");
    // showApp();
    // appSection.classList.remove("d-none");
    location.href = "./form.html"
  } else {
    alert("Invalid credentials");
  }
}
function logout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("user");
  localStorage.removeItem("cvData");  
  localStorage.removeItem("currentTemplate"); 
  location.reload()
  location.href = "index.html";
}
function generateResume() {
  const template = localStorage.getItem('selectedTemplate') || 'template1';

  fetch(`/templates/${template}.html`)
    .then(res => res.text())
    .then(html => {
      // Replace placeholders with user input
      html = html.replace(/{{name}}/g, document.getElementById('name').value);
      html = html.replace(/{{title}}/g, document.getElementById('title').value);
      html = html.replace(/{{email}}/g, document.getElementById('email').value);
      html = html.replace(/{{phone}}/g, document.getElementById('phone').value);
      html = html.replace(/{{address}}/g, document.getElementById('address').value);
      html = html.replace(/{{summary}}/g, document.getElementById('summary').value);
      html = html.replace(/{{education}}/g, document.getElementById('education').value);
      html = html.replace(/{{experience}}/g, document.getElementById('experience').value);
      html = html.replace(/{{skills}}/g, document.getElementById('skills').value);

      document.getElementById('resumePreview').innerHTML = html;
      document.getElementById('downloadBtn').style.display = 'block';
    });
}

function downloadPDF() {
  const resume = document.getElementById('resumePreview');
  html2canvas(resume).then(canvas => {
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jspdf.jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = (canvas.height * imgWidth) / canvas.width;
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, pageHeight);
    pdf.save('resume.pdf');
  });
}
