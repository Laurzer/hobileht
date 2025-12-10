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
    'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1426604966848-d7adac402bff?w=800&h=1000&fit=crop',
    'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=1000&fit=crop'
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
