let x = 0
let y = 0
let op = '+'
function num1(e){
    x = Number(e.target.value)
}
function num2(e){
    y = Number(e.target.value)
}
function selectOperator(e){
    op= e.target.value
}
function result(){
    let ans = 0
    if (op == '+'){
        ans = x + y
    }
    else if (op == '-'){
        ans = x - y
    }
    else if (op == '*'){
        ans = x * y
    }
    else if (op == '/'){
        ans = x / y
    }
    let result = document.getElementById('res')
    result.textContent = ans
}

