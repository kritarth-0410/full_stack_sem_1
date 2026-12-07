let URL = "https://api.github.com/users/";

async function main(tempUrl) {
  try {
    let data = await fetch(tempUrl);
    let res = await data.json();
    renderUI(res);
  } catch (err) {
    console.log("Something went wrong!!", err.message);
  }
}

function renderUI(data) {
  console.log(data);
  let parent = document.getElementById("root");
  parent.innerHTML = `<h2>${data.name}</h2> <h3>Username: ${data.login}</h3> <img src  = '${data.avatar_url}' height=200px width= 200px>
  `;
}

function handleSearch(e){
    let userName = e.target.value
    let newURL = URL + userName
    main(newURL)
}