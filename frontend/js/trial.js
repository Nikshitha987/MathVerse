document.getElementById("trialForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const booking = {

        studentName: document.getElementById("studentName").value,
        email: document.getElementById("email").value,
        country: document.getElementById("country").value,
        grade: document.getElementById("grade").value,
        whatsapp: document.getElementById("whatsapp").value,
        preferredTime: document.getElementById("preferredTime").value,
        message: document.getElementById("message").value

    };

    fetch("http://localhost:8080/api/trial", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(booking)

    })

    .then(response => response.json())

    .then(data => {

        alert("Your Free Trial has been booked successfully!");

        document.getElementById("trialForm").reset();

    })

    .catch(error => {

        console.error(error);

        alert("Something went wrong.");

    });

});