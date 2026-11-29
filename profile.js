const nameSpan = document.querySelector("#name");
const ageSpan = document.querySelector("#age");
const emailSpan = document.querySelector("#email");

fetch("profile.json")
    .then(response => response.json())
    .then(data => {
        nameSpan.textContent = data.name;
        ageSpan.textContent = data.age;
        emailSpan.textContent = data.email;
    })
    