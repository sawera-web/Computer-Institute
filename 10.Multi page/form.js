async function submitForm(form, url, statusElement, submitButton) {
    const originalText = submitButton.value;

    try {
        statusElement.textContent = "Submitting...";
        submitButton.disabled = true;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const responseText = await response.text();
        let result = {};

        if (responseText) {
            try {
                result = JSON.parse(responseText);
            } catch {
                throw new Error(
                    "Server ka response valid JSON nahi hai."
                );
            }
        }

        if (!response.ok) {
            throw new Error(
                result.message || `Request failed (${response.status}).`
            );
        }

        statusElement.textContent =
            result.message || "Form successfully submitted!";

        form.reset();

    } catch (error) {
        statusElement.textContent =
            error.message || "Server se connection nahi ho saka.";
    } finally {
        submitButton.disabled = false;
        submitButton.value = originalText;
    }
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        submitForm(
            contactForm,
            "http://localhost:5500/api/contact",
            document.getElementById("contactStatus"),
            contactForm.querySelector('[type="submit"]')
        );
    });
}

const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    admissionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        submitForm(
            admissionForm,
            "http://localhost:5500/api/admission",
            document.getElementById("admissionStatus"),
            admissionForm.querySelector('[type="submit"]')
        );
    });
}