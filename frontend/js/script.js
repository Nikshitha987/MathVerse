document.getElementById("contactForm").addEventListener("submit", function(event){

    event.preventDefault();

    const contact = {

        fullName: document.getElementById("fullName").value,

        email: document.getElementById("email").value,

        country: document.getElementById("country").value,

        message: document.getElementById("message").value

    };

    fetch("http://localhost:8080/api/contact",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(contact)

    })

    .then(response=>response.json())

    .then(data=>{

        alert("Message sent successfully!");

        document.getElementById("contactForm").reset();

    })

    .catch(error=>{

        console.error(error);

        alert("Something went wrong.");

    });

});