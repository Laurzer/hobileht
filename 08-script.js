// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
    // Close dropdown if open
    closeDropdown();
}

// Toggle dropdown menu
function toggleDropdown(event) {
    if (event) {
        event.preventDefault();
        event.stopPropagation();
    }
    
    const dropdown = document.querySelector('.dropdown');
    const menu = document.getElementById('galleryDropdown');
    
    if (dropdown && menu) {
        dropdown.classList.toggle('active');
        menu.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(event) {
    const dropdown = document.querySelector('.dropdown');
    const menu = document.getElementById('galleryDropdown');
    
    if (dropdown && menu && !event.target.closest('.dropdown')) {
        dropdown.classList.remove('active');
        menu.classList.remove('show');
    }
});

// Close dropdown function
function closeDropdown() {
    const dropdown = document.querySelector('.dropdown');
    const menu = document.getElementById('galleryDropdown');
    
    if (dropdown && menu) {
        dropdown.classList.remove('active');
        menu.classList.remove('show');
    }
}

// Add scroll event listener for navbar background
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.opacity = '0.95';
    } else {
        navbar.style.opacity = '1';
    }
});

// Showcase Image Rotation
const showcaseImages = [
    'photos/Avalehe pildid/5D0A900A-AFBF-4DCB-8716-AD05478D05EC_1_201_a.jpeg',
    'photos/Avalehe pildid/7B6FB87E-BC2C-4F21-BD13-A9A026C6A929.jpeg',
    'photos/Avalehe pildid/85C247F1-9B9B-4856-99ED-E7D9521A86DB.jpeg',
    'photos/Avalehe pildid/moon.jpg',
    'photos/Avalehe pildid/winter.jpg'
];

let currentRotationIndex = 0;

function rotateShowcaseImages() {
    const bars = document.querySelectorAll('.bar');
    
    bars.forEach((bar, barIndex) => {
        // Calculate which image should be in this bar position
        const imageIndex = (currentRotationIndex + barIndex) % showcaseImages.length;
        bar.style.backgroundImage = `url('${showcaseImages[imageIndex]}')`;
    });
    
    // Move to next rotation
    currentRotationIndex = (currentRotationIndex + 1) % showcaseImages.length;
}

// Start rotation when page loads
window.addEventListener('load', function() {
    // Set initial images
    rotateShowcaseImages();
    
    // Rotate every 3 seconds
    setInterval(rotateShowcaseImages, 3000);
});
