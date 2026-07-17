export class InputManager{

    constructor(){

        this.keys = {}

        window.addEventListener("keydown",(e)=>{

            this.keys[e.code]=true
            console.log(event.code);

        })

        window.addEventListener("keyup",(e)=>{

            this.keys[e.code]=false
            console.log(event.code);

        })

    }

}