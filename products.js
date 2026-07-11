const products=[

{
name:"HP Laptop",
category:"Laptop",
price:65000,
image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
},

{
name:"Dell Laptop",
category:"Laptop",
price:72000,
image:"https://images.unsplash.com/photo-1517336714739-489689fd1ca8?w=500"
},

{
name:"iPhone 15",
category:"Phone",
price:85000,
image:"https://images.unsplash.com/photo-1592286927505-1def25115558?w=500"
},

{
name:"Samsung Galaxy",
category:"Phone",
price:55000,
image:"https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500"
},

{
name:"Wireless Headphones",
category:"Accessories",
price:3500,
image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
},

{
name:"Mechanical Keyboard",
category:"Accessories",
price:4500,
image:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500"
}

];

const productContainer=document.getElementById("products");

const category=document.getElementById("category");

const sort=document.getElementById("sort");

const search=document.getElementById("search");

function display(data){

productContainer.innerHTML="";

data.forEach(product=>{

productContainer.innerHTML+=`

<div class="product-card">

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p>${product.category}</p>

<h2>₹${product.price}</h2>

<button>Add to Cart</button>

</div>

`;

});

}

display(products);

function filterProducts(){

let filtered=[...products];

if(category.value!="all"){

filtered=filtered.filter(item=>item.category===category.value);

}

if(search.value!=""){

filtered=filtered.filter(item=>

item.name.toLowerCase().includes(search.value.toLowerCase())

);

}

if(sort.value=="low"){

filtered.sort((a,b)=>a.price-b.price);

}

if(sort.value=="high"){

filtered.sort((a,b)=>b.price-a.price);

}

display(filtered);

}

category.addEventListener("change",filterProducts);

sort.addEventListener("change",filterProducts);

search.addEventListener("keyup",filterProducts);