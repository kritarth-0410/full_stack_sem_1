const URL = 'https://dummyjson.com/products?select=title,price&limit=10&skip=25'

function getData(){
    fetch(URL);
}