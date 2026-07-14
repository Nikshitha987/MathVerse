document.getElementById("reviewForm").addEventListener("submit", function(e) {

    e.preventDefault();

    const review = {

        parentName: document.getElementById("parentName").value,

        studentName: document.getElementById("studentName").value,

        country: document.getElementById("country").value,

        rating: document.getElementById("rating").value,

        reviewText: document.getElementById("reviewText").value

    };

    fetch("http://localhost:8080/api/reviews", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(review)

    })

    .then(response => response.json())

    .then(data => {

        alert("Thank you! Your review has been submitted for approval.");

        document.getElementById("reviewForm").reset();

    })

    .catch(error => {

        console.error(error);

        alert("Unable to submit review.");

    });

});