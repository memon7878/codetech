// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('codetech_logged_in');
        localStorage.removeItem('codetech_current_user');
        window.location.href = 'auth.html';
    }
}

// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 36, 99, 1)';
    } else {
        navbar.style.background = 'rgba(10, 36, 99, 0.95)';
    }
});

// Intersection Observer for Scroll Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Observe service cards
document.querySelectorAll('.service-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe portfolio items
document.querySelectorAll('.portfolio-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.9)';
    item.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
});

// Observe pricing cards
document.querySelectorAll('.pricing-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
    observer.observe(card);
});

// Initialize EmailJS (Optional - can be disabled)
const USE_EMAILJS = false; // Set to true if you have EmailJS configured

if (USE_EMAILJS) {
    (function() {
        emailjs.init("YOUR_PUBLIC_KEY"); // Replace with your EmailJS public key
    })();
}

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const websiteType = document.getElementById('websiteType').value;
    const message = document.getElementById('message').value;
    
    // Get checkbox values
    const sendEmail = document.getElementById('sendEmail').checked;
    const sendWhatsApp = document.getElementById('sendWhatsApp').checked;
    
    // Basic validation
    if (!name || !email || !websiteType || !message) {
        showNotification('Please fill in all required fields!', 'error');
        return;
    }
    
    // Check if at least one method is selected
    if (!sendEmail && !sendWhatsApp) {
        showNotification('Please select at least one contact method (Email or WhatsApp)!', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    // Show loading state
    const submitButton = contactForm.querySelector('.submit-button');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Processing...';
    submitButton.disabled = true;
    
    // Handle based on selected methods
    if (USE_EMAILJS && sendEmail) {
        // Use EmailJS if configured
        const templateParams = {
            from_name: name,
            from_email: email,
            phone: phone || 'Not provided',
            website_type: websiteType,
            message: message,
            to_email: 'ayan.memon7456@gmail.com'
        };
        
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
            .then(function(response) {
                console.log('SUCCESS!', response.status, response.text);
                showNotification('Thank you! Your message has been sent successfully!', 'success');
                contactForm.reset();
                
                // Send via WhatsApp if selected
                if (sendWhatsApp) {
                    setTimeout(() => {
                        sendViaWhatsApp(name, email, phone, websiteType, message);
                    }, 1000);
                }
            }, function(error) {
                console.log('FAILED...', error);
                showNotification('Oops! Something went wrong. Please try again or contact directly.', 'error');
            })
            .finally(function() {
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            });
    } else {
        // Direct method based on checkboxes
        if (sendEmail) {
            sendViaEmail(name, email, phone, websiteType, message, sendWhatsApp);
        } else if (sendWhatsApp) {
            // Only WhatsApp selected
            sendViaWhatsApp(name, email, phone, websiteType, message);
            showNotification('✅ Opening WhatsApp! Please send the message.', 'success');
            contactForm.reset();
        }
        
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }
});

// Function to send via email client
function sendViaEmail(name, email, phone, websiteType, message, alsoSendWhatsApp = false) {
    const subject = `🚀 New Website Inquiry from ${name} - ${websiteType}`;
    const body = `
Hello Ayan,

You have received a new website inquiry from your CodeTech portfolio!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📋 CLIENT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone || 'Not provided'}
💼 Website Type: ${websiteType}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💬 MESSAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

${message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📅 Sent on: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
🌐 Source: CodeTech Portfolio Website

Best regards,
CodeTech Contact System
    `;
    
    const mailtoLink = `mailto:ayan.memon7456@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show success message
    setTimeout(() => {
        if (alsoSendWhatsApp) {
            showNotification('✅ Email client opened! WhatsApp will open next...', 'success');
            // Also send via WhatsApp if checkbox was selected
            setTimeout(() => {
                sendViaWhatsApp(name, email, phone, websiteType, message);
            }, 1500);
        } else {
            showNotification('✅ Email client opened! Please send the message.', 'success');
        }
        contactForm.reset();
    }, 100);
}

// Function to send via WhatsApp
function sendViaWhatsApp(name, email, phone, websiteType, message) {
    const whatsappMessage = `🚀 *New Website Inquiry - CodeTech*

━━━━━━━━━━━━━━━━━━━━━━
📋 *CLIENT DETAILS*
━━━━━━━━━━━━━━━━━━━━━━

👤 *Name:* ${name}
📧 *Email:* ${email}
📱 *Phone:* ${phone || 'Not provided'}
💼 *Website Type:* ${websiteType}

━━━━━━━━━━━━━━━━━━━━━━
💬 *MESSAGE*
━━━━━━━━━━━━━━━━━━━━━━

${message}

━━━━━━━━━━━━━━━━━━━━━━

📅 *Date:* ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
🌐 *Source:* CodeTech Portfolio Website`;
    
    const whatsappLink = `https://wa.me/919978910787?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappLink, '_blank');
}

// Notification Function
function showNotification(message, type) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 2rem;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(400px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Append to body
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add hover effect to skill tags
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Typing Effect for Hero Title (Optional Enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment to enable typing effect
// window.addEventListener('load', () => {
//     const heroTitle = document.querySelector('.hero-title');
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 50);
// });

// Counter Animation for Pricing
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = '₹' + Math.floor(current).toLocaleString('en-IN');
    }, 16);
}

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-content');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Add active state to navigation based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Mouse tracking effect for hero section
const hero = document.querySelector('.hero');
if (hero) {
    hero.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const { offsetWidth, offsetHeight } = hero;
        
        const xPos = (clientX / offsetWidth - 0.5) * 20;
        const yPos = (clientY / offsetHeight - 0.5) * 20;
        
        const heroCircle = document.querySelector('.hero-circle');
        if (heroCircle) {
            heroCircle.style.transform = `translate(${xPos}px, ${yPos}px)`;
        }
    });
}

// Add cursor trail effect
let cursorTrail = [];
const maxTrailLength = 20;

document.addEventListener('mousemove', (e) => {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    document.body.appendChild(trail);
    
    cursorTrail.push(trail);
    
    if (cursorTrail.length > maxTrailLength) {
        const oldTrail = cursorTrail.shift();
        oldTrail.remove();
    }
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transform = 'scale(0)';
    }, 10);
    
    setTimeout(() => {
        trail.remove();
    }, 500);
});

// Add dynamic cursor trail styles
const style = document.createElement('style');
style.textContent = `
    .cursor-trail {
        position: fixed;
        width: 10px;
        height: 10px;
        background: radial-gradient(circle, rgba(255, 107, 53, 0.8), transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        transition: opacity 0.5s ease, transform 0.5s ease;
        transform: translate(-50%, -50%);
    }
`;
document.head.appendChild(style);

// Tilt effect for service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px) scale(1.03)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
    });
});

// Add number counter animation for stats
function createStatsCounter() {
    const statsHTML = `
        <div class="stats-section">
            <div class="stat-item">
                <div class="stat-number" data-target="50">0</div>
                <div class="stat-label">Projects Completed</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="100">0</div>
                <div class="stat-label">Happy Clients</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="5">0</div>
                <div class="stat-label">Years Experience</div>
            </div>
            <div class="stat-item">
                <div class="stat-number" data-target="24">0</div>
                <div class="stat-label">24/7 Support</div>
            </div>
        </div>
    `;
    
    const aboutSection = document.querySelector('.about .container');
    if (aboutSection) {
        aboutSection.insertAdjacentHTML('beforeend', statsHTML);
        
        // Animate counters when in view
        const statNumbers = document.querySelectorAll('.stat-number');
        const observerStats = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.target);
                    animateValue(entry.target, 0, target, 2000);
                    observerStats.unobserve(entry.target);
                }
            });
        });
        
        statNumbers.forEach(num => observerStats.observe(num));
    }
}

function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start) + (end === 24 ? '/7' : '+');
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Initialize stats counter
window.addEventListener('load', () => {
    createStatsCounter();
});

// Console message
console.log('%c🚀 Website Development Service by Ayan Memon', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%c📞 Contact: 9978910787', 'color: #0a2463; font-size: 14px;');
console.log('%c📧 Email: ayan.memon7456@gmail.com', 'color: #0a2463; font-size: 14px;');
