const { time } = require("three/tsl")

class Quiz {
    // YOUR CODE HERE:
    //
    // 1. constructor (questions, timeLimit, timeRemaining)
    constructor(questions, timelimit, timeRemaining){
        this.questions = questions
        this.timelimit = timelimit
        this.timeRemaining = timeRemaining
        this.correctAnswers = 0 
        this.currentQuestionIndex = 0
    }

    
    // 2. getQuestion()
    
    // 3. moveToNextQuestion()

    // 4. shuffleQuestions()

    // 5. checkAnswer(answer)

    // 6. hasEnded()
}