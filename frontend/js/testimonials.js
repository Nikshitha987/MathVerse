fetch("http://localhost:8080/api/reviews")

.then(response => response.json())

.then(data => {

    let output = "";

    data.forEach(review => {

        let stars = "";

        for(let i=0;i<review.rating;i++){

            stars += "⭐";

        }

        output += `

        <div class="testimonial-card">

            <h3>${review.parentName}</h3>

            <p><strong>${review.country}</strong></p>

            <h4>${stars}</h4>

            <p>"${review.reviewText}"</p>

        </div>

        `;

    });

    document.getElementById("testimonialContainer").innerHTML = output;

});