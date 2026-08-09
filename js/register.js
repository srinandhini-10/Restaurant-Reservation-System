document.querySelector("form").addEventListener("submit", function(event){

    event.preventDefault();


    let name = document.querySelector("input[type='text']").value;

    let email = document.querySelector("input[type='email']").value;

    let phone = document.querySelector("input[type='tel']").value;

    let password = document.querySelectorAll("input[type='password']")[0].value;

    let confirmPassword = document.querySelectorAll("input[type='password']")[1].value;



    if(password !== confirmPassword){

        alert("Passwords do not match");

        return;

    }



    localStorage.setItem("userName", name);

    localStorage.setItem("userEmail", email);

    localStorage.setItem("userPhone", phone);

    localStorage.setItem("userPassword", password);



    alert("Registration Successful!");

    window.location.href = "login.html";


});