// Main JavaScript functionality
document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const mainNav = document.querySelector(".main-nav")
  const headerContent = document.querySelector(".header-content")
  const topBarRight = document.querySelector(".top-bar-right")
  const langWrap = document.querySelector(".lang-select-wrap")

  function placeLanguage() {
    if (!langWrap || !headerContent) return
    if (window.innerWidth < 768) {
      if (!langWrap.classList.contains("lang-in-header")) {
        langWrap.classList.add("lang-in-header")
        // insert before the hamburger so order is: Logo | Language | Hamburger
        if (mobileMenuToggle) headerContent.insertBefore(langWrap, mobileMenuToggle)
        else headerContent.appendChild(langWrap)
      }
    } else if (topBarRight) {
      if (langWrap.classList.contains("lang-in-header")) {
        langWrap.classList.remove("lang-in-header")
      }
      if (!topBarRight.contains(langWrap)) topBarRight.appendChild(langWrap)
    }
  }
  placeLanguage()
  window.addEventListener("resize", placeLanguage)

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("active")

      // Animate hamburger menu
      const spans = this.querySelectorAll("span")
      spans.forEach((span, index) => {
        if (mainNav.classList.contains("active")) {
          if (index === 0) span.style.transform = "rotate(45deg) translate(5px, 5px)"
          if (index === 1) span.style.opacity = "0"
          if (index === 2) span.style.transform = "rotate(-45deg) translate(7px, -6px)"
        } else {
          span.style.transform = "none"
          span.style.opacity = "1"
        }
      })
    })
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href")
      if (targetId === "#") return

      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        e.preventDefault()

        const headerHeight =
          document.querySelector(".header").offsetHeight + document.querySelector(".top-bar").offsetHeight

        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })

        // Close mobile menu if open
        if (mainNav && mainNav.classList.contains("active")) {
          mainNav.classList.remove("active")
          const spans = mobileMenuToggle.querySelectorAll("span")
          spans.forEach((span) => {
            span.style.transform = "none"
            span.style.opacity = "1"
          })
        }
      }
    })
  })

  // Header scroll effect
  const header = document.querySelector(".header")
  const topBar = document.querySelector(".top-bar")

  if (header && topBar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        header.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.15)"
      } else {
        header.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.1)"
      }
    })
  }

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
  if (!document.querySelector("#ripple-styles")) {
    const style = document.createElement("style")
    style.id = "ripple-styles"
    style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `
    document.head.appendChild(style)
  }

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
  const animatedElements = document.querySelectorAll(
    ".service-card, .info-card, .gallery-image, .value-card, .team-member, .opportunity-card, .partnership-card, .story-card",
  )

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(30px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })

  // Form validation helper
  window.validateForm = (form) => {
    const requiredFields = form.querySelectorAll("[required]")
    let isValid = true

    requiredFields.forEach((field) => {
      const formGroup = field.closest(".form-group")

      if (!field.value.trim()) {
        formGroup.classList.add("error")
        formGroup.classList.remove("success")
        isValid = false

        // Add error message if not exists
        if (!formGroup.querySelector(".error-message")) {
          const errorMsg = document.createElement("div")
          errorMsg.className = "error-message"
          errorMsg.textContent = "This field is required"
          formGroup.appendChild(errorMsg)
        }
      } else {
        formGroup.classList.remove("error")
        formGroup.classList.add("success")

        // Remove error message
        const errorMsg = formGroup.querySelector(".error-message")
        if (errorMsg) {
          errorMsg.remove()
        }
      }
    })

    return isValid
  }

  // Email validation helper
  window.validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Phone validation helper
  window.validatePhone = (phone) => {
    const phoneRegex = /^[+]?[1-9][\d]{0,15}$/
    return phoneRegex.test(phone.replace(/\s/g, ""))
  }

  // Show success message
  window.showSuccessMessage = (message, duration = 5000) => {
    const successDiv = document.createElement("div")
    successDiv.className = "success-notification"
    successDiv.innerHTML = `
            <div class="notification-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="20,6 9,17 4,12"/>
                </svg>
                <span>${message}</span>
                <button class="close-notification">&times;</button>
            </div>
        `

    // Add styles if not exists
    if (!document.querySelector("#notification-styles")) {
      const style = document.createElement("style")
      style.id = "notification-styles"
      style.textContent = `
                .success-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #28a745;
                    color: white;
                    padding: 15px 20px;
                    border-radius: 8px;
                    box-shadow: 0 5px 20px rgba(40, 167, 69, 0.3);
                    z-index: 10000;
                    animation: slideInRight 0.3s ease;
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                
                .notification-content svg {
                    width: 20px;
                    height: 20px;
                }
                
                .close-notification {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                    margin-left: 10px;
                }
                
                @keyframes slideInRight {
                    from {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
            `
      document.head.appendChild(style)
    }

    document.body.appendChild(successDiv)

    // Auto remove
    setTimeout(() => {
      successDiv.remove()
    }, duration)

    // Manual close
    successDiv.querySelector(".close-notification").addEventListener("click", () => {
      successDiv.remove()
    })
  }

  // Show error message
  window.showErrorMessage = (message, duration = 5000) => {
    const errorDiv = document.createElement("div")
    errorDiv.className = "error-notification"
    errorDiv.innerHTML = `
            <div class="notification-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                <span>${message}</span>
                <button class="close-notification">&times;</button>
            </div>
        `

    // Add styles if not exists
    if (!document.querySelector("#error-notification-styles")) {
      const style = document.createElement("style")
      style.id = "error-notification-styles"
      style.textContent = `
                .error-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #dc3545;
                    color: white;
                    padding: 15px 20px;
                    border-radius: 8px;
                    box-shadow: 0 5px 20px rgba(220, 53, 69, 0.3);
                    z-index: 10000;
                    animation: slideInRight 0.3s ease;
                }
            `
      document.head.appendChild(style)
    }

    document.body.appendChild(errorDiv)

    // Auto remove
    setTimeout(() => {
      errorDiv.remove()
    }, duration)

    // Manual close
    errorDiv.querySelector(".close-notification").addEventListener("click", () => {
      errorDiv.remove()
    })
  }

  function buildOverlayIfNeeded() {
    let overlay = document.querySelector(".mobile-overlay")
    if (overlay) return overlay

    overlay = document.createElement("div")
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

    // Fill nav links from the desktop nav
    const srcLinks = document.querySelectorAll(".main-nav a")
    const linksContainer = overlay.querySelector(".nav-links")
    srcLinks.forEach((a) => linksContainer.appendChild(a.cloneNode(true)))

    // Add contact info from the (hidden) top bar
    const contactInfo = document.querySelector(".contact-info")
    if (contactInfo) {
      overlay.querySelector(".contact").innerHTML = contactInfo.outerHTML
    }

    // Close interactions
    const closeBtn = overlay.querySelector(".drawer-close")
    const closeOverlay = () => {
      overlay.classList.remove("open")
      document.body.classList.remove("no-scroll")
      // reset hamburger to three bars
      if (mobileMenuToggle) {
        const spans = mobileMenuToggle.querySelectorAll("span")
        spans.forEach((span) => {
          span.style.transform = "none"
          span.style.opacity = "1"
        })
      }
    }
    closeBtn.addEventListener("click", closeOverlay)
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay()
    })
    overlay.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeOverlay))

    return overlay
  }

  function toggleOverlay() {
    if (window.innerWidth >= 768) return
    const overlay = buildOverlayIfNeeded()
    const isOpen = overlay.classList.contains("open")

    if (isOpen) {
      overlay.classList.remove("open")
      document.body.classList.remove("no-scroll")
    } else {
      overlay.classList.add("open")
      document.body.classList.add("no-scroll")
    }

    // Animate hamburger bars
    if (mobileMenuToggle) {
      const spans = mobileMenuToggle.querySelectorAll("span")
      spans.forEach((span, index) => {
        if (!isOpen) {
          if (index === 0) span.style.transform = "rotate(45deg) translate(5px, 5px)"
          if (index === 1) span.style.opacity = "0"
          if (index === 2) span.style.transform = "rotate(-45deg) translate(7px, -6px)"
        } else {
          span.style.transform = "none"
          span.style.opacity = "1"
        }
      })
    }
  }

  if (mobileMenuToggle) mobileMenuToggle.addEventListener("click", toggleOverlay)

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      const overlay = document.querySelector(".mobile-overlay")
      if (overlay) overlay.classList.remove("open")
      document.body.classList.remove("no-scroll")
    }
  })

  // Replace YOUR_FORMSPREE_ID with your actual Formspree form ID from formspree.io
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID"

  /**
   * Serialize a form to a plain object.
   */
  function serializeForm(form) {
    const data = {}
    const formData = new FormData(form)
    formData.forEach((value, key) => {
      if (data[key] !== undefined) {
        // handle multiple same-name fields (e.g., checkboxes)
        if (!Array.isArray(data[key])) data[key] = [data[key]]
        data[key].push(value)
      } else {
        data[key] = value
      }
    })
    return data
  }

  /**
   * Submit a form to Formspree. Returns true on success, false on failure.
   * Adds all fields plus any extra object key/values passed in.
   */
  window.submitFormspree = async function submitFormspree(form, extra = {}) {
    if (!FORMSPREE_ENDPOINT || FORMSPREE_ENDPOINT.includes("YOUR_FORMSPREE_ID")) {
      window.showErrorMessage?.("Form submission endpoint is not configured. Please add your Formspree ID.")
      return false
    }

    try {
      const body = { ...serializeForm(form), ...extra }
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(Object.assign(document.createElement("form"), { elements: [] })),
      })

      // If Formspree doesn't accept JSON, post FormData:
      // Rebuild FormData so Formspree receives native form fields
      const fd = new FormData()
      Object.entries(body).forEach(([k, v]) => {
        if (Array.isArray(v)) v.forEach((vv) => fd.append(k, vv))
        else fd.append(k, v)
      })

      const res2 = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      })

      if (res2.ok) return true

      const errText = await res2.text()
      console.log("[v0] Formspree error response:", errText)
      return false
    } catch (err) {
      console.log("[v0] Formspree submission error:", err?.message || err)
      return false
    }
  }

  console.log("Main JavaScript loaded successfully")
})
