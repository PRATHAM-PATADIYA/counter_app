// document.getElementById("count-el").innerText = 5

// let count = 5 + 9

// console.log(count)

// let myAge = 20

// console.log(myAge)

// let firstBatch = 5

// let count = firstBatch

// console.log(count)

// function increment(){
//     console.log("clicked")
// }
// function countdown(){
// console.log(42)
// }
// countdown()

// let lap1 = 34
// let lap2 = 33
// let lap3 = 36

// function logLapTime(){
//     let totalTime = lap1 + lap2 + lap3
//     console.log(totalTime)
// }
// logLapTime()

let countEl = document.getElementById("count-el")

let count = 0

function increment(){
    count = count + 1 
    countEl.innerText = count
}
let saveEl = document.getElementById("save-el")
function save(){
    console.log(count)
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}
save()




// let userName = "per"
// console.log(userName)

// let message = "You have three new notifications"
// console.log(message + ", " + userName + "!")

// let messageToUser = message + ", " + userName + "!"
// console.log(messageToUser)

// let name = "Pratham"
// let greeting = "Hi, my name is "
// let myGreeting = greeting + name
// console.log(myGreeting)


// let points = 4
// let bonusPoints = "10"
// let totalPoints = points + bonusPoints
// console.log(totalPoints)

// let wish = "I'd love to see the show \"The Lion King\"!"
// console.log(wish)

// let welcomeEl = document.getElementById("welcome-el")

// let name = "Pratham"
// let greeting = "Welcome back "
// welcomeEl.innerText = greeting + name + "!"
// welcomeEl.innerText += " 👋"