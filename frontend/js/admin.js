document.getElementById("loginForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const loginData = {
        username: document.getElementById("username").value,
        password: document.getElementById("password").value
    };

    fetch("http://localhost:8080/api/admin/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(loginData)

    })
    .then(response => response.text())
    .then(result => {

        if(result === "Login Successful") {

            alert("Welcome Admin!");

            window.location.href = "dashboard.html";

        }
        else {

            alert("Invalid Username or Password");

        }

    })
    .catch(error => {

        console.error(error);

        alert("Server Error");

    });

});