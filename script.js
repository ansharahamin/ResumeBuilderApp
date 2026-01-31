// Resume Maker Application JavaScript

// DOM Element References
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const resumeForm = document.getElementById('resumeForm');
const resumesList = document.getElementById('resumesList');
const userWelcome = document.getElementById('userWelcome');
const noResumes = document.getElementById('noResumes');

// Global Variables
let allResumes = []; // Stores all resumes for the current user

// Application Initialization
document.addEventListener('DOMContentLoaded', function () {
  // Initialize theme
  initTheme();
  // Check if user is logged in
  const currentUser = getCurrentUser();
  if (currentUser && (window.location.pathname.includes('dashboard.html') ||
    window.location.pathname.includes('form.html') ||
    window.location.pathname.includes('resumes.html'))) {
    displayUserWelcome(currentUser);
    if (window.location.pathname.includes('dashboard.html')) {
      updateDashboardStats();
    }
    if (window.location.pathname.includes('resumes.html')) {
      loadResumes();
      // Add search functionality
      const searchInput = document.getElementById('searchInput');
      const searchBtn = document.getElementById('searchBtn');
      if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', function() {
          const query = searchInput.value.toLowerCase();
          // Filter resumes by name (case-insensitive partial match)
          const filtered = allResumes.filter(resume => resume.fullName.toLowerCase().includes(query));
          displayResumes(filtered);
        });
      }
    }
  } else if (!currentUser && (window.location.pathname.includes('dashboard.html') ||
    window.location.pathname.includes('form.html') ||
    window.location.pathname.includes('resumes.html'))) {
    window.location.href = 'index.html';
  }

  // Add event listeners
  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }
  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }
  if (resumeForm) {
    resumeForm.addEventListener('submit', handleResumeSubmit);
  }
});

// Toggle between login and signup forms
function toggleAuth() {
  const loginSection = document.getElementById('loginSection');
  const signupSection = document.getElementById('signupSection');
  if (loginSection && signupSection) {
    loginSection.classList.toggle('d-none');
    signupSection.classList.toggle('d-none');
  }
}

// Handle user signup
function handleSignup(e) {
  e.preventDefault();

  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value;
  const confirmPassword = document.getElementById('signupConfirmPassword').value;

  // Validation
  if (!name || !email || !password) {
    alert('Please fill in all required fields');
    return;
  }

  if (password !== confirmPassword) {
    alert('Passwords do not match');
    return;
  }

  // Check if email already exists
  const users = getUsers();
  if (users.find(user => user.email === email)) {
    alert('Email already exists. Please use a different email.');
    return;
  }

  // Create new user
  const newUser = {
    id: Date.now().toString(),
    name: name,
    email: email,
    password: password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // Auto login
  localStorage.setItem('currentUser', JSON.stringify(newUser));

  alert('Account created successfully!');
  window.location.href = 'dashboard.html';
}

// Handle user login
function handleLogin(e) {
  e.preventDefault();

  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.location.href = 'dashboard.html';
  } else {
    alert('Invalid email or password');
  }
}

// Handle resume form submission
function handleResumeSubmit(e) {
  e.preventDefault();

  const currentUser = getCurrentUser();
  if (!currentUser) {
    window.location.href = 'index.html';
    return;
  }

  // Get selected template from localStorage
  const selectedTemplate = localStorage.getItem('selectedTemplate') || 'template1';

  // Get form data
  const resumeData = {
    id: Date.now().toString(),
    userId: currentUser.id,
    fullName: document.getElementById('fullName').value.trim(),
    jobTitle: document.getElementById('jobTitle').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    summary: document.getElementById('summary').value.trim(),
    education: document.getElementById('education').value.trim(),
    experience: document.getElementById('experience').value.trim(),
    skills: document.getElementById('skills').value.trim(),
    languages: document.getElementById('languages').value.trim(),
    template: selectedTemplate,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  // Validation
  if (!resumeData.fullName || !resumeData.email) {
    alert('Please fill in required fields (Full Name and Email)');
    return;
  }

  // Store resume data for preview
  localStorage.setItem('resumePreview', JSON.stringify(resumeData));

  // Redirect to preview page
  window.location.href = 'preview.html';
}

// Load and display resumes
function loadResumes() {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  allResumes = getResumes().filter(r => r.userId === currentUser.id);
  displayResumes(allResumes);
}

// Display filtered resumes
function displayResumes(resumes) {
  if (resumes.length === 0) {
    if (noResumes) {
      noResumes.classList.remove('d-none');
      // Update message based on whether it's no resumes or no search results
      const h3 = noResumes.querySelector('h3');
      const p = noResumes.querySelector('p');
      if (allResumes.length === 0) {
        h3.textContent = 'No resumes found';
        p.textContent = 'Create your first resume to get started';
      } else {
        h3.textContent = 'No CV found';
        p.textContent = 'Try adjusting your search terms';
      }
    }
    resumesList.innerHTML = '';
    return;
  }

  if (noResumes) noResumes.classList.add('d-none');

  resumesList.innerHTML = '';

  resumes.forEach(resume => {
    const resumeCard = createResumeCard(resume);
    resumesList.appendChild(resumeCard);
  });
}

// Create resume card element
function createResumeCard(resume) {
  const col = document.createElement('div');
  col.className = 'col-md-6 col-lg-4';

  const card = document.createElement('div');
  card.className = 'card h-100 shadow-sm';

  const cardBody = document.createElement('div');
  cardBody.className = 'card-body d-flex flex-column';

  const templateBadge = document.createElement('span');
  templateBadge.className = 'badge bg-primary mb-2 align-self-start';
  templateBadge.textContent = getTemplateName(resume.template);

  const title = document.createElement('h5');
  title.className = 'card-title';
  title.textContent = resume.fullName;

  const subtitle = document.createElement('h6');
  subtitle.className = 'card-subtitle mb-2 text-muted';
  subtitle.textContent = resume.jobTitle || 'No Job Title';

  const email = document.createElement('p');
  email.className = 'card-text small text-muted';
  email.textContent = resume.email;

  const createdAt = document.createElement('p');
  createdAt.className = 'card-text small text-muted';
  createdAt.textContent = `Created: ${new Date(resume.createdAt).toLocaleDateString()}`;

  const buttonGroup = document.createElement('div');
  buttonGroup.className = 'mt-auto';

  const viewBtn = document.createElement('button');
  viewBtn.className = 'btn btn-primary btn-sm me-2 mb-1';
  viewBtn.textContent = 'View';
  viewBtn.onclick = () => {
    localStorage.setItem('resumePreview', JSON.stringify(resume));
    window.location.href = 'preview.html';
  };

  const editBtn = document.createElement('button');
  editBtn.className = 'btn btn-warning btn-sm me-2 mb-1';
  editBtn.textContent = 'Edit';
  editBtn.onclick = () => {
    localStorage.setItem('editResumeData', JSON.stringify(resume));
    window.location.href = 'form.html';
  };

  const downloadBtn = document.createElement('button');
  downloadBtn.className = 'btn btn-success btn-sm me-2 mb-1';
  downloadBtn.textContent = 'Download';
  downloadBtn.onclick = () => {
    let html = '';
    if (resume.template === 'template1') {
      html = getTemplate1(resume);
    } else if (resume.template === 'template2') {
      html = getTemplate2(resume);
    } else if (resume.template === 'template3') {
      html = getTemplate3(resume);
    }
    const filename = `${resume.fullName.replace(/\s+/g, '_')}_CV.pdf`;
    downloadResume(html, filename);
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-danger btn-sm mb-1';
  deleteBtn.textContent = 'Delete';
  deleteBtn.onclick = () => deleteResume(resume.id);

  buttonGroup.appendChild(viewBtn);
  buttonGroup.appendChild(editBtn);
  buttonGroup.appendChild(downloadBtn);
  buttonGroup.appendChild(deleteBtn);

  cardBody.appendChild(templateBadge);
  cardBody.appendChild(title);
  cardBody.appendChild(subtitle);
  cardBody.appendChild(email);
  cardBody.appendChild(createdAt);
  cardBody.appendChild(buttonGroup);

  card.appendChild(cardBody);
  col.appendChild(card);

  return col;
}

// Template functions
function getTemplate1(resume) {
  return `
<div class="resume-template" style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
  <header style="text-align: center; border-bottom: 3px solid #007bff; padding-bottom: 20px; margin-bottom: 30px;">
    <h1 style="color: #007bff; margin: 0; font-size: 2.5em;">${resume.fullName}</h1>
    <h2 style="color: #666; margin: 10px 0; font-size: 1.5em;">${resume.jobTitle || ''}</h2>
    <div style="color: #666; font-size: 0.9em;">
      <p style="margin: 5px 0;">${resume.email} | ${resume.phone || ''}</p>
      <p style="margin: 5px 0;">${[resume.address, resume.city].filter(Boolean).join(', ')}</p>
    </div>
  </header>

  ${resume.summary ? `<section style="margin-bottom: 30px;">
    <h3 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 5px; font-size: 1.3em;">Professional Summary</h3>
    <p style="line-height: 1.6; margin-top: 10px;">${resume.summary}</p>
  </section>` : ''}

  ${resume.education ? `<section style="margin-bottom: 30px;">
    <h3 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 5px; font-size: 1.3em;">Education</h3>
    <p style="line-height: 1.6; margin-top: 10px; white-space: pre-line;">${resume.education}</p>
  </section>` : ''}

  ${resume.experience ? `<section style="margin-bottom: 30px;">
    <h3 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 5px; font-size: 1.3em;">Work Experience</h3>
    <p style="line-height: 1.6; margin-top: 10px; white-space: pre-line;">${resume.experience}</p>
  </section>` : ''}

  ${resume.skills ? `<section style="margin-bottom: 30px;">
    <h3 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 5px; font-size: 1.3em;">Skills</h3>
    <p style="line-height: 1.6; margin-top: 10px;">${resume.skills}</p>
  </section>` : ''}

  ${resume.languages ? `<section style="margin-bottom: 30px;">
    <h3 style="color: #007bff; border-bottom: 2px solid #007bff; padding-bottom: 5px; font-size: 1.3em;">Languages</h3>
    <p style="line-height: 1.6; margin-top: 10px;">${resume.languages}</p>
  </section>` : ''}
</div>`;
}

function getTemplate2(resume) {
  return `
<div class="resume-template" style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 800px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px; border-radius: 15px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
  <header style="text-align: center; background: rgba(255,255,255,0.1); padding: 30px; border-radius: 10px; margin-bottom: 30px;">
    <h1 style="color: white; margin: 0; font-size: 2.8em; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">${resume.fullName}</h1>
    <h2 style="color: #ffd700; margin: 15px 0; font-size: 1.6em; text-shadow: 1px 1px 2px rgba(0,0,0,0.3);">${resume.jobTitle || ''}</h2>
    <div style="color: #e0e0e0; font-size: 1em;">
      <p style="margin: 8px 0;">${resume.email} | ${resume.phone || ''}</p>
      <p style="margin: 8px 0;">${[resume.address, resume.city].filter(Boolean).join(', ')}</p>
    </div>
  </header>

  ${resume.summary ? `<section style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 8px; font-size: 1.4em; margin-bottom: 15px;">Professional Summary</h3>
    <p style="line-height: 1.7; color: #f0f0f0;">${resume.summary}</p>
  </section>` : ''}

  ${resume.education ? `<section style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 8px; font-size: 1.4em; margin-bottom: 15px;">Education</h3>
    <p style="line-height: 1.7; color: #f0f0f0; white-space: pre-line;">${resume.education}</p>
  </section>` : ''}

  ${resume.experience ? `<section style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 8px; font-size: 1.4em; margin-bottom: 15px;">Work Experience</h3>
    <p style="line-height: 1.7; color: #f0f0f0; white-space: pre-line;">${resume.experience}</p>
  </section>` : ''}

  ${resume.skills ? `<section style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 10px; margin-bottom: 20px;">
    <h3 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 8px; font-size: 1.4em; margin-bottom: 15px;">Skills</h3>
    <p style="line-height: 1.7; color: #f0f0f0;">${resume.skills}</p>
  </section>` : ''}

  ${resume.languages ? `<section style="background: rgba(255,255,255,0.1); padding: 25px; border-radius: 10px;">
    <h3 style="color: #ffd700; border-bottom: 2px solid #ffd700; padding-bottom: 8px; font-size: 1.4em; margin-bottom: 15px;">Languages</h3>
    <p style="line-height: 1.7; color: #f0f0f0;">${resume.languages}</p>
  </section>` : ''}
</div>`;
}

function getTemplate3(resume) {
  return `
<div class="resume-template" style="font-family: 'Georgia', serif; max-width: 800px; margin: 0 auto; background: white; padding: 40px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); border-left: 5px solid #8B4513;">
  <header style="margin-bottom: 30px;">
    <div style="display: flex; justify-content: space-between; align-items: flex-start;">
      <div>
        <h1 style="color: #2C3E50; margin: 0; font-size: 2.5em; font-weight: bold;">${resume.fullName}</h1>
        <h2 style="color: #8B4513; margin: 8px 0; font-size: 1.4em; font-style: italic;">${resume.jobTitle || ''}</h2>
      </div>
      <div style="text-align: right; color: #666;">
        <p style="margin: 2px 0;">${resume.email}</p>
        <p style="margin: 2px 0;">${resume.phone || ''}</p>
        <p style="margin: 2px 0;">${[resume.address, resume.city].filter(Boolean).join(', ')}</p>
      </div>
    </div>
  </header>

  ${resume.summary ? `<section style="margin-bottom: 25px;">
    <h3 style="color: #2C3E50; border-bottom: 2px solid #8B4513; padding-bottom: 5px; font-size: 1.2em; font-weight: bold;">Professional Summary</h3>
    <p style="line-height: 1.6; margin-top: 10px; text-align: justify;">${resume.summary}</p>
  </section>` : ''}

  ${resume.experience ? `<section style="margin-bottom: 25px;">
    <h3 style="color: #2C3E50; border-bottom: 2px solid #8B4513; padding-bottom: 5px; font-size: 1.2em; font-weight: bold;">Professional Experience</h3>
    <div style="margin-top: 10px;">
      ${resume.experience.split('\n').map(exp => exp.trim() ? `<p style="margin-bottom: 8px; line-height: 1.6;">${exp}</p>` : '').join('')}
    </div>
  </section>` : ''}

  ${resume.education ? `<section style="margin-bottom: 25px;">
    <h3 style="color: #2C3E50; border-bottom: 2px solid #8B4513; padding-bottom: 5px; font-size: 1.2em; font-weight: bold;">Education</h3>
    <div style="margin-top: 10px;">
      ${resume.education.split('\n').map(edu => edu.trim() ? `<p style="margin-bottom: 8px; line-height: 1.6;">${edu}</p>` : '').join('')}
    </div>
  </section>` : ''}

  <div style="display: flex; gap: 40px;">
    ${resume.skills ? `<section style="flex: 1;">
      <h3 style="color: #2C3E50; border-bottom: 2px solid #8B4513; padding-bottom: 5px; font-size: 1.2em; font-weight: bold;">Skills</h3>
      <ul style="margin-top: 10px; padding-left: 20px;">
        ${resume.skills.split(',').map(skill => skill.trim() ? `<li style="margin-bottom: 5px; line-height: 1.6;">${skill.trim()}</li>` : '').join('')}
      </ul>
    </section>` : ''}

    ${resume.languages ? `<section style="flex: 1;">
      <h3 style="color: #2C3E50; border-bottom: 2px solid #8B4513; padding-bottom: 5px; font-size: 1.2em; font-weight: bold;">Languages</h3>
      <ul style="margin-top: 10px; padding-left: 20px;">
        ${resume.languages.split(',').map(lang => lang.trim() ? `<li style="margin-bottom: 5px; line-height: 1.6;">${lang.trim()}</li>` : '').join('')}
      </ul>
    </section>` : ''}
  </div>
</div>`;
}

// View resume in modal
function viewResume(resumeId) {
  const resume = getResumes().find(r => r.id === resumeId);
  if (!resume) return;

  let html = '';
  if (resume.template === 'template1') {
    html = getTemplate1(resume);
  } else if (resume.template === 'template2') {
    html = getTemplate2(resume);
  } else if (resume.template === 'template3') {
    html = getTemplate3(resume);
  } else {
    html = getTemplate1(resume); // Default to template1
  }

  document.getElementById('resumePreviewContent').innerHTML = html;

  // Setup download button
  document.getElementById('downloadBtn').onclick = () => downloadResume(html);

  // Show modal
  const modal = new bootstrap.Modal(document.getElementById('resumeModal'));
  modal.show();
}

// Edit resume
function editResume(resumeId) {
  // For now, redirect to form with resume data in localStorage
  localStorage.setItem('editResumeId', resumeId);
  window.location.href = 'form.html';
}

// Delete resume
function deleteResume(resumeId) {
  if (confirm('Are you sure you want to delete this resume?')) {
    const resumes = getResumes().filter(r => r.id !== resumeId);
    localStorage.setItem('resumes', JSON.stringify(resumes));
    loadResumes();
  }
}

// Download resume as PDF
function downloadResume(html, filename = 'resume.pdf') {
  const element = document.createElement('div');
  element.innerHTML = html;
  // Temporarily append to body for proper rendering
  document.body.appendChild(element);

  html2pdf()
    .set({
      margin: 0.5,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    })
    .from(element)
    .save()
    .then(() => {
      document.body.removeChild(element);
    })
    .catch(err => {
      console.error('Error generating PDF:', err);
      document.body.removeChild(element);
    });
}

// Preview PDF in modal
function previewPdf(html) {
  const element = document.createElement('div');
  element.innerHTML = html;
  // Temporarily append to body for proper rendering
  document.body.appendChild(element);

  html2pdf()
    .set({
      margin: 0.5,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    })
    .from(element)
    .outputPdf('blob')
    .then(blob => {
      const url = URL.createObjectURL(blob);
      document.getElementById('pdfIframe').src = url;
      const modal = new bootstrap.Modal(document.getElementById('pdfPreviewModal'));
      modal.show();
      document.body.removeChild(element);
    })
    .catch(err => {
      console.error('Error generating PDF preview:', err);
      document.body.removeChild(element);
    });
}

// Logout function
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'index.html';
}

// Utility functions
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '[]');
}

function getResumes() {
  return JSON.parse(localStorage.getItem('resumes') || '[]');
}

function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser') || 'null');
}

function displayUserWelcome(user) {
  if (userWelcome) {
    userWelcome.textContent = `Welcome, ${user.name}`;
  }
}

function updateDashboardStats() {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const userResumes = getResumes().filter(r => r.userId === currentUser.id);

  // Load recent resumes for dashboard
  loadDashboardResumes(userResumes);
}

function loadDashboardResumes(resumes) {
  const dashboardResumes = document.getElementById('dashboardResumes');
  if (!dashboardResumes) return;

  // Show only the 3 most recent resumes
  const recentResumes = resumes
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 3);

  if (recentResumes.length === 0) {
    dashboardResumes.innerHTML = `
      <div class="col-12 text-center text-muted">
        <p>No resumes yet. <a href="templates.html">Create your first resume</a></p>
      </div>
    `;
    return;
  }

  dashboardResumes.innerHTML = '';

  recentResumes.forEach(resume => {
    const col = document.createElement('div');
    col.className = 'col-md-4';

    const card = document.createElement('div');
    card.className = 'card h-100 shadow-sm';

    const cardBody = document.createElement('div');
    cardBody.className = 'card-body';

    const title = document.createElement('h6');
    title.className = 'card-title';
    title.textContent = resume.fullName;

    const subtitle = document.createElement('p');
    subtitle.className = 'card-subtitle mb-2 text-muted small';
    subtitle.textContent = resume.jobTitle || 'No Job Title';

    const template = document.createElement('span');
    template.className = 'badge bg-secondary mb-2';
    template.textContent = getTemplateName(resume.template);

    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn btn-outline-primary btn-sm me-1';
    viewBtn.textContent = 'View';
    viewBtn.onclick = () => {
      localStorage.setItem('resumePreview', JSON.stringify(resume));
      window.location.href = 'preview.html';
    };

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-outline-warning btn-sm';
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => {
      localStorage.setItem('editResumeData', JSON.stringify(resume));
      window.location.href = 'form.html';
    };

    cardBody.appendChild(title);
    cardBody.appendChild(subtitle);
    cardBody.appendChild(template);
    cardBody.appendChild(viewBtn);
    cardBody.appendChild(editBtn);

    card.appendChild(cardBody);
    col.appendChild(card);
    dashboardResumes.appendChild(col);
  });
}

function getTemplateName(templateId) {
  const names = {
    'template1': 'Professional',
    'template2': 'Modern',
    'template3': 'Classic'
  };
  return names[templateId] || 'Unknown';
}

// Check for edit mode on form page
if (window.location.pathname.includes('form.html')) {
  const editId = localStorage.getItem('editResumeId');
  const editData = localStorage.getItem('editResumeData');

  if (editId) {
    const resume = getResumes().find(r => r.id === editId);
    if (resume) {
      // Populate form with existing data
      document.getElementById('fullName').value = resume.fullName;
      document.getElementById('jobTitle').value = resume.jobTitle;
      document.getElementById('email').value = resume.email;
      document.getElementById('phone').value = resume.phone;
      document.getElementById('address').value = resume.address;
      document.getElementById('city').value = resume.city;
      document.getElementById('summary').value = resume.summary;
      document.getElementById('education').value = resume.education;
      document.getElementById('experience').value = resume.experience;
      document.getElementById('skills').value = resume.skills;
      document.getElementById('languages').value = resume.languages;

      // Set selected template for editing
      localStorage.setItem('selectedTemplate', resume.template);

      // Change button text
      document.querySelector('#resumeForm button[type="submit"]').textContent = 'Update Resume';

      // Update form handler
      document.getElementById('resumeForm').onsubmit = function (e) {
        e.preventDefault();
        handleResumeUpdate(editId);
      };
    }
    localStorage.removeItem('editResumeId');
  } else if (editData) {
    // Editing from preview page
    const resume = JSON.parse(editData);
    document.getElementById('fullName').value = resume.fullName;
    document.getElementById('jobTitle').value = resume.jobTitle;
    document.getElementById('email').value = resume.email;
    document.getElementById('phone').value = resume.phone;
    document.getElementById('address').value = resume.address;
    document.getElementById('city').value = resume.city;
    document.getElementById('summary').value = resume.summary;
    document.getElementById('education').value = resume.education;
    document.getElementById('experience').value = resume.experience;
    document.getElementById('skills').value = resume.skills;
    document.getElementById('languages').value = resume.languages;

    // Set selected template
    localStorage.setItem('selectedTemplate', resume.template);

    // Change button text
    document.querySelector('#resumeForm button[type="submit"]').textContent = 'Update Resume';

    // Update form handler for preview edit
    document.getElementById('resumeForm').onsubmit = function (e) {
      e.preventDefault();
      handleResumeUpdateFromPreview(resume.id);
    };

    localStorage.removeItem('editResumeData');
  }
}

function handleResumeUpdate(resumeId) {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const resumeData = {
    fullName: document.getElementById('fullName').value.trim(),
    jobTitle: document.getElementById('jobTitle').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    summary: document.getElementById('summary').value.trim(),
    education: document.getElementById('education').value.trim(),
    experience: document.getElementById('experience').value.trim(),
    skills: document.getElementById('skills').value.trim(),
    languages: document.getElementById('languages').value.trim(),
    template: localStorage.getItem('selectedTemplate') || 'template1',
    updatedAt: new Date().toISOString()
  };

  // Validation
  if (!resumeData.fullName || !resumeData.email) {
    alert('Please fill in required fields (Full Name and Email)');
    return;
  }

  // Update resume
  const resumes = getResumes();
  const index = resumes.findIndex(r => r.id === resumeId);
  if (index !== -1) {
    resumes[index] = { ...resumes[index], ...resumeData };
  }
}

function handleResumeUpdateFromPreview(resumeId) {
  const currentUser = getCurrentUser();
  if (!currentUser) return;

  const selectedTemplate = localStorage.getItem('selectedTemplate') || 'template1';

  const resumeData = {
    fullName: document.getElementById('fullName').value.trim(),
    jobTitle: document.getElementById('jobTitle').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
    address: document.getElementById('address').value.trim(),
    city: document.getElementById('city').value.trim(),
    summary: document.getElementById('summary').value.trim(),
    education: document.getElementById('education').value.trim(),
    experience: document.getElementById('experience').value.trim(),
    skills: document.getElementById('skills').value.trim(),
    languages: document.getElementById('languages').value.trim(),
    template: selectedTemplate,
    updatedAt: new Date().toISOString()
  };

  // Validation
  if (!resumeData.fullName || !resumeData.email) {
    alert('Please fill in required fields (Full Name and Email)');
    return;
  }

  // Update resume
  const resumes = getResumes();
  const index = resumes.findIndex(r => r.id === resumeId);
  if (index !== -1) {
    resumes[index] = { ...resumes[index], ...resumeData };
    localStorage.setItem('resumes', JSON.stringify(resumes));

    // Store updated data for preview
    const updatedResume = { ...resumes[index] };
    localStorage.setItem('resumePreview', JSON.stringify(updatedResume));

    alert('Resume updated successfully!');
    window.location.href = 'preview.html';
  }
}

// Theme management functions
function initTheme() {
  // Get saved theme from localStorage, default to 'light'
  const savedTheme = localStorage.getItem('theme') || 'light';
  // Apply the theme
  document.body.classList.toggle('dark-mode', savedTheme === 'dark');
  // Update the toggle icon
  updateThemeIcon();
}

function toggleTheme() {
  // Toggle the dark-mode class
  const isDark = document.body.classList.contains('dark-mode');
  document.body.classList.toggle('dark-mode');
  // Save the new theme to localStorage
  const newTheme = isDark ? 'light' : 'dark';
  localStorage.setItem('theme', newTheme);
  // Update the icon
  updateThemeIcon();
}

function updateThemeIcon() {
  const icon = document.getElementById('themeIcon');
  if (icon) {
    // Set icon based on current theme
    icon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  }
}
