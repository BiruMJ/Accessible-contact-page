function submitForm(event) {
    if (event) event.preventDefault();
    const input = document.querySelector(".contact-input");
    const submitBtn = document.querySelector(".contact-submit-button");
    
    if (input.value.trim() === "") {
        console.log("Details not filled.");
    } else {
        submitBtn.innerHTML = "Submitted ✅!";
        setTimeout(() => {
            location.reload();
        }, 2000);
    }
}