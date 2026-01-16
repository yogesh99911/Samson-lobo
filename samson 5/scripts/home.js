// Home page specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Notice board carousel functionality
    let currentNoticeIndex = 0;
    const notices = [
        {
            title: "Upcoming Event: Community Outreach Program",
            content: `Join us for our Community Outreach Program on April 15th, 2025! We'll be working hand-in-hand with local residents to address pressing needs, share resources, and offer support to those who need it most.
            
            <strong>Date:</strong> April 15th, 2025<br>
            <strong>Time:</strong> 10:00 AM - 2:00 PM
            
            Whether you're looking to volunteer or simply learn more about the initiative, we'd love to have you! Together, we can make a lasting impact.`
        },
        {
            title: "Health Camp: Free Medical Checkups",
            content: `We're organizing a free health camp for the community on April 22nd, 2025. Our team of qualified doctors will provide basic health checkups and consultations.
            
            <strong>Date:</strong> April 22nd, 2025<br>
            <strong>Time:</strong> 9:00 AM - 4:00 PM
            
            Services include blood pressure monitoring, diabetes screening, and general health consultations. No appointment necessary - walk-ins welcome!`
        },
        {
            title: "Educational Workshop: Digital Literacy",
            content: `Join our digital literacy workshop designed to help community members navigate the digital world with confidence.
            
            <strong>Date:</strong> April 29th, 2025<br>
            <strong>Time:</strong> 2:00 PM - 5:00 PM
            
            Learn basic computer skills, internet safety, and how to access government services online. All materials provided. Limited seats available!`
        },
        {
            title: "Volunteer Appreciation Day",
            content: `We're celebrating our amazing volunteers who make our work possible! Join us for a day of recognition and community building.
            
            <strong>Date:</strong> May 5th, 2025<br>
            <strong>Time:</strong> 11:00 AM - 3:00 PM
            
            Includes lunch, awards ceremony, and planning session for upcoming projects. All current and prospective volunteers welcome!`
        }
    ];

    function updateNotice(index) {
        const noticeText = document.querySelector('.notice-text');
        const indicators = document.querySelectorAll('.indicator');
        
        if (noticeText && indicators.length > 0) {
            // Update content
            noticeText.innerHTML = `
                <h3>${notices[index].title}</h3>
                <p>${notices[index].content}</p>
            `;
            
            // Update indicators
            indicators.forEach((indicator, i) => {
                indicator.classList.toggle('active', i === index);
            });
        }
    }

    // Notice navigation buttons
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', function() {
            currentNoticeIndex = (currentNoticeIndex - 1 + notices.length) % notices.length;
            updateNotice(currentNoticeIndex);
        });
        
        nextBtn.addEventListener('click', function() {
            currentNoticeIndex = (currentNoticeIndex + 1) % notices.length;
            updateNotice(currentNoticeIndex);
        });
    }

    // Auto-advance notice board every 8 seconds
    setInterval(function() {
        currentNoticeIndex = (currentNoticeIndex + 1) % notices.length;
        updateNotice(currentNoticeIndex);
    }, 8000);

    // Gallery image hover effects
    const galleryImages = document.querySelectorAll('.gallery-image');
    
    galleryImages.forEach(image => {
        image.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
        });
        
        image.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // Service card hover effects
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            if (!this.classList.contains('highlighted')) {
                this.style.boxShadow = '0 15px 40px rgba(255, 128, 0, 0.2)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('highlighted')) {
                this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }
        });
    });

    // Initialize first notice
    updateNotice(0);
    
    console.log('Home page JavaScript loaded successfully');
});
