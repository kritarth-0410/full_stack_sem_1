function helper() {
    let p = document.querySelector('#time')
    let oldValue = p.innerText
    let newValue = Number(oldValue) + 1
    p.innerText = newValue
}

function startStopWatch(){
    setInterval(helper, 1000)
}

