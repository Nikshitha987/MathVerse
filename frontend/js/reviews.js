fetch("http://localhost:8080/api/admin/reviews")

.then(response => response.json())

.then(reviews => {

    let output = "";

    reviews.forEach(review => {

        output += `

        <div class="course-card">

            <h3>${review.parentName}</h3>

            <p><b>Student:</b> ${review.studentName}</p>

            <p><b>Country:</b> ${review.country}</p>

            <p><b>Rating:</b> ⭐${review.rating}</p>

            <p>${review.reviewText}</p>

            <button onclick="approveReview(${review.id})">
                Approve
            </button>

        </div>

        <br>

        `;

    });

    document.getElementById("reviewContainer").innerHTML = output;

});

function approveReview(id){

    fetch(`http://localhost:8080/api/admin/reviews/${id}`,

    {

        method:"PUT"

    })

    .then(()=>{

        alert("Review Approved");

        location.reload();

    });

}