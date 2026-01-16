// Get Involved page functionality
document.addEventListener("DOMContentLoaded", () => {
  // Volunteer form handling
  const volunteerForm = document.getElementById("volunteerForm")

  function validateForm(form) {
    let isValid = true
    const inputs = form.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      if (!validateField(input)) {
        isValid = false
      }
    })
    return isValid
  }

  if (volunteerForm) {
    volunteerForm.addEventListener("submit", async function (e) {
      e.preventDefault()

      // Validate interests checkboxes
      const interests = this.querySelectorAll('input[name="interests"]:checked')
      if (interests.length === 0) {
        showErrorMessage("Please select at least one area of interest.")
        return
      }

      if (validateForm(this)) {
        // Actually submit to Formspree and show confirmation
        const submitButton = this.querySelector('button[type="submit"]')
        const originalText = submitButton.textContent

        submitButton.textContent = "Submitting..."
        submitButton.disabled = true

        const extra = {
          _subject: "New Volunteer Application",
          form_name: "Volunteer Form",
          page: window.location.href,
        }

        const ok = await window.submitFormspree?.(this, extra)

        if (ok) {
          showSuccessMessage(
            "Thank you for your volunteer application! We will review your information and contact you within 3-5 business days.",
          )
          this.reset()

          // Remove validation classes
          this.querySelectorAll(".form-group").forEach((group) => {
            group.classList.remove("success", "error")
          })
        } else {
          showErrorMessage("There was a problem submitting your application. Please try again later.")
        }

        submitButton.textContent = originalText
        submitButton.disabled = false
      }
    })

    // Real-time validation
    const inputs = volunteerForm.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })
    })
  }

  // Smooth scrolling for internal links
  const internalLinks = document.querySelectorAll('a[href^="#"]')
  internalLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href")
      if (targetId === "#") return

      const targetSection = document.querySelector(targetId)
      if (targetSection) {
        e.preventDefault()

        const headerHeight =
          document.querySelector(".header").offsetHeight + document.querySelector(".top-bar").offsetHeight

        const targetPosition = targetSection.offsetTop - headerHeight - 20

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Field validation function
  function validateField(field) {
    const formGroup = field.closest(".form-group")
    const value = field.value.trim()

    // Remove existing messages
    const existingMessage = formGroup.querySelector(".error-message, .success-message")
    if (existingMessage) {
      existingMessage.remove()
    }

    // Reset classes
    formGroup.classList.remove("error", "success")

    if (field.hasAttribute("required") && !value) {
      formGroup.classList.add("error")
      addMessage(formGroup, "This field is required", "error")
      return false
    }

    // Email validation
    if (field.type === "email" && value) {
      if (!validateEmail(value)) {
        formGroup.classList.add("error")
        addMessage(formGroup, "Please enter a valid email address", "error")
        return false
      }
    }

    // Phone validation
    if (field.type === "tel" && value) {
      if (!validatePhone(value)) {
        formGroup.classList.add("error")
        addMessage(formGroup, "Please enter a valid phone number", "error")
        return false
      }
    }

    if (value) {
      formGroup.classList.add("success")
    }

    return true
  }

  function addMessage(formGroup, message, type) {
    const messageDiv = document.createElement("div")
    messageDiv.className = `${type}-message`
    messageDiv.textContent = message
    formGroup.appendChild(messageDiv)
  }

  // Card hover effects
  const cards = document.querySelectorAll(".help-option, .opportunity-card, .partnership-card, .story-card")

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(-5px)"
    })
  })

  console.log("Get Involved page JavaScript loaded successfully")
})

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

function validatePhone(phone) {
  const re = /^\d{10}$/
  return re.test(phone)
}

function showErrorMessage(message) {
  alert(message)
}

function showSuccessMessage(message) {
  alert(message)
}
