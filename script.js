// Smooth scrolling for navigation links in a horizontal layout
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const container = document.querySelector('.gallery-container');
            container.scrollTo({
                left: targetElement.offsetLeft,
                behavior: 'smooth'
            });
        }
    });
});

// Translate vertical mouse wheel scrolling into horizontal scrolling
const container = document.querySelector('.gallery-container');
container.addEventListener('wheel', (e) => {
    // Prevent default vertical scroll unless user is scrolling very fast
    e.preventDefault();
    container.scrollBy({
        left: e.deltaY * 2.5, // Scroll speed multiplier
        behavior: 'smooth'
    });
}, { passive: false });

// Function for the image click (onclick="toggleArtInfo()")
function toggleArtInfo() {
    // Finds the specific room section containing the clicked image
    const currentRoom = event.currentTarget.closest(".gallery-room");
    const artInfo = currentRoom.querySelector(".art-info-hidden");
    
    artInfo.classList.toggle("show");
}

// Logic for the buttons (Replaces the single ID with a class for multiple rooms)
// Note: In your HTML, change id="toggleArtBtn" to class="toggleArtBtn"
const toggleButtons = document.querySelectorAll(".toggleArtBtn");

toggleButtons.forEach(btn => {
    btn.addEventListener("click", function () {
        // Finds the specific room section containing this specific button
        const currentRoom = this.closest(".gallery-room");
        const artInfo = currentRoom.querySelector(".art-info-hidden");
        
        artInfo.classList.toggle("show");
        
        // Update text based on state for this specific button
        this.textContent = artInfo.classList.contains("show") 
            ? "Hide Art Info" 
            : "Show Art Info";
    });
});

// 3D Tilt Effect on Paintings
document.querySelectorAll('.art-piece .frame').forEach(frame => {
    frame.addEventListener('mousemove', e => {
        const rect = frame.getBoundingClientRect();
        const x = e.clientX - rect.left; // x position within the element
        const y = e.clientY - rect.top; // y position within the element
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Calculate rotation based on mouse position
        const rotateX = ((y - centerY) / centerY) * -10; // Max tilt 10 deg
        const rotateY = ((x - centerX) / centerX) * 10;
        
        frame.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        frame.style.transition = 'transform 0.1s ease-out';
    });
    
    frame.addEventListener('mouseleave', () => {
        frame.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        frame.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
});

// Scroll-Triggered Fade Animations
const observerOptions = {
    root: document.querySelector('.gallery-container'),
    rootMargin: '0px',
    threshold: 0.5 // Trigger when 50% of the room is visible
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        } else {
            // Remove class to animate again when scrolling back
            entry.target.classList.remove('in-view');
        }
    });
}, observerOptions);

document.querySelectorAll('.gallery-room').forEach(room => {
    observer.observe(room);
});

// 1. Dynamic Interactive Spotlight
document.addEventListener('mousemove', (e) => {
    // Calculate mouse position relative to the center of the screen
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
    document.documentElement.style.setProperty('--mouseX', mouseX);
    document.documentElement.style.setProperty('--mouseY', mouseY);
});

// 2. Parallax Wall Text
const galleryContainer = document.querySelector('.gallery-container');
galleryContainer.addEventListener('scroll', () => {
    document.querySelectorAll('.gallery-room').forEach(room => {
        const rect = room.getBoundingClientRect();
        // Check if room is visible in the viewport
        if (rect.left < window.innerWidth && rect.right > 0) {
            // Calculate progress of room across screen: -1 (left edge) to 1 (right edge)
            const progress = rect.left / window.innerWidth;
            
            const txtLeft = room.querySelector('.txt.left');
            const txtRight = room.querySelector('.txt.right');
            
            if (txtLeft) {
                txtLeft.style.setProperty('--parallax', `${progress * 150}px`);
            }
            if (txtRight) {
                txtRight.style.setProperty('--parallax', `${progress * 150}px`);
            }
        }
    });
});
