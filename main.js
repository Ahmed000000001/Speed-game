/*
Advices
- Always Check The Console
- Take Your Time To Name The Identifiers
- DRY

Steps To Create The Project
[01] Create HTML Markup
[02] Add Styling And Separate From Logic
[03] Create The App Logic
---- [01] Add Levels
---- [02] Show Level And Seconds
---- [03] Add Array Of Words
---- [04] ِAdd Start Game Button
---- [05] Generate Upcoming Words
---- [06] Disable Copy Word And Paste Event + Focus On Input
---- [07] Start Play Function
---- [08] Start The Time And Count Score
---- [09] Add The Error And Success Messages
[04] Your Trainings To Add Features
---- [01] Save Score To Local Storage With Date
---- [02] Choose Levels From Select Box
---- [03] Break The Logic To More Functions
---- [04] Choose Array Of Words For Every Level
---- [05] Write Game Instruction With Dynamic Values
---- [06] Add 3 Seconds For The First Word
*/

// Array Of Words
const words = [
    // "Hello",
    // "Programming",
    // "Code",
    // "Javascript",
    // "Town",
    // "Country",
    // "Testing",
    // "Youtube",
    // "Linkedin",
    // "Twitter",
    // "Github",
    // "Leetcode",
    // "Internet",
    // "Python",
    // "Scala",
    // "Destructuring",
    // "Paradigm",
    // "Styling",
    // "Cascade",
    // "Documentation",
    // "Coding",
    // "Funny",
    // "Working",
    // "Dependencies",
    // "Task",
    // "Runner",
    // "Roles",
    "Test",
    "Rust",
    // "Playing"
];

const lvls ={
    "Easy": 5,
    "Normal": 3,
    "Hard": 2
};
// default lvl 
let defaultLevelName ="Easy"
let defaultLevelscand = lvls[defaultLevelName]
// selectors
let start = document.querySelector(".start")
let finish = document.querySelector(".finish")
let word = document.querySelector(".the-word")
let time = document.querySelector(".control .time span")
let score = document.querySelector(".control .score .got")
let input = document.querySelector(".input")
let lvlName = document.querySelector(".message .lvl")
let lvlSeconds = document.querySelector(".message .seconds")
let upcomingWords = document.querySelector(".upcoming-words")
let scoreTotal = document.querySelector(".score .total")

lvlName.innerHTML=defaultLevelName
lvlSeconds.innerHTML=defaultLevelscand
scoreTotal.innerHTML=words.length
time.innerHTML=defaultLevelscand
input.onpaste = function(){
    return false
}

// console.log(Math.floor(Math.random()*words.length))
start.onclick = function(){
    this.remove()
    input.focus()
    genWord()
}

genWord =function () {
    let randomWord =words[Math.floor(Math.random()*words.length)]
    let wordIndex = words.indexOf(randomWord)
    words.splice(wordIndex,1)
    word.innerHTML= randomWord
    upcomingWords.innerHTML= ''
    for(i=0;i<words.length;i++){
        let div =document.createElement("div")
        let text = document.createTextNode(words[i])
        div.appendChild(text)
        upcomingWords.appendChild(div)
    }
    startPlay()
}

function startPlay(){
    time.innerHTML=defaultLevelscand
    let start= setInterval(() => {
        time.innerHTML --
        if(time.innerHTML === "0"){
            clearInterval(start)
            if(input.value.toLowerCase() == word.innerHTML.toLowerCase()){
                input.value=""
                score.innerHTML++
                if(words.length>0){
                    genWord()
                }else{
                    let span =document.createElement("span")
                    let text = document.createTextNode("congratoltion ")
                    span.className= "good"
                    span.appendChild(text)
                    finish.appendChild(span)
                }
            }else{
                let span =document.createElement("span")
                let text = document.createTextNode("Game Over")
                span.className= "bad"
                span.appendChild(text)
                finish.appendChild(span)
            }
        }
    } ,1000)
} 
