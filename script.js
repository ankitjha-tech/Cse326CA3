
let form = document.getElementById("form");
let list = document.getElementById("list");
let total = document.getElementById("total");

let sum = 0;

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let amount = Number(document.getElementById("amount").value);
    let category = document.getElementById("category").value;
    let date = document.getElementById("date").value;
    let payment = document.getElementById("payment").value;

    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>₹${amount.toFixed(2)}</td>
        <td>${category}</td>
        <td>${date}</td>
        <td>${payment}</td>
        <td><button class="delete">Delete</button></td>
    `;

    list.appendChild(row);

    sum += amount;
    total.innerText = sum.toFixed(2);

    row.querySelector(".delete").addEventListener("click", function() {
        sum -= amount;
        total.innerText = sum.toFixed(2);
        row.remove();
    });

    form.reset();
});
