let userName = ''
let userEmail = ''
let passWord = ''

function handleName(e){
    userName = e.target.value
}
function handleEmail(e){
    userEmail = e.target.value
}
function handlePassWord(e){
    passWord = e.target.value
}

function handleShow(){
    console.log(userName, userEmail, passWord)
}