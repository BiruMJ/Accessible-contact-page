function submitForm() {
  const inputDetails = document.querySelector(".contact-input").value;
  if(inputDetails === "") {
    alert("Please submit the form!");
  } else {
    alert("Form submitted successfully!");
  }
}
