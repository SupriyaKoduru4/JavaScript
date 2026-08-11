// Task 10 — Complete Product Card

let api = document.querySelector(".api");

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(products => {

    products.forEach(product => {

        api.innerHTML += `
            <div class="card">

                <img src="${product.image}" width="150">

                <h3>
                    Title: ${product.title}
                </h3>

                <p>
                    Category: ${product.category}
                </p>

                <p>
                    Description: ${product.description}
                </p>

                <p>
                    Price: $${product.price}
                </p>

                <p>
                    Rating: ${product.rating.rate}
                </p>

                <p>
                    Reviews: ${product.rating.count}
                </p>

                <button>
                    BUY NOW
                </button>

            </div>
        `;

    });

});