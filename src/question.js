export class Question {
    // YOUR CODE HERE:
    //
    // 1. constructor (text, choices, answer, difficulty)
    constructor(text, choices, answer, difficulty){
        this.text = text
        this.choices = choices
        this.answer = answer
        this.difficulty = difficulty

    }
    // 2. shuffleChoices()
    shuffleChoices(){
        
        for(let i = this.choices.length - 1 ; i>= 0; i--){
            let randomIndex = Math.floor(Math.random() * this.choices.length)
            //TODO why is better with (i + 1) 
            const temp = this.choices[i]
            this.choices[i] = this.choices[randomIndex]
            this.choices[randomIndex] = temp

        }
    }

   

    
} 




