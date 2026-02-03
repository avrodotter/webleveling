let countEl = document.getElementById("count-el")

console.log(countEl)

let count = 0

function increment() {
    console.log("The button was clicked")
    count = count + 1
    console.log(count)
    countEl.innerText = count
}

function save() {
    console.log(count)
}


let username = "Avro"
let message = "You have three new notifications"
let messageToUser = message + ", " + username + "!"

console.log(messageToUser)

let wish = "I'd love to see the show \"The Lion King\"."
console.log(wish)



let welcomeEl = document.getElementById("welcome-el")


let name = "Avro"
let greeting = "Welcome back, "

welcomeEl.innerText = greeting + name

welcomeEl.innerText += "👋"

let saveEl = document.getElementById("save-el")
function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    //innertext alternative mdn
    countEl.textContent = 0
    console.log(count)
}
