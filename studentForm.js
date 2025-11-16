document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    // List of fields to validate
    const fields = [
        { id: "last", message: "Last name is required." },
        { id: "first", message: "First name is required." },
        { id: "Age", message: "Age is required." },
        { id: "Gender", message: "Gender is required." },
        { id: "dob", message: "Date of Birth is required." },
        { id: "address", message: "Address is required." },
        { id: "email", message: "Email is required." },
        { id: "contact", message: "Contact number is required." },
        { id: "studnum", message: "Student number is required." },
        { id: "course", message: "Please select a program." },
        { id: "year", message: "Please select a year." },
        { id: "section", message: "Please select a section." },
    ];

    // Reset previous errors
    document.querySelectorAll(".error-text").forEach(el => el.textContent = "");

    // Validate each field
    fields.forEach(field => {
        let input = document.getElementById(field.id);
        let errorText = input.nextElementSibling;

        if (input.value.trim() === "") {
            errorText.textContent = field.message;
            input.classList.add("input-error");
            input.classList.remove("input-success");
            isValid = false;
        } else {
            errorText.textContent = "";
            input.classList.remove("input-error");
            input.classList.add("input-success");
        }
    });

    // Show success message and reset form
    if (isValid) {
        document.getElementById("successMsg").style.display = "block";

        setTimeout(() => {
            document.getElementById("successMsg").style.display = "none";
            document.getElementById("studentForm").reset();

            // Remove border colors
            document.querySelectorAll("input, select").forEach(el => {
                el.classList.remove("input-success");
                el.classList.remove("input-error");
            });
        }, 2000);
    }
});
