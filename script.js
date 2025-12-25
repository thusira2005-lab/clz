/**
 * OWNER DASHBOARD LOGIC
 * Includes: Navigation, Stat Animations, Teacher Approvals, and Settings
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Owner Dashboard Script Loaded");

    // 1. ACTIVE NAVIGATION HIGHLIGHTING
    // Automatically highlights the button for the page you are currently on
    const currentPath = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // 2. TEACHER APPROVAL LOGIC (For teachers.html)
    const approveButtons = document.querySelectorAll('.approve-btn');
    approveButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const row = e.target.closest('tr');
            const teacherName = row.cells[0].innerText;
            
            // In a real app, you would update Firebase here
            if(confirm(`Are you sure you want to approve ${teacherName}?`)) {
                console.log(`Approving teacher: ${teacherName}`);
                row.style.opacity = '0.5';
                e.target.innerText = "Approved";
                e.target.style.backgroundColor = "#64748b";
                e.target.disabled = true;
            }
        });
    });

    // 3. AD MANAGEMENT LOGIC (For ads.html)
    const saveAdBtn = document.querySelector('.save-btn');
    if (saveAdBtn) {
        saveAdBtn.addEventListener('click', () => {
            const adCode = document.querySelector('textarea').value;
            // Logic to save adCode to Firebase/Local Storage
            alert("Advertisement settings saved successfully!");
            console.log("New Ad Script:", adCode);
        });
    }

    // 4. GLOBAL SETTINGS TOGGLES (For settings.html)
    const toggles = document.querySelectorAll('.toggle-btn');
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            const settingName = btn.closest('.settings-item').querySelector('h4').innerText;
            const status = btn.classList.contains('active') ? "Enabled" : "Disabled";
            console.log(`${settingName} is now ${status}`);
        });
    });
});

/**
 * FIREBASE INTEGRATION (Placeholder)
 * Uncomment and add your config if using Firebase
 */
/*
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-app.js";
const firebaseConfig = { ... };
const app = initializeApp(firebaseConfig);
*/