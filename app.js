const API = "https://dummyjson.com/users"
console.log(API);


const table = document.getElementById("userTable")
const loading = document.getElementById("loading")

const form = document.getElementById("userForm")

let users = []
let editUserId = null


// LOAD USERS

async function loadUsers(){

loading.classList.remove("hidden")

try{

const res = await fetch(API)
const data = await res.json()

users = data.users

renderUsers(users)

}

catch(error){
console.log(error)
}

loading.classList.add("hidden")

}

loadUsers()



// RENDER USERS

function renderUsers(userList){

table.innerHTML = ""

userList.forEach(user => {

const row = document.createElement("tr")

row.innerHTML = `

<td class="p-3">${user.id}</td>
<td class="p-3">${user.firstName}</td>
<td class="p-3">${user.lastName}</td>
<td class="p-3">${user.email}</td>
<td class="p-3">${user.phone}</td>

<td class="p-3">

<button onclick="editUser(${user.id})"
class="bg-yellow-400 px-2 py-1 mr-2 rounded">
Edit
</button>

<button onclick="deleteUser(${user.id})"
class="bg-red-500 text-white px-2 py-1 rounded">
Delete
</button>

</td>
`

table.appendChild(row)

})

}



/// CREATE USER

form.addEventListener("submit", async function(e){

e.preventDefault()

const newUser = {

firstName: firstName.value,
lastName: lastName.value,
email: email.value,
phone: phone.value

}

try{

const res = await fetch(`${API}/add`,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(newUser)

})

const data = await res.json()

users.push(data)

renderUsers(users)

alert("User Added Successfully")

form.reset()

}

catch(error){
console.log(error)
}

})



// DELETE USER

async function deleteUser(id){

if(!confirm("Delete this user?")) return

try{

await fetch(`${API}/${id}`,{
method:"DELETE"
})

users = users.filter(u => u.id !== id)

renderUsers(users)

alert("User Deleted")

}

catch(error){
console.log(error)
}

}



// OPEN EDIT MODAL

function editUser(id){

const user = users.find(u => u.id === id)

editUserId = id

editFirstName.value = user.firstName
editLastName.value = user.lastName
editEmail.value = user.email
editPhone.value = user.phone

editModal.classList.remove("hidden")
editModal.classList.add("flex")

}



// CLOSE MODAL

closeModal.onclick = () => {
editModal.classList.add("hidden")
}



// UPDATE USER

updateBtn.onclick = async function(){

const updatedUser = {

firstName: editFirstName.value,
lastName: editLastName.value,
email: editEmail.value,
phone: editPhone.value

}

try{

await fetch(`${API}/${editUserId}`,{

method:"PUT",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(updatedUser)

})

users = users.map(u =>
u.id === editUserId ? {...u, ...updatedUser} : u
)

renderUsers(users)

editModal.classList.add("hidden")

alert("User Updated")

}

catch(error){
console.log(error)
}

}



// SEARCH USERS

searchInput.addEventListener("input", async function(){

const query = this.value

if(query === ""){

renderUsers(users)

return

}

try{

const res = await fetch(`${API}/search?q=${query}`)

const data = await res.json()

renderUsers(data.users)

}

catch(error){
console.log(error)
}

})