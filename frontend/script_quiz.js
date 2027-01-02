const quiz_area = document.querySelector(".quiz-area")
const question = document.querySelector(".question")
const answers = document.querySelectorAll("[class*='answer-']")
const quiz_forward = document.querySelector(".quiz-forward")
const quiz_back = document.querySelector(".quiz-back")
const check_answer = document.querySelector(".check-answer")
const explanation = document.querySelector(".explanation")

const verdict = document.querySelector(".verdict")
const quiz_score = document.querySelector(".score")
const reset_button = document.querySelector(".reset-button")
const result_page = document.querySelector(".result-page")
const quiz_array = document.querySelector(".score-array")

let quiz_pos = 0
let questions = null
let answer_bank = null
let selected_answer = null
let checked = null
let score = null
let score_array = []

if (!localStorage.getItem("quiz_score")) {
    localStorage.setItem("quiz_score", "0")
}
if (!localStorage.getItem("score_array")) {
    localStorage.setItem("score_array", "[]")
}
result_page.classList.add("hidden")

async function load_quiz() {
    const file_name = await fetch("../output/bridge.json")
    const file = await file_name.json()
    
    const content = await fetch(`../output/${file["latest-quiz"]}_quiz.json`)
    questions = await content.json()

    load_question()
}

function load_question() {

    selected_answer = null
    checked = null

    answers.forEach(answer => {
        answer.classList.remove("wrong", "correct", "picked")
    })

    question.textContent = (`${quiz_pos + 1}. ${questions[quiz_pos]["question"]}`)

    answer_bank = (questions[quiz_pos]["options"])
    answers.forEach((answer, i) => {
        answer.textContent = answer_bank[i]
    })

    explanation.textContent = (questions[quiz_pos]["explanation"])
    explanation.classList.add("hidden")
    answers[(questions[quiz_pos]["answer"])].append(explanation)

    if (localStorage.getItem(`checked_${quiz_pos}`)) {
        answers[localStorage.getItem(`picked_${quiz_pos}`)].classList.add("picked")
        selected_answer = localStorage.getItem(`picked_${quiz_pos}`)
        checked = true
        reveal()
    }

    else if (localStorage.getItem(`picked_${quiz_pos}`) != null) {
        answers[localStorage.getItem(`picked_${quiz_pos}`)].classList.add("picked")
        selected_answer = localStorage.getItem(`picked_${quiz_pos}`)

    }

}




answers.forEach((answer, index) => {
    answer.addEventListener("click", function() {
        if (checked != true) {
            answers.forEach(answer => {
                answer.classList.remove("picked")
            })
            selected_answer = index
            answer.classList.add("picked")
            localStorage.setItem(`picked_${quiz_pos}`, selected_answer)
        }
    })
})

check_answer.addEventListener("click", function() {
    if (checked != true) {
        if (selected_answer == null) {
            console.log("please pick smt u imbicile")
        }

        else {
            reveal()
            localStorage.setItem(`checked_${quiz_pos}`, true)
            checked = true
            if (selected_answer == questions[quiz_pos]["answer"]) {
                score = Number(localStorage.getItem("quiz_score"))
                ++score
                localStorage.setItem("quiz_score", score)

                score_array = JSON.parse(localStorage.getItem("score_array") || "[]")
                score_array.push(quiz_pos)
                localStorage.setItem("score_array", JSON.stringify(score_array))
            }
        }
    }
    
})

function reveal() {
    answers[selected_answer].classList.remove("picked")
    if (selected_answer != questions[quiz_pos]["answer"]) {
        answers[selected_answer].classList.add("wrong")
    }

    answers[(questions[quiz_pos]["answer"])].classList.add("correct")
    explanation.classList.remove("hidden")
}




quiz_back.addEventListener("click", function() {
    quiz_pos = quiz_pos - 1
    if (questions[quiz_pos] == null) {
        quiz_pos = (questions.length) - 1
    }

    load_question()
})

quiz_forward.addEventListener("click", function() {
    quiz_pos = quiz_pos + 1

    if (questions[quiz_pos] == null) {
        if (check_attempts()) {
            quiz_area.querySelectorAll(":scope > *:not(.result-page)").forEach(child => {
                child.classList.add("hidden")
            })
            make_report()
            result_page.classList.remove("hidden")
        }

        else {
            quiz_pos = 0
            load_question()

        }
    }

    else {  
        load_question()
    }
    
})




function check_attempts() {
    for (let i = 0; i < questions.length; i++) {
        if (localStorage.getItem(`checked_${i}`)) {
            continue
        }
        else {
            return false
        }
    }
    return true
}

function make_report() {

    if (Number(localStorage.getItem("quiz_score")) == 0) {
        verdict.textContent = "Were you even trying?"
    }
    else if (Number(localStorage.getItem("quiz_score")) <= 2){
        verdict.textContent = "Not impressed"
    }

    else if (Number(localStorage.getItem("quiz_score")) <= 5) {
        verdict.textContent = "Come on you can do better"
    }

    else if (Number(localStorage.getItem("quiz_score")) <= 8) {
        verdict.textContent = "Alr solid"
    }

    else if (Number(localStorage.getItem("quiz_score")) == 9) {
        verdict.textContent = "Only if you had gotten that one question right"
    }

    else if (Number(localStorage.getItem("quiz_score")) == 10){
        verdict.textContent = "Okay know-it-all"
    }

    else {
        verdict.textContent = "Did you have fun breaking my code?"
    }

    quiz_score.textContent = (`${localStorage.getItem("quiz_score")}/${questions.length}`)

    score_array = JSON.parse(localStorage.getItem("score_array") || "[]")
    quiz_array.textContent = ""
    for (let i = 0; i < questions.length; i++) {
        score_ball = document.createElement("div")
        score_ball.textContent = i + 1
        if (score_array.includes(i)) {
            score_ball.classList.add("hit")
        }
        else {
            score_ball.classList.add("miss")
        }
        quiz_array.append(score_ball)
    }
}

function reset_quiz() {
    quiz_pos = 0
    for (let i = 0; i < questions.length; i++) {
        localStorage.removeItem(`picked_${i}`)
        localStorage.removeItem(`checked_${i}`)
    }
    localStorage.setItem("quiz_score", "0")
    localStorage.setItem("score_array", "")

    quiz_area.querySelectorAll(":scope > *:not(.result-page)").forEach(child => {
        child.classList.remove("hidden")
    })
    result_page.classList.add("hidden")
    load_question()
}

reset_button.addEventListener("click", function() {
    reset_quiz()
})

function skip_quiz(right) {
    score_array = []
    for (let i = 0; i < questions.length; i++) {
        const answer = questions[i]["answer"]
        localStorage.setItem(`picked_${i}`, i < right ? answer : (answer + 1) % 4)
        localStorage.setItem(`checked_${i}`, true)
    }
    localStorage.setItem("quiz_score", right)
    quiz_pos = questions.length - 1
    for (let i = 0; i < right; i++) {
        score_array.push(i)
    }
    console.log(score_array)
    localStorage.setItem("score_array", JSON.stringify(score_array))
    quiz_forward.click()
}

load_quiz()
