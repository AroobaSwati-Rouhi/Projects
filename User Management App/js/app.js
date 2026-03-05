// Base API URL
const API_URL = "https://dummyjson.com/users";
const searchInput = document.getElementById("searchInput");
function showError(message) {
    alert(message); // you can later replace with toast notification
}
// Table body
const tableBody = document.getElementById("userTableBody");

// Modal elements
const modal = document.getElementById("userModal");
const form = document.getElementById("userForm");

const addUserBtn = document.getElementById("addUserBtn");
const cancelBtn = document.getElementById("cancelBtn");
const successMessage = document.getElementById("successMessage");
// Input fields
const idField = document.getElementById("userId");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");

let users = [];

/* ---------------------------
   Fetch All Users
----------------------------*/
async function fetchUsers() {

try {

tableBody.innerHTML = `
<tr>
<td colspan="6" class="text-center p-4">
Loading users...
</td>
</tr>
`;

const response = await fetch(API_URL);

if (!response.ok) {
throw new Error("Failed to fetch users");
}

const data = await response.json();

users = data.users;

displayUsers();

} catch (error) {

console.error(error);

showError("Unable to load users. Please try again.");

}

}

/* ---------------------------
   Display Users
----------------------------*/

function displayUsers() {

tableBody.innerHTML = "";

users.forEach(user => {

const row = document.createElement("tr");

row.classList.add("border-b");

row.innerHTML = `

<td class="p-3">${user.id}</td>
<td class="p-3">${user.firstName}</td>
<td class="p-3">${user.lastName}</td>
<td class="p-3">${user.email}</td>
<td class="p-3">${user.phone}</td>

<td class="p-3 text-center space-x-2">

<button
onclick="editUser(${user.id})"
class="bg-yellow-500 text-white px-2 py-1 rounded">
Edit
</button>

<button
onclick="deleteUser(${user.id})"
class="bg-red-600 text-white px-2 py-1 rounded">
Delete
</button>

</td>

`;

tableBody.appendChild(row);

});

}

/* ---------------------------
   Open Add User Modal
----------------------------*/

addUserBtn.addEventListener("click", () => {

form.reset();

idField.value = "";

modal.classList.remove("hidden");

});

/* ---------------------------
   Close Modal
----------------------------*/

cancelBtn.addEventListener("click", () => {

modal.classList.add("hidden");

});

/* ---------------------------
   Add / Update User
----------------------------*/

form.addEventListener("submit", async (e) => {

e.preventDefault();

const userData = {

firstName: firstName.value,
lastName: lastName.value,
email: email.value,
phone: phone.value

};

const id = idField.value;

try {

if (id) {

// UPDATE USER

await fetch(`${API_URL}/${id}`, {

method: "PUT",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(userData)

});

const index = users.findIndex(u => u.id == id);

users[index] = { ...users[index], ...userData };

} else {

// CREATE USER

const res = await fetch(`${API_URL}/add`, {

method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify(userData)

});

const newUser = await res.json();

users.push(newUser);

}

displayUsers();

modal.classList.add("hidden");

} catch (error) {

console.error("Error saving user:", error);

}

});

/* ---------------------------
   Edit User
----------------------------*/

function editUser(id) {

const user = users.find(u => u.id === id);

idField.value = user.id;
firstName.value = user.firstName;
lastName.value = user.lastName;
email.value = user.email;
phone.value = user.phone;

modal.classList.remove("hidden");

}

/* ---------------------------
   Delete User
----------------------------*/

async function deleteUser(id) {

if (!confirm("Delete this user?")) return;

try {

await fetch(`${API_URL}/${id}`, {

method: "DELETE"

});

users = users.filter(user => user.id !== id);

displayUsers();

} catch (error) {

console.error("Error deleting user:", error);

}

}

/* ---------------------------
   Initial Load
----------------------------*/

fetchUsers();

/* ---------------------------
   Search Users
----------------------------*/
searchInput.addEventListener("keyup", () => {

const query = searchInput.value.toLowerCase().trim();

if (query === "") {
displayUsers();
return;
}

const filteredUsers = users.filter(user =>

user.firstName.toLowerCase().includes(query) ||
user.lastName.toLowerCase().includes(query) ||
user.email.toLowerCase().includes(query)

);

tableBody.innerHTML = "";

filteredUsers.forEach(user => {

const row = document.createElement("tr");

row.classList.add("border-b");

row.innerHTML = `

<td class="p-3">${user.id}</td>
<td class="p-3">${user.firstName}</td>
<td class="p-3">${user.lastName}</td>
<td class="p-3">${user.email}</td>
<td class="p-3">${user.phone}</td>

<td class="p-3 text-center space-x-2">

<button onclick="editUser(${user.id})"
class="bg-yellow-500 text-white px-2 py-1 rounded">
Edit
</button>

<button onclick="deleteUser(${user.id})"
class="bg-red-600 text-white px-2 py-1 rounded">
Delete
</button>

</td>

`;

tableBody.appendChild(row);

});

});