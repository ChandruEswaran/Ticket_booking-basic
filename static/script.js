document.addEventListener("DOMContentLoaded", () => {
  const seatsInput = document.querySelector("input[name='seats']");
  const priceBox = document.createElement("div");
  const form = document.querySelector("form");

  if (seatsInput && form) {
    priceBox.className = "price-box mt-2 fw-bold text-primary";
    priceBox.setAttribute("aria-live", "polite");
    seatsInput.parentNode.appendChild(priceBox);

    let debounceTimer;
    seatsInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        const seatCount = parseInt(seatsInput.value) || 0;
        const seatPrice = 170;
        if (seatCount > 0 && seatCount <= 50) {
          const total = seatCount * seatPrice;
          priceBox.innerHTML = `💰 Total Price: ₹${total.toLocaleString('en-IN')} <small>(₹${seatPrice} per seat)</small>`;
          priceBox.style.animation = "fadeIn 0.3s ease";
          seatsInput.setCustomValidity("");
        } else if (seatCount > 50) {
          priceBox.textContent = "❌ Max 50 seats allowed.";
          seatsInput.setCustomValidity("Maximum 50 seats.");
        } else {
          priceBox.textContent = "";
          seatsInput.setCustomValidity("Please enter a valid number of seats.");
        }
      }, 300);
    });
  }

  const phoneInput = document.querySelector("input[name='phone']");
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.length > 3 && value.length <= 6) {
        value = value.replace(/(\d{3})(\d+)/, "$1-$2");
      } else if (value.length > 6) {
        value = value.replace(/(\d{3})(\d{3})(\d+)/, "$1-$2-$3");
      }
      e.target.value = value;

      if (value.replace(/-/g, "").length === 10) {
        phoneInput.setCustomValidity("");
        phoneInput.style.borderColor = "var(--accent-green)";
      } else {
        phoneInput.setCustomValidity("Please enter a valid 10-digit phone number.");
        phoneInput.style.borderColor = "var(--accent-orange)";
      }
    });
  }

  const travelDateInput = document.querySelector("input[name='travel_date']");
if (travelDateInput) {
  travelDateInput.addEventListener("change", () => {
    const selectedDate = new Date(travelDateInput.value);
    travelDateInput.setCustomValidity("");
    travelDateInput.style.borderColor = "var(--accent-green)";
  });
}

  const alerts = document.querySelectorAll(".alert");
  if (alerts.length > 0) {
    alerts.forEach((alert, index) => {
      const closeBtn = document.createElement("button");
      closeBtn.innerHTML = "&times;";
      closeBtn.className = "btn-close float-end";
      closeBtn.setAttribute("aria-label", "Close alert");
      closeBtn.addEventListener("click", () => {
        alert.style.transition = "opacity 0.5s ease";
        alert.style.opacity = "0";
        setTimeout(() => alert.remove(), 500);
      });
      alert.appendChild(closeBtn);

      setTimeout(() => {
        alert.style.transition = "opacity 0.5s ease";
        alert.style.opacity = "0";
        setTimeout(() => alert.remove(), 500);
      }, 5000 + (index * 500));
    });
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      const submitBtn = form.querySelector("button[type='submit']");
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<i class='fas fa-spinner fa-spin'></i> Booking...";
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = "Book Ticket";
        }, 3000);
      }
    });
  }

  if (seatsInput) {
    seatsInput.addEventListener("focus", () => {
      const tooltip = document.createElement("small");
      tooltip.className = "text-muted d-block mt-1";
      tooltip.textContent = "Enter number of seats (1-50). Price updates automatically.";
      seatsInput.parentNode.appendChild(tooltip);
      seatsInput.addEventListener("blur", () => tooltip.remove(), { once: true });
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter" && form) {
      form.dispatchEvent(new Event("submit"));
    }
  });

  if (navigator.vibrate) {
    if (seatsInput) {
      seatsInput.addEventListener("input", () => navigator.vibrate(50));
    }
  }

  window.addEventListener("error", (e) => {
    console.error("JS Error:", e.message);
  });

  if (window.location.pathname.includes("success")) {
    console.log("Booking successful! 🎉");
  }

  console.log("Bus Ticket Booking JS loaded successfully!");
});