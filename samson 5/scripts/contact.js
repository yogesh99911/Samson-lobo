// Contact page functionality
document.addEventListener("DOMContentLoaded", () => {
  // Contact form handling
  const contactForm = document.getElementById("contactForm")

  // Declare validateForm function
  function validateForm(form) {
    let isValid = true
    form.querySelectorAll(".form-group").forEach((group) => {
      const field = group.querySelector("input, select, textarea")
      if (!validateField(field)) {
        isValid = false
      }
    })
    return isValid
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async function (e) {
      e.preventDefault()

      if (validateForm(this)) {
        // Simulate form submission
        const submitButton = this.querySelector('button[type="submit"]')
        const originalText = submitButton.textContent

        submitButton.textContent = "Sending..."
        submitButton.disabled = true

        // Build helpful meta fields for email
        const extra = {
          _subject: "New Contact Form Submission",
          form_name: "Contact Form",
          page: window.location.href,
        }

        const ok = await window.submitFormspree?.(this, extra)

        if (ok) {
          showSuccessMessage("Thank you for your message! We will get back to you within 24 hours.")
          this.reset()
          // Remove validation classes
          this.querySelectorAll(".form-group").forEach((group) => {
            group.classList.remove("success", "error")
          })
        } else {
          showErrorMessage("There was a problem sending your message. Please try again later.")
        }

        submitButton.textContent = originalText
        submitButton.disabled = false
      }
    })

    // Real-time validation
    const inputs = contactForm.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })
    })
  }

  // FAQ functionality
  window.toggleFAQ = (button) => {
    const faqItem = button.closest(".faq-item")
    const isActive = faqItem.classList.contains("active")

    // Close all FAQ items
    document.querySelectorAll(".faq-item").forEach((item) => {
      item.classList.remove("active")
    })

    // Open clicked item if it wasn't active
    if (!isActive) {
      faqItem.classList.add("active")
    }
  }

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

  function showSuccessMessage(message) {
    const successMessageDiv = document.createElement("div")
    successMessageDiv.className = "success-message"
    successMessageDiv.textContent = message
    document.body.appendChild(successMessageDiv)

    setTimeout(() => {
      document.body.removeChild(successMessageDiv)
    }, 5000)
  }

  function showErrorMessage(message) {
    const errorMessageDiv = document.createElement("div")
    errorMessageDiv.className = "error-message"
    errorMessageDiv.textContent = message
    document.body.appendChild(errorMessageDiv)

    setTimeout(() => {
      document.body.removeChild(errorMessageDiv)
    }, 5000)
  }

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  function validatePhone(phone) {
    const re = /^\d{10}$/ // Simple regex for 10-digit phone numbers
    return re.test(phone)
  }

  console.log("Contact page JavaScript loaded successfully")
})
