const usersContainer = document.getElementById("users");
const jsonBlock = document.getElementById("json");
const loadBtn = document.getElementById("loadBtn");


async function fetchUsers() {
    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Ошибка загрузки данных");
        }

        const users = await response.json();
        return users;

    } catch(error){

        console.log("Ошибка:", error.message);
        return [];
    }
}


function validateData(users){

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?[0-9\s\-()]+$/;

    return users.filter(user => {
        return emailRegex.test(user.email) && phoneRegex.test(user.phone);
    });

}


function generateDeepList(users, index = 0){

    if(index >= users.length){
        return;
    }

    console.log("User:", users[index].name);

    generateDeepList(users, index + 1);
}


function renderUsers(users){

    usersContainer.innerHTML = "";

    users.forEach(user => {

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
        <h3>${user.name}</h3>
        <p><b>Email:</b> ${user.email}</p>
        <p><b>Phone:</b> ${user.phone}</p>
        `;

        usersContainer.appendChild(div);

    });

}


loadBtn.addEventListener("click", async () => {

    const users = await fetchUsers();

    const validUsers = validateData(users);

    renderUsers(validUsers);

    generateDeepList(validUsers);

    const jsonResult = JSON.stringify(validUsers, null, 2);

    jsonBlock.textContent = jsonResult;

});