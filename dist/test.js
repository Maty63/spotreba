"use strict";
function greetUser(user) {
    return `Ahoj ${user.name}!`;
}
console.log(greetUser({ id: 1.1, name: "Alois", role: "admin" }));
