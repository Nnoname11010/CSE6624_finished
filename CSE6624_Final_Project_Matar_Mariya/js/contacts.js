document.addEventListener("DOMContentLoaded", () => {
    const forms = document.querySelectorAll("form.card");
    const contactForm = forms[0];
    const reservationForm = forms[1];
    
    function showStatus(form, message, isError) {
        let statusBox = form.querySelector(".form-status");
        if (!statusBox) {
            statusBox = document.createElement("p");
            statusBox.className = "form-status";
            statusBox.setAttribute("role", "alert");
            form.appendChild(statusBox);
        }
        statusBox.textContent = message;
        statusBox.classList.toggle("error", isError);
        statusBox.classList.toggle("success", !isError);
    }
    function isValidPhone(phoneValue) {
        const allowedChars = /^\+?[0-9\s\-()]+$/;
        const digitsOnly = phoneValue.replace(/\D/g, "");
        return allowedChars.test(phoneValue) && digitsOnly.length >= 10 && digitsOnly.length <= 15;
    }
    
    if (contactForm) {
        contactForm.setAttribute("novalidate", "");
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = contactForm.querySelector("#name").value.trim();
            const surname = contactForm.querySelector("#surname").value.trim();
            const phone = contactForm.querySelector("#phone").value.trim();
            const subject = contactForm.querySelector("#subject").value;
            const message = contactForm.querySelector("#message").value.trim();
            if (name.length < 2 || surname.length < 2) {
                showStatus(contactForm, "Error: Please enter both your first and last name (at least 2 characters).", true);
                return;
            }
            if (!isValidPhone(phone)) {
                showStatus(contactForm, "Error: Please enter a valid phone number with at least 10 digits.", true);
                return;
            }
            if (!subject) {
                showStatus(contactForm, "Error: Please select a subject from the dropdown list.", true);
                return;
            }
            if (message.length < 10) {
                showStatus(contactForm, "Error: Your message is too short (please write at least 10 characters).", true);
                return;
            }
            showStatus(
                contactForm,
                `Thank you, ${name}! Your message has been received. We will reply to ${phone} soon.`,
                false
            );
        contactForm.reset();
        });
    }
    
    if (reservationForm) {
        reservationForm.setAttribute("novalidate", "");
        reservationForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = reservationForm.querySelector("#res-name").value.trim();
            const surname = reservationForm.querySelector("#res-surname").value.trim();
            const phone = reservationForm.querySelector("#res-phone").value.trim();
            const date = reservationForm.querySelector("#date").value;
            const time = reservationForm.querySelector("#time").value;
            const guests = parseInt(reservationForm.querySelector("#guests").value, 10);
            if (name.length < 2 || surname.length < 2) {
                showStatus(reservationForm, "Error: Please enter your first and last name.", true);
                return;
            }  
            if (!isValidPhone(phone)) {
                showStatus(reservationForm, "Error: Please enter a valid phone number with at least 10 digits.", true);
                return;
            }
            if (!date || !time) {
                showStatus(reservationForm, "Error: Please choose both a date and time for your table.", true);
                return;
            }
            if (isNaN(guests) || guests < 1 || guests > 20) {
                showStatus(reservationForm, "Error: Number of guests must be between 1 and 20.", true);
                return;
            }
            showStatus(
                reservationForm,
                `Table booked for ${name} (${guests} guests) on ${date} at ${time}! We'll confirm via ${phone}.`,
                false
            );
            reservationForm.reset();
        });
    }
});

const timeSelect = document.querySelector("#time");
    if (timeSelect) {
        for (let hour = 0; hour < 24; hour++) {
            for (let min of ["00", "30"]) {
                const hh = String(hour).padStart(2, "0");
                const slot = `${hh}:${min}`;
                const option = document.createElement("option");
                option.value = slot;
                option.textContent = slot;
                timeSelect.appendChild(option);
            }
        }
    }