const product = {
 name: "Wireless Headphones",
 description: "Over-ear headphones with 30-hour battery life.",
 price: "₹2,499",
 image: "https://example.com/headphones.jpg",
 tag: "25% OFF"
};

let uName = document.querySelector('#product-name')
let desc = document.querySelector('#product-description')
let price = document.querySelector('#product-price')
let image = document.querySelector('#product-image')
let tag = document.querySelector('#product-tag')


image.src = product.image
uName.textContent = product.name
uName.style.color = '#111827'

desc.textContent = product.description
price.textContent = product.price
tag.textContent = product.tag
price.style.fontSize = '20px'
price.style.fontWeight = 'bold'
tag.style.backgroundColor = '#FEE2E2'
tag.style.color = '#B91C1C'
