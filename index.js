function submitForm() {
    const input = document.querySelector(".contact-input");
    const submitBtn = document.querySelector(".contact-submit-button");
    if (input.value.trim() === "") {
        console.log("Please fill the details!");
    } else {
        submitBtn.innerHTML = "Submitted ✅!";
    }
    setTimeout(() => {
        location.reload();
    }, 1000);
}