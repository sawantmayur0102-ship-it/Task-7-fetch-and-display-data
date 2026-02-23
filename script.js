const usersDiv = document.getElementById("users");

function fetchUsers() {
    usersDiv.innerHTML = "Loading...";

    fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            usersDiv.innerHTML = "";
            data.forEach(user => {
                const div = document.createElement("div");
                div.className = "user-card";
                div.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Address:</strong> ${user.address.street}, ${user.address.city}</p>
                `;
                usersDiv.appendChild(div);
            });
        })
        .catch(error => {
            usersDiv.innerHTML = `<p style="color:red;">Error fetching data. Please check your internet connection.</p>`;
            console.error(error);
        });
}

// initial load
fetchUsers();