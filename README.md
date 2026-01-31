# Resume Maker Web App

A complete frontend-only Resume / CV Generator Web App using HTML, CSS, Bootstrap, and JavaScript (DOM + Local Storage only). Backend is strictly not allowed.

## Features

### ✅ **Complete Implementation:**

**1. Authentication System**
- User registration with validation
- Secure login system
- Email uniqueness check
- Password confirmation
- Session management

**2. Template Selection (3 Professional Templates)**
- **Professional Template**: Clean, traditional design with blue accents
- **Modern Template**: Contemporary gradient design with gold accents
- **Classic Template**: Elegant serif design with brown accents
- Visual previews of all templates
- Clickable template cards

**3. Comprehensive CV Form**
- Personal Information (Name, Title, Email, Phone, Address, City)
- Profile Summary
- Education (multi-line support)
- Work Experience (multi-line support)
- Skills (comma-separated)
- Languages (comma-separated)

**4. Resume Preview & Actions**
- **Save**: Store resume in Local Storage linked to user
- **Edit**: Pre-fill form with existing data for editing
- **Delete**: Remove resume permanently
- **Download**: Export as PDF using html2canvas & jsPDF

**5. Dashboard Integration**
- Welcome message with user name
- Recent resumes display (up to 3)
- Quick access to create/view resumes
- Template selection link

**6. Resume Management**
- View all saved resumes
- Each resume shows: Template name, Name, Job Title, Email, Creation date
- Full CRUD operations: View, Edit, Delete, Download
- Responsive card-based layout

## Technical Implementation

### **Local Storage Usage:**
```javascript
// Users storage
localStorage.setItem('users', JSON.stringify(users));

// Resumes storage (linked to users)
localStorage.setItem('resumes', JSON.stringify(resumes));

// Current user tracking
localStorage.setItem('currentUser', JSON.stringify(user));

// Template selection
localStorage.setItem('selectedTemplate', templateId);

// Resume preview data
localStorage.setItem('resumePreview', JSON.stringify(resumeData));
```

### **Core Functions:**
- `getUsers()` / `getResumes()` / `getCurrentUser()`
- `getTemplate1/2/3(resume)` - Template generators
- `handleResumeSubmit()` - Form processing
- `saveResumeFromPreview()` - Save functionality
- `downloadResume()` - PDF generation

## Project Structure

```
resume/
├── index.html              # Login/Signup page
├── dashboard.html          # User dashboard with recent resumes
├── templates.html          # Template selection (3 templates)
├── form.html              # CV creation/editing form
├── preview.html           # Resume preview with action buttons
├── resumes.html           # Resume management page
├── script.js              # Complete JavaScript functionality
├── style.css              # Modern responsive styling
├── templates/
│   ├── template1.html     # Professional template
│   ├── template2.html     # Modern template
│   └── template3.html     # Classic template
└── README.md              # Project documentation
```

## User Flow

1. **Authentication** → `index.html`
2. **Dashboard** → `dashboard.html` (view recent resumes)
3. **Template Selection** → `templates.html` (choose from 3 templates)
4. **Fill CV Form** → `form.html` (comprehensive form)
5. **Preview & Actions** → `preview.html` (Save/Edit/Delete/Download)
6. **Manage Resumes** → `resumes.html` (view all with full CRUD)

## Template Features

### **Professional Template**
- Clean Arial font
- Blue accent colors (#007bff)
- Traditional layout
- ATS-friendly structure

### **Modern Template**
- Segoe UI font
- Gradient background (blue to purple)
- Contemporary design
- Gold accent colors (#ffd700)

### **Classic Template**
- Georgia serif font
- Brown accent colors (#8B4513)
- Two-column skills/languages
- Elegant typography

## Responsive Design

- **Mobile-first approach**
- Bootstrap 5 grid system
- Card-based layouts
- Touch-friendly buttons
- Optimized for all screen sizes

## Browser Compatibility

- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+
- Modern browsers with Local Storage support

## Key Technical Features

### **Form Validation**
- Required field validation
- Email format validation
- User authentication checks

### **Data Persistence**
- JSON-based storage
- User-specific resume isolation
- Session management
- Data integrity preservation

### **PDF Generation**
- html2canvas for screenshot
- jsPDF for PDF creation
- High-quality export
- Template-specific rendering

### **Dynamic Template Rendering**
- JavaScript template functions
- Placeholder replacement system
- Responsive template scaling
- Conditional content rendering

## Usage Instructions

1. **Start**: Open `index.html` in browser
2. **Register/Login**: Create account or sign in
3. **Dashboard**: View recent activity
4. **Create Resume**: Click "Create New Resume" → Select template
5. **Fill Form**: Complete all sections
6. **Preview**: Review generated resume
7. **Actions**: Save, Edit, Delete, or Download
8. **Manage**: View all resumes in "My Resumes"

## Code Quality

- **Modular JavaScript**: Separated concerns
- **Clean comments**: Well-documented functions
- **Error handling**: User-friendly messages
- **Consistent naming**: Descriptive variable names
- **Bootstrap integration**: Responsive components

---

**Complete Resume/CV Generator - Batch 17 Project**
**Frontend Only - Local Storage - Bootstrap UI**