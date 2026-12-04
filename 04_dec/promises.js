const URL = 'https://dummyjson.com/products'

async function getData(){
    try {
    const res = await fetch(URL)
    const data = await res.json()

    renderUI(data)
    }

    catch (err) {
        alert('Something went wrong!!')
        alert(err)
    }
}

getData()


function renderUI(data){
    console.log(data)
    const {products} = data


    for (let i = 0; i < products.length; i++){
        let priceInINR = Math.round(products[i].price * 100)
        let newDiv = document.createElement('div')
        newDiv.className = 'product'
        newDiv.innerHTML = `<h3>${products[i].title}</h3><img src = ${products[i].thumbnail} height = 200px>
        <p>Price: ₹${priceInINR}</p>`
        let parent = document.getElementById('prods')
        parent.appendChild(newDiv)
    }

}

