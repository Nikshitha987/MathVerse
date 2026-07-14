fetch("http://localhost:8080/api/trial")

.then(response => response.json())

.then(data => {

    const table = document.querySelector("#bookingTable tbody");

    data.forEach(booking => {

        table.innerHTML += `

        <tr>

            <td>${booking.id}</td>

            <td>${booking.studentName}</td>

            <td>${booking.email}</td>

            <td>${booking.country}</td>

            <td>${booking.grade}</td>

            <td>${booking.whatsapp}</td>

            <td>${booking.preferredTime}</td>

        </tr>

        `;

    });

});