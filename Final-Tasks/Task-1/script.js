// let api = document.querySelector("#products");

// // Task 1 — Product Cards

// fetch("https://fakestoreapi.com/products")
// .then(res => res.json())
// .then(products => {

//     products.forEach(product => {

//         api.innerHTML += `
//             <div class="card">

//                 <h3>${product.title}</h3>
//                 <img src="${product.image}">
//                 <p>Price: $${product.price}</p>
//                 <p>Category: ${product.category}</p>
//                 <p>Rating: ${product.rating.rate}</p>

//             </div>
//         `;

//     });

// });