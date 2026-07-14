fetch("http://localhost:8080/api/contact")

.then(response=>response.json())

.then(data=>{

const table=document.querySelector("#messageTable tbody");

data.forEach(contact=>{

table.innerHTML+=`

<tr>

<td>${contact.id}</td>

<td>${contact.fullName}</td>

<td>${contact.email}</td>

<td>${contact.country}</td>

<td>${contact.message}</td>

</tr>

`;

});

});