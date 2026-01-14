// DOM Elements
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById('backToTop');
const tournamentForm = document.getElementById('tournament-form');
const successModal = document.getElementById('successModal');
const closeModal = document.getElementById('closeModal');
const confirmModal = document.getElementById('confirmModal');
const successModalElement = document.getElementById('successModal');

// Mobile Menu Toggle
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    const icon = mobileMenuBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileMenuBtn.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form submission
tournamentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const playerName = document.getElementById('player-name').value;
    const tournamentType = document.getElementById('tournament-type').value;
    const playerId = document.getElementById('player-id').value;
    const phone = document.getElementById('phone').value;
    const heroMain = document.getElementById('hero-main').value;
    
    // Validate form
    if (!playerName || !tournamentType || !playerId || !phone || !heroMain) {
        alert('Harap isi semua field yang wajib diisi!');
        return;
    }
    
    // In a real application, you would send this data to a server
    // For this demo, we'll just show the success modal
    console.log('Form submitted:', {
        playerName,
        tournamentType,
        playerId,
        phone,
        heroMain
    });
    
    // Show success modal
    successModal.style.display = 'flex';
    
    // Reset form
    tournamentForm.reset();
});

// Close modal functions
closeModal.addEventListener('click', () => {
    successModal.style.display = 'none';
});

confirmModal.addEventListener('click', () => {
    successModal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === successModal) {
        successModal.style.display = 'none';
    }
});

// Tournament type price calculation
const tournamentTypeSelect = document.getElementById('tournament-type');
const feeDisplay = document.createElement('div');
feeDisplay.className = 'fee-display';
feeDisplay.style.marginTop = '10px';
feeDisplay.style.fontWeight = 'bold';
feeDisplay.style.color = 'var(--accent)';

tournamentTypeSelect.parentNode.appendChild(feeDisplay);

tournamentTypeSelect.addEventListener('change', function() {
    const value = this.value;
    let fee = '';
    
    switch(value) {
        case '2v2':
            fee = 'Biaya: Rp 3.000';
            break;
        case '1v1':
            fee = 'Biaya: Rp 3.000';
            break;
        case 'both':
            fee = 'Biaya: Rp 5.000';
            break;
        default:
            fee = '';
    }
    
    feeDisplay.textContent = fee;
});

// Add animation to cards on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.tournament-card, .prize-card, .organizer-content, .registration-form, .registration-info').forEach(el => {
    observer.observe(el);
});

// Add some interactive effects
document.querySelectorAll('.btn-register, .btn-hero, .btn-submit').forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = '';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Initialize the page with some animations
window.addEventListener('load', () => {
    // Add a fade-in effect to the hero section
    document.querySelector('.hero-content').style.opacity = '0';
    document.querySelector('.hero-content').style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        document.querySelector('.hero-content').style.transition = 'opacity 1s ease, transform 1s ease';
        document.querySelector('.hero-content').style.opacity = '1';
        document.querySelector('.hero-content').style.transform = 'translateY(0)';
    }, 300);
    
    // Add a pulse animation to the registration button
    const registerBtn = document.querySelector('.btn-hero');
    setInterval(() => {
        registerBtn.classList.toggle('pulse');
    }, 3000);
});

// Add a simple countdown timer for the tournament (example)
const countdownElement = document.createElement('div');
countdownElement.className = 'countdown';
countdownElement.innerHTML = `
    <h3>Pendaftaran Ditutup Dalam:</h3>
    <div class="countdown-timer">
        <div class="countdown-item">
            <span class="countdown-number" id="days">00</span>
            <span class="countdown-label">Hari</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number" id="hours">00</span>
            <span class="countdown-label">Jam</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number" id="minutes">00</span>
            <span class="countdown-label">Menit</span>
        </div>
        <div class="countdown-item">
            <span class="countdown-number" id="seconds">00</span>
            <span class="countdown-label">Detik</span>
        </div>
    </div>
`;

// Style for countdown
const countdownStyles = `
    .countdown {
        background: linear-gradient(to right, rgba(255, 70, 85, 0.1), rgba(0, 201, 255, 0.1));
        padding: 20px;
        border-radius: 10px;
        margin: 30px 0;
        text-align: center;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    .countdown h3 {
        margin-bottom: 15px;
        color: var(--light);
    }
    .countdown-timer {
        display: flex;
        justify-content: center;
        gap: 15px;
    }
    .countdown-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        min-width: 70px;
    }
    .countdown-number {
        font-family: 'Orbitron', sans-serif;
        font-size: 2rem;
        font-weight: 900;
        color: var(--accent);
        background-color: rgba(0, 0, 0, 0.3);
        padding: 10px;
        border-radius: 8px;
        min-width: 60px;
        text-align: center;
    }
    .countdown-label {
        margin-top: 5px;
        font-size: 0.8rem;
        color: var(--gray);
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    @media (max-width: 768px) {
        .countdown-timer {
            gap: 10px;
        }
        .countdown-item {
            min-width: 60px;
        }
        .countdown-number {
            font-size: 1.5rem;
            min-width: 50px;
        }
    }
    
    @media (max-width: 576px) {
        .countdown-timer {
            gap: 5px;
        }
        .countdown-item {
            min-width: 50px;
        }
        .countdown-number {
            font-size: 1.2rem;
            min-width: 40px;
        }
    }
`;

// Add countdown to the page
const styleElement = document.createElement('style');
styleElement.textContent = countdownStyles;
document.head.appendChild(styleElement);

// Insert countdown after hero section
document.querySelector('.hero').insertAdjacentElement('afterend', countdownElement);

// Countdown timer logic
function updateCountdown() {
    // Set tournament end date (example: 7 days from now)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    
    const now = new Date().getTime();
    const timeLeft = endDate - now;
    
    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
    
    document.getElementById('days').textContent = days.toString().padStart(2, '0');
    document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
    document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call