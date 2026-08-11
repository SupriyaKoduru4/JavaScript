// // Task 7 — Rating Details

// fetch("https://fakestoreapi.com/products")
// .then(res => res.json())
// .then(products => {

//     let api = document.querySelector(".api");

//     products.forEach(product => {

//         let div = document.createElement("div");

//         div.className = "card";

//         div.innerHTML = `
//             <p>Product: ${product.title}</p>
//             <p>Rating: ${product.rating.rate}</p>
//             <p>Reviews: ${product.rating.count}</p>
//         `;

//         api.appendChild(div);

//     });

// });