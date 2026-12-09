//here
//const { time } = require("three/tsl")

export class Quiz {
    // YOUR CODE HERE:
    //
    // 1. constructor (questions, timeLimit, timeRemaining)
    constructor(questions, timelimit, timeRemaining){
        this.questions = questions;
        this.timelimit = timelimit;
        this.timeRemaining = timeRemaining;
        this.correctAnswers = 0 ;
        this.currentQuestionIndex = 0;
    }

    
    // 2. getQuestion()
    getQuestion(){
        return this.questions[this.currentQuestionIndex];
    }
    
    // 3. moveToNextQuestion()
    moveToNextQuestion(){
        this.currentQuestionIndex +=1;
    }

    // 4. shuffleQuestions()
    shuffleQuestions(){
        
        for(let i = this.questions.length - 1 ; i>= 0; i--){
            let randomIndex = Math.floor(Math.random() * this.questions.length);
            //TODO why is better with (i + 1) 
            const temp = this.questions[i];
            this.questions[i] = this.questions[randomIndex];
            this.questions[randomIndex] = temp;

        }
    }

    // 5. checkAnswer(answer)
    checkAnswer(answer){
        let currentQuestion = this.getQuestion();
        if (currentQuestion.answer === answer){
            this.correctAnswers++;
        }
    }

    // 6. hasEnded()
    hasEnded(){
        if(this.currentQuestionIndex >= this.questions.length){
            return true;
        }
        else if(this.currentQuestionIndex < this.questions.length){
            return false;
        }
    }

    filterQuestionsByDifficulty(difficulty){

        if ( typeof difficulty !== "number" || difficulty > 3 || difficulty < 1 ){
            return;
        }

        this.questions = this.questions.filter(question => 
            question.difficulty === difficulty
        );
        
    }

    averageDifficulty(){

        const difficultySum = this.questions.reduce((sum, question) =>{
            return sum + question.difficulty;
        }, 0);

        return difficultySum / this.questions.length ;
    }
}