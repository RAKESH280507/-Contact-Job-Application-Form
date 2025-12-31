function validateForm(){
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("phoneError").innerText = "";
    document.getElementById("messageError").innerText = "";
    document.getElementById("successMsg").innerText = "";

    // Name
    if(name === ""){
        document.getElementById("nameError").innerText = "Name is required";
        valid = false;
    }

    // Email
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email === ""){
        document.getElementById("emailError").innerText = "Email is required";
        valid = false;
    } else if(!emailPattern.test(email)){
        document.getElementById("emailError").innerText = "Invalid email format";
        valid = false;
    }

    // Phone
    if(phone === ""){
        document.getElementById("phoneError").innerText = "Phone number is required";
        valid = false;
    } else if(phone.length < 10 || isNaN(phone)){
        document.getElementById("phoneError").innerText = "Enter valid phone number";
        valid = false;
    }

    // Message
    if(message === ""){
        document.getElementById("messageError").innerText = "Message cannot be empty";
        valid = false;
    }

    if(valid){
        document.getElementById("successMsg").innerText = "Form submitted successfully!";
    }

    return false; // stop refresh
}
