 //forEach Method
// let numbers=[1,2,3,4]
// numbers.forEach((n)=>{
//     console.log(n*2)
//     console.log(n)
// })

let parentDiv = document.getElementById('buttonGrid');

let alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lettersArray = alphabet.split('');

lettersArray.forEach((letter) => {
    let button = document.createElement('button');
    button.textContent = letter;
    parentDiv.appendChild(button);

    button.addEventListener('click', (event) => {
    let pressLetter = event.target.innerText;
    let audio = new Audio(" " + pressLetter + ".wav");
    audio.play();
    });
  });
//   -------------------------------------------------------
 document.addEventListener('keypress', (event) => {
    let pressLetter = event.key.toUpperCase();
    if (alphabet.includes(pressLetter)) {
        let audio = new Audio(" " + pressLetter + ".wav");
        audio.play();
    }
});