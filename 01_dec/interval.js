let seconds = 1;
let id = null;
function display(){
    let timeEleent = document.getElementById('time')
    timeEleent.innerText = seconds
    
    seconds++
}

function startStopWatch(){
    id = setInterval(display, 1000)

    document.querySelector('button').disabled = true 
    document.querySelectorAll('button')[1].disabled = false  
    
    // document.querySelector('button')
    // Style.display = 'none'
}

function stopStopWatch(){
    document.querySelector('button').disabled = false 
    document.querySelectorAll('button')[1].disabled = true  
    clearInterval(id)

}

