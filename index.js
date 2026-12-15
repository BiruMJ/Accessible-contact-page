function submitForm() {
    const input = document.querySelector(".contact-input");
    const submitBtn = document.querySelector(".contact-submit-button");
    if (input.value.trim() === "") {
        alert("Please submit the form!");
    } else {
        submitBtn.innerHTML = "Submitted ✅!";
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}
