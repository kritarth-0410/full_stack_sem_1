// function handleInput(e){
//     console.log(e)
//     console.log(e.target.value)

//     if (e.ctrlKey == true && e.key == 'v'){
//         alert('Not Allowed')
//     }
// }




function handleInput(e){
    // console.log(e)
    let res = e.target.value
    let userName = document.getElementById('user-name')
    userName.textContent = res
}