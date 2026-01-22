// Smooth scroll for anchor links
document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Contact form submission
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form data
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // Simple validation (already handled by required attributes)
    if (name && email && phone && message) {
        // In a real application, this would send data to a server
        // For this demo, we'll show an alert and redirect to WhatsApp
        alert('Obrigado pela sua mensagem! Entraremos em contato em breve.');
        
        // Clear form
        this.reset();
        
        // Optionally redirect to WhatsApp
        // window.open('https://wa.me/1234567890?text=Ol%C3%A1%20PawCare%2C%20enviei%20um%20formul%C3%A1rio%20de%20contato.', '_blank');
    }
});

// Scroll-triggered animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

