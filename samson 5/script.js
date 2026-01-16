// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for anchor links
  const links = document.querySelectorAll('a[href^="#"]')

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerHeight =
          document.querySelector(".header").offsetHeight + document.querySelector(".top-bar").offsetHeight

        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Header scroll effect
  const header = document.querySelector(".header")
  const topBar = document.querySelector(".top-bar")

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)"
    } else {
      header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
    }
  })

  // Notice board carousel functionality
  let currentNoticeIndex = 0
  const notices = [
    {
      title: "Upcoming Event: Community Outreach Program",
      content: `Join us for our Community Outreach Program on April 15th, 2025! We'll be working hand-in-hand with local residents to address pressing needs, share resources, and offer support to those who need it most.
            
            <strong>Date:</strong> April 15th, 2025
            <strong>Time:</strong> 10:00 AM - 2:00 PM
            
            Whether you're looking to volunteer or simply learn more about the initiative, we'd love to have you! Together, we can make a lasting impact.`,
    },
    {
      title: "Health Camp: Free Medical Checkups",
      content: `We're organizing a free health camp for the community on April 22nd, 2025. Our team of qualified doctors will provide basic health checkups and consultations.
            
            <strong>Date:</strong> April 22nd, 2025
            <strong>Time:</strong> 9:00 AM - 4:00 PM
            
            Services include blood pressure monitoring, diabetes screening, and general health consultations. No appointment necessary - walk-ins welcome!`,
    },
    {
      title: "Educational Workshop: Digital Literacy",
      content: `Join our digital literacy workshop designed to help community members navigate the digital world with confidence.
            
            <strong>Date:</strong> April 29th, 2025
            <strong>Time:</strong> 2:00 PM - 5:00 PM
            
            Learn basic computer skills, internet safety, and how to access government services online. All materials provided. Limited seats available!`,
    },
    {
      title: "Volunteer Appreciation Day",
      content: `We're celebrating our amazing volunteers who make our work possible! Join us for a day of recognition and community building.
            
            <strong>Date:</strong> May 5th, 2025
            <strong>Time:</strong> 11:00 AM - 3:00 PM
            
            Includes lunch, awards ceremony, and planning session for upcoming projects. All current and prospective volunteers welcome!`,
    },
  ]

  function updateNotice(index) {
    const noticeText = document.querySelector(".notice-text")
    const indicators = document.querySelectorAll(".indicator")

    // Update content
    noticeText.innerHTML = `
            <h3>${notices[index].title}</h3>
            <p>${notices[index].content.replace(/\n\s*/g, "</p><p>")}</p>
        `

    // Update indicators
    indicators.forEach((indicator, i) => {
      indicator.classList.toggle("active", i === index)
    })
  }

  // Notice navigation buttons
  const prevBtn = document.querySelector(".prev-btn")
  const nextBtn = document.querySelector(".next-btn")

  prevBtn.addEventListener("click", () => {
    currentNoticeIndex = (currentNoticeIndex - 1 + notices.length) % notices.length
    updateNotice(currentNoticeIndex)
  })

  nextBtn.addEventListener("click", () => {
    currentNoticeIndex = (currentNoticeIndex + 1) % notices.length
    updateNotice(currentNoticeIndex)
  })

  // Auto-advance notice board every 8 seconds
  setInterval(() => {
    currentNoticeIndex = (currentNoticeIndex + 1) % notices.length
    updateNotice(currentNoticeIndex)
  }, 8000)

  // Gallery image hover effects
  const galleryImages = document.querySelectorAll(".gallery-image")

  galleryImages.forEach((image) => {
    image.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.05)"
      this.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.3)"
    })

    image.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1)"
      this.style.boxShadow = "none"
    })
  })

  // Service card hover effects
  const serviceCards = document.querySelectorAll(".service-card")

  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      if (!this.classList.contains("highlighted")) {
        this.style.boxShadow = "0 15px 40px rgba(255, 128, 0, 0.2)"
      }
    })

    card.addEventListener("mouseleave", function () {
      if (!this.classList.contains("highlighted")) {
        this.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)"
      }
    })
  })

  // Button click animations
  const buttons = document.querySelectorAll(".btn")

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Create ripple effect
      const ripple = document.createElement("span")
      const rect = this.getBoundingClientRect()
      const size = Math.max(rect.width, rect.height)
      const x = e.clientX - rect.left - size / 2
      const y = e.clientY - rect.top - size / 2

      ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `

      this.style.position = "relative"
      this.style.overflow = "hidden"
      this.appendChild(ripple)

      setTimeout(() => {
        ripple.remove()
      }, 600)
    })
  })

  // Add ripple animation keyframes
  const style = document.createElement("style")
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `
  document.head.appendChild(style)

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".service-card, .info-card, .gallery-image")

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Mobile menu toggle (if needed for smaller screens)
  const moveLanguageToHeader = () => {
    try {
      if (window.innerWidth > 768) return
      const header = document.querySelector(".header-content")
      const toggleBtn = document.querySelector(".mobile-menu-toggle")
      const existing = document.querySelector(".lang-in-header")
      const langBlock = document.querySelector(".top-bar .lang-select-wrap")

      if (!header || !toggleBtn || !langBlock) return

      // If not already moved, move lang into header before the hamburger
      if (!existing) {
        const wrap = document.createElement("div")
        wrap.className = "lang-in-header"
        wrap.appendChild(langBlock) // move node (not clone)
        header.insertBefore(wrap, toggleBtn)
      }
    } catch (err) {
      // console.log("[v0] moveLanguageToHeader error:", err)
    }
  }

  const restoreLanguageToTopbar = () => {
    try {
      if (window.innerWidth <= 768) return
      const topRight = document.querySelector(".top-bar-right")
      const movedWrap = document.querySelector(".lang-in-header")
      const inner = movedWrap?.querySelector(".lang-select-wrap")
      if (topRight && movedWrap && inner) {
        topRight.appendChild(inner) // move back to top bar on desktop
        movedWrap.remove()
      }
    } catch (err) {
      // console.log("[v0] restoreLanguageToTopbar error:", err)
    }
  }

  const buildOverlayIfNeeded = () => {
    if (document.querySelector(".mobile-overlay")) return

    const overlay = document.createElement("div")
    overlay.className = "mobile-overlay"
    overlay.innerHTML = `
      <div class="mobile-drawer" role="dialog" aria-modal="true">
        <div class="drawer-header">
          <div class="drawer-title">Menu</div>
          <button class="drawer-close" aria-label="Close">×</button>
        </div>
        <nav class="nav-links"></nav>
        <div class="contact"></div>
      </div>
    `
    document.body.appendChild(overlay)

    // Populate nav links: Home + main nav items
    const linksContainer = overlay.querySelector(".nav-links")
    const mainNav = document.querySelector(".main-nav")
    const homeTop = document.querySelector(".top-bar-right .nav-link")

    if (homeTop) {
      linksContainer.appendChild(homeTop.cloneNode(true))
    }
    if (mainNav) {
      mainNav.querySelectorAll("a").forEach((a) => {
        linksContainer.appendChild(a.cloneNode(true))
      })
    }

    // Contact info at bottom
    const contactInfo = document.querySelector(".contact-info")
    if (contactInfo) {
      overlay.querySelector(".contact").innerHTML = contactInfo.outerHTML
    }

    // Close handlers
    const closeBtn = overlay.querySelector(".drawer-close")
    const closeOverlay = () => {
      overlay.classList.remove("open")
      document.body.classList.remove("no-scroll")
    }
    closeBtn.addEventListener("click", closeOverlay)
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay()
    })
    overlay.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeOverlay)
    })
  }

  const openOverlay = () => {
    buildOverlayIfNeeded()
    const overlay = document.querySelector(".mobile-overlay")
    if (overlay) {
      overlay.classList.add("open")
      document.body.classList.add("no-scroll")
    }
  }

  const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
      moveLanguageToHeader()
      const toggleBtn = document.querySelector(".mobile-menu-toggle")
      if (toggleBtn && !toggleBtn.dataset.bound) {
        toggleBtn.addEventListener("click", openOverlay)
        toggleBtn.dataset.bound = "true"
      }
    }
  }

  // Initialize mobile behavior
  createMobileMenu()

  // Cleanup on resize: close overlay and restore language on desktop
  const handleResize = () => {
    if (window.innerWidth > 768) {
      const overlay = document.querySelector(".mobile-overlay")
      if (overlay) {
        overlay.classList.remove("open")
        document.body.classList.remove("no-scroll")
      }
      restoreLanguageToTopbar()
    } else {
      // Ensure header language/menu are ready after shrinking
      createMobileMenu()
    }
  }
  window.addEventListener("resize", handleResize)
})
