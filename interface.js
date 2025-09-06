let resultado = document.querySelector('.resultado')
let botao = document.querySelector('.reset')
document.addEventListener('DOMContentLoaded' ,() =>{

    let squares = document.querySelectorAll('.square');

    squares.forEach(( square)  => {
       square.addEventListener('click' , handleClick);
    })

})

function recarregarPagina() {
  location.reload();
}

function handleClick (event){
   let square = event.target;
   let postion = square.id;

  if( handleMove(postion)){
  
    let h1 = document.createElement('p')
    h1.innerText = " gameOver! "
 
    resultado.appendChild(h1)
  };
   updateSquares();
}

function updateSquares(){
   let squares = document.querySelectorAll('.square')
   squares.forEach((square) => {
       let position = square.id;
       let symbol = board[position];

       if(symbol != ' '){
           square.innerHTML = ` <div class='${symbol}' ></div> `
       }
   })
}
function botaoo(){
    let squares = document.querySelectorAll('.square')
    squares.forEach((square) => {
        let position = square.id;
        let symbol = board[position]; 
    if(position == ""){
        return
    }
    
    }

        
    )}