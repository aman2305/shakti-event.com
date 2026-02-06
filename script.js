// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Add click event to nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            navigateTo(sectionId);
        });
    });

    // Handle hash-based navigation
    if (window.location.hash) {
        const sectionId = window.location.hash.slice(1);
        navigateTo(sectionId);
    }
});

function navigateTo(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show the selected section
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
        window.location.hash = sectionId;
    }

    // Update nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });

    // Scroll to top
    window.scrollTo(0, 0);
}

// Add smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !href.startsWith('http')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Add copy to clipboard functionality for location info
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Copied: ' + text);
    }).catch(err => {
        console.error('Could not copy text: ', err);
    });
}

// Search functionality (optional enhancement)
function searchReserves(query) {
    const reserves = document.querySelectorAll('.gate-card');
    const lowerQuery = query.toLowerCase();

    reserves.forEach(reserve => {
        const text = reserve.textContent.toLowerCase();
        if (text.includes(lowerQuery)) {
            reserve.style.display = 'block';
        } else {
            reserve.style.display = 'none';
        }
    });
}

// Make navigateTo function globally accessible
window.navigateTo = navigateTo;
