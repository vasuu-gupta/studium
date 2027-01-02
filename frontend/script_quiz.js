const quiz_area = document.querySelector(".quiz-area")
const question = document.querySelector(".question")
const answers = document.querySelectorAll("[class*='answer-']")
const quiz_forward = document.querySelector(".quiz-forward")
const quiz_back = document.querySelector(".quiz-back")
const check_answer = document.querySelector(".check-answer")
const explanation = document.querySelector(".explanation")

let quiz_pos = 0
let questions = null
let answer_bank = null
let selected_answer = null
let checked = null
let score = null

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
    answers[(questions[quiz_pos]["answer"])].after(explanation)
    explanation.classList.add("hidden")
    answers[(questions[quiz_pos]["answer"])].append(explanation)

    if (localStorage.getItem(`checked_${quiz_pos}`)) {
        answers[localStorage.getItem(`picked_${quiz_pos}`)].classList.add("picked")
        selected_answer = localStorage.getItem(`picked_${quiz_pos}`)
        checked = true
        reveal()
    }

    if (localStorage.getItem(`picked_${quiz_pos}`) != null) {
        answers[localStorage.getItem(`picked_${quiz_pos}`)].classList.add("picked")
        selected_answer = localStorage.getItem(`picked_${quiz_pos}`)

    }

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
        quiz_pos = 0
    }

    load_question()
})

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

function reveal() {
    answers[selected_answer].classList.remove("picked")
    if (selected_answer != questions[quiz_pos]["answer"]) {
        answers[selected_answer].classList.add("wrong")
    }
    answers[(questions[quiz_pos]["answer"])].classList.add("correct")
    explanation.classList.remove("hidden")
}

check_answer.addEventListener("click", function() {
    if (checked != true) {
        if (selected_answer == null) {
            console.log("please pick smt u imbicile")
        }

        else {
            reveal()
            localStorage.setItem(`checked_${quiz_pos}`, true)
            checked = true
        }
    }
    
})

load_quiz()