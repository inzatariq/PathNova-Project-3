const BASE_URL = "http://localhost:5000"; 

document.addEventListener("DOMContentLoaded", () => {
    checkServerStatus();
    fetchCandidates();

    const form = document.getElementById("candidateForm");
    if (form) form.addEventListener("submit", registerCandidate);

    const contactForm = document.getElementById("contactForm");
    if (contactForm) contactForm.addEventListener("submit", handleContactSubmit);

    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) newsletterForm.addEventListener("submit", handleNewsletterSubmit);

    setInterval(checkServerStatus, 10000);
});

// 0. Live Backend Server Status Checker
async function checkServerStatus() {
    const statusDot = document.querySelector(".status-dot");
    const statusText = document.querySelector(".status-text");
    
    if (!statusDot || !statusText) return;

    try {
        const response = await fetch(`${BASE_URL}/health`);
        
        if (response.ok) {
            statusDot.style.backgroundColor = "#10B981"; 
            statusDot.style.boxShadow = "0 0 8px #10B981";
            statusText.innerText = "Server Online";
        } else {
            throw new Error("Server response error");
        }
    } catch (error) {
        statusDot.style.backgroundColor = "#EF4444"; 
        statusDot.style.boxShadow = "0 0 8px #EF4444";
        statusText.innerText = "Server Offline";
    }
}

// 1. Fetch all candidates
async function fetchCandidates() {
    const listContainer = document.getElementById("candidateList") || document.querySelector(".candidate-grid");
    if (!listContainer) return;

    try {
        const response = await fetch(`${BASE_URL}/candidates`);
        const result = await response.json();

        if (result.success && result.data && result.data.length > 0) {
            listContainer.innerHTML = result.data.map(candidate => `
                <div class="candidate-card">
                    <span class="candidate-badge">${candidate.career}</span>
                    <h3>${candidate.fullName}</h3>
                    <p><i class="fa-solid fa-envelope"></i> ${candidate.email}</p>
                    <button class="delete-btn" onclick="deleteCandidate('${candidate._id}')">
                        <i class="fa-solid fa-trash"></i> Delete Record
                    </button>
                </div>
            `).join(''); 
        } else {
            listContainer.innerHTML = `<p style="text-align:center; grid-column: 1/-1; color: #64748B; width: 100%;">No candidates registered yet.</p>`;
        }
    } catch (error) {
        console.error("Error fetching candidates:", error);
        listContainer.innerHTML = `<p style="text-align:center; grid-column: 1/-1; color: #EF4444; width: 100%;">Failed to load directory from server.</p>`;
    }
}

// 2. Register New Candidate
async function registerCandidate(e) {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const career = document.getElementById("career").value;

    try {
        const response = await fetch(`${BASE_URL}/candidates`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ fullName, email, career })
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast(result.message || "Candidate registered successfully!", "success");
            document.getElementById("candidateForm").reset(); 
            fetchCandidates(); 
        } else {
            showToast(result.message || "Registration failed.", "error");
        }
    } catch (error) {
        console.error("Error submitting form:", error);
        showToast("Server Connection Failed.", "error");
    }
}

// 3. Delete Candidate Record
async function deleteCandidate(id) {
    if (!confirm("Are you sure you want to delete this candidate?")) return;

    try {
        const response = await fetch(`${BASE_URL}/candidates/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (response.ok && result.success) {
            showToast(result.message || "Record deleted.", "success");
            fetchCandidates(); 
        } else {
            showToast(result.message || "Failed to delete.", "error");
        }
    } catch (error) {
        console.error("Error deleting candidate:", error);
        showToast("Server Connection Error.", "error");
    }
}

// 4. Contact Form Handler
function handleContactSubmit(e) {
    e.preventDefault();
    showToast("Thank you for contacting PathNova! Message sent.", "success");
    e.target.reset();
}

// 5. Newsletter Form Handler 
function handleNewsletterSubmit(e) {
    e.preventDefault();
    showToast("Successfully subscribed to our newsletter!", "success");
    e.target.reset();
}

// 6. Custom Alert Toast Handler 
function showToast(message, type) {
    alert(`${type.toUpperCase()}: ${message}`);
}