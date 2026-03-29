(function () {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[6-9]\d{9}$/;
  const pincodePattern = /^\d{6}$/;
  const awbPattern = /^AWB\d{6}$/i;
  const upiPattern = /^[\w.-]{2,}@[\w.-]{2,}$/;
  const cardPattern = /^\d{16}$/;
  const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

  function setMessage(targetId, message, type) {
    const target = document.getElementById(targetId);
    if (!target) {
      return;
    }
    target.className = "info " + (type || "");
    target.textContent = message;
  }

  function initLoginValidation() {
    const form = document.getElementById("loginForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = form.email.value.trim();
      const password = form.password.value;

      if (!emailPattern.test(email)) {
        setMessage("loginMsg", "Enter a valid email address.", "error");
        return;
      }
      if (!password) {
        setMessage("loginMsg", "Password is required.", "error");
        return;
      }

      setMessage("loginMsg", "Validation passed. Static demo does not perform login.", "success");
    });
  }

  function initRegisterValidation() {
    const form = document.getElementById("registerForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const password = form.password.value;
      const confirmPassword = form.confirmPassword.value;

      if (name.length < 3) {
        setMessage("registerMsg", "Name must be at least 3 characters.", "error");
        return;
      }
      if (!emailPattern.test(email)) {
        setMessage("registerMsg", "Enter a valid email.", "error");
        return;
      }
      if (!phonePattern.test(phone)) {
        setMessage("registerMsg", "Phone must be a valid Indian mobile number.", "error");
        return;
      }
      if (!passwordPattern.test(password)) {
        setMessage("registerMsg", "Password needs upper, lower, number, special and 8+ characters.", "error");
        return;
      }
      if (password !== confirmPassword) {
        setMessage("registerMsg", "Passwords do not match.", "error");
        return;
      }

      setMessage("registerMsg", "Validation passed. Static demo does not save registration.", "success");
    });
  }

  function initBookingValidation() {
    const form = document.getElementById("bookingForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (form.senderName.value.trim().length < 3 || form.receiverName.value.trim().length < 3) {
        setMessage("bookingMsg", "Sender and receiver name must be at least 3 characters.", "error");
        return;
      }
      if (!form.senderCity.value.trim() || !form.receiverCity.value.trim()) {
        setMessage("bookingMsg", "Sender and receiver cities are required.", "error");
        return;
      }
      if (!pincodePattern.test(form.senderPincode.value.trim()) || !pincodePattern.test(form.receiverPincode.value.trim())) {
        setMessage("bookingMsg", "Pincode must be 6 digits.", "error");
        return;
      }
      if (!form.packageType.value) {
        setMessage("bookingMsg", "Select package type.", "error");
        return;
      }
      if (!(Number(form.weightKg.value) > 0) || !(Number(form.amount.value) > 0)) {
        setMessage("bookingMsg", "Weight and amount must be greater than 0.", "error");
        return;
      }

      setMessage("bookingMsg", "Validation passed. Static demo does not create bookings.", "success");
    });
  }

  function initTrackingValidation() {
    const form = document.getElementById("trackingForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const awb = form.awb.value.trim();
      if (!awbPattern.test(awb)) {
        setMessage("trackingMsg", "AWB format must be like AWB240001.", "error");
        return;
      }
      setMessage("trackingMsg", "Validation passed. This static page does not fetch live tracking data.", "success");
    });
  }

  function initFeedbackValidation() {
    const form = document.getElementById("feedbackForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const rating = Number(form.rating.value);
      const comment = form.comment.value.trim();
      if (!(rating >= 1 && rating <= 5)) {
        setMessage("feedbackMsg", "Select a rating between 1 and 5.", "error");
        return;
      }
      if (comment.length < 10) {
        setMessage("feedbackMsg", "Comment must be at least 10 characters.", "error");
        return;
      }
      setMessage("feedbackMsg", "Validation passed. Static demo does not store feedback.", "success");
    });
  }

  function initPaymentValidation() {
    const form = document.getElementById("paymentForm");
    if (!form) {
      return;
    }
    const method = document.getElementById("payMethod");
    const details = document.getElementById("payDetails");
    const detailsLabel = document.getElementById("payDetailsLabel");

    if (method && details && detailsLabel) {
      method.addEventListener("change", function () {
        if (method.value === "upi") {
          detailsLabel.textContent = "UPI ID";
          details.placeholder = "example@upi";
        } else {
          detailsLabel.textContent = "Card Number";
          details.placeholder = "16-digit card";
        }
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const payMethod = method.value;
      const payDetails = details.value.trim();

      if (!payMethod) {
        setMessage("paymentMsg", "Select payment method.", "error");
        return;
      }

      if (payMethod === "upi" && !upiPattern.test(payDetails)) {
        setMessage("paymentMsg", "Enter a valid UPI ID.", "error");
        return;
      }

      if (payMethod === "card" && !cardPattern.test(payDetails)) {
        setMessage("paymentMsg", "Card number must be 16 digits.", "error");
        return;
      }

      setMessage("paymentMsg", "Validation passed. Static demo does not process payments.", "success");
    });
  }

  function initProfileValidation() {
    const form = document.getElementById("profileForm");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();

      if (name.length < 3) {
        setMessage("profileMsg", "Name must be at least 3 characters.", "error");
        return;
      }

      if (!phonePattern.test(phone)) {
        setMessage("profileMsg", "Phone must be a valid Indian mobile number.", "error");
        return;
      }

      setMessage("profileMsg", "Validation passed. Static demo does not update profile data.", "success");
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLoginValidation();
    initRegisterValidation();
    initBookingValidation();
    initTrackingValidation();
    initFeedbackValidation();
    initPaymentValidation();
    initProfileValidation();
  });
})();