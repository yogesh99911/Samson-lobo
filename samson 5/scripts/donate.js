// Donate page functionality
document.addEventListener("DOMContentLoaded", () => {
  const donationForm = document.getElementById("donationForm")
  let selectedAmount = 0

  // Amount button handling
  const amountButtons = document.querySelectorAll(".amount-btn")
  const customAmountInput = document.getElementById("customAmount")
  const customAmountDiv = document.querySelector(".custom-amount")
  const summaryAmount = document.getElementById("summaryAmount")
  const summaryTotal = document.getElementById("summaryTotal")

  amountButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      // Remove active class from all buttons
      amountButtons.forEach((btn) => btn.classList.remove("active"))

      if (this.classList.contains("custom-btn")) {
        this.classList.add("active")
        customAmountDiv.style.display = "block"
        customAmountInput.focus()
        selectedAmount = 0
      } else {
        this.classList.add("active")
        customAmountDiv.style.display = "none"
        selectedAmount = Number.parseInt(this.getAttribute("data-amount"))
        customAmountInput.value = ""
      }

      updateSummary()
    })
  })

  // Custom amount input handling
  if (customAmountInput) {
    customAmountInput.addEventListener("input", function () {
      selectedAmount = Number.parseInt(this.value) || 0
      updateSummary()
    })
  }

  // Update donation summary
  function updateSummary() {
    if (summaryAmount && summaryTotal) {
      summaryAmount.textContent = `₹${selectedAmount.toLocaleString()}`
      summaryTotal.textContent = `₹${selectedAmount.toLocaleString()}`
    }
  }

  // Donation form handling
  if (donationForm) {
    donationForm.addEventListener("submit", async function (e) {
      e.preventDefault()

      // Validate amount
      if (selectedAmount < 100) {
        showErrorMessage("Minimum donation amount is ₹100")
        return
      }

      if (validateForm(this)) {
        // Actually submit to Formspree and show confirmation
        const submitButton = this.querySelector('button[type="submit"]')
        const originalHTML = submitButton.innerHTML

        submitButton.innerHTML = `
                    <svg style="width: 20px; height: 20px; animation: spin 1s linear infinite;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                    Processing...
                `
        submitButton.disabled = true

        const extra = {
          _subject: "New Donation Intent Submission",
          form_name: "Donation Form",
          page: window.location.href,
          amount: selectedAmount,
        }

        const ok = await window.submitFormspree?.(this, extra)

        if (ok) {
          showSuccessMessage(
            `Thank you for your generous donation intent of ₹${selectedAmount.toLocaleString()}! We will contact you with payment details and a tax receipt.`,
          )

          // Reset form and UI
          this.reset()
          document.querySelectorAll(".amount-btn").forEach((btn) => btn.classList.remove("active"))
          const customAmountDiv = document.querySelector(".custom-amount")
          if (customAmountDiv) customAmountDiv.style.display = "none"
          selectedAmount = 0
          const summaryAmount = document.getElementById("summaryAmount")
          const summaryTotal = document.getElementById("summaryTotal")
          if (summaryAmount) summaryAmount.textContent = "₹0"
          if (summaryTotal) summaryTotal.textContent = "₹0"

          // Remove validation classes
          this.querySelectorAll(".form-group").forEach((group) => {
            group.classList.remove("success", "error")
          })
        } else {
          showErrorMessage("We could not submit your donation details at this time. Please try again later.")
        }

        submitButton.innerHTML = originalHTML
        submitButton.disabled = false
      }
    })

    // Real-time validation
    const inputs = donationForm.querySelectorAll("input, select, textarea")
    inputs.forEach((input) => {
      input.addEventListener("blur", function () {
        validateField(this)
      })
    })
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

    // PAN validation
    if (field.name === "pan" && value) {
      const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/
      if (!panRegex.test(value.toUpperCase())) {
        formGroup.classList.add("error")
        addMessage(formGroup, "Please enter a valid PAN number", "error")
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

  // Impact card animations
  const impactCards = document.querySelectorAll(".impact-card")

  impactCards.forEach((card, index) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px) scale(1.02)"
    })

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })

  // Initialize summary
  updateSummary()

  console.log("Donate page JavaScript loaded successfully")
})

// Helper functions for email and phone validation
function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

function validatePhone(phone) {
  const phoneRegex = /^\d{10}$/ // Assuming 10-digit phone numbers
  return phoneRegex.test(phone)
}

// Declare functions for error and success messages
function showErrorMessage(message) {
  alert(message)
}

function showSuccessMessage(message) {
  alert(message)
}

function validateForm(form) {
  let isValid = true
  form.querySelectorAll(".form-group").forEach((group) => {
    const field = group.querySelector("input, select, textarea")
    if (!window.validateField(field)) {
      isValid = false
    }
  })
  return isValid
}
