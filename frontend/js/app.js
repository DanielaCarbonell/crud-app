const apiUrl = "http://localhost:3000/users";

// Mostrar todos los usuarios
async function fetchUsers() {
  const res = await fetch(apiUrl);
  const users = await res.json();
  const userList = document.getElementById("userList");
  userList.innerHTML = "";
  users.forEach(u => {
    const li = document.createElement("li");
    li.className = "bg-gray-200 p-2 rounded flex justify-between items-center";
    li.innerHTML = `
      <span>${u.name} (${u.email}, ${u.age})</span>
      <div>
        <button onclick="editUser(${u.id})" class="bg-yellow-400 px-2 py-1 rounded mr-2">Edit</button>
        <button onclick="deleteUser(${u.id})" class="bg-red-500 px-2 py-1 rounded text-white">Delete</button>
      </div>
    `;
    userList.appendChild(li);
  });
}

// Guardar usuario
async function saveUser(e) {
  e.preventDefault();
  const id = document.getElementById("userId").value;
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const age = document.getElementById("age").value;

  if (id) {
    await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age })
    });
  } else {
    await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, age })
    });
  }

  document.getElementById("userForm").reset();
  document.getElementById("userId").value = "";
  fetchUsers();
}

// Editar usuario
async function editUser(id) {
  const res = await fetch(`${apiUrl}/${id}`);
  const user = await res.json();
  document.getElementById("userId").value = user.id;
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("age").value = user.age;
}

// Eliminar usuario
async function deleteUser(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  fetchUsers();
}

document.getElementById("userForm").addEventListener("submit", saveUser);

fetchUsers();
