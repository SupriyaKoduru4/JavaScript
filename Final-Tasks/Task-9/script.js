// Task 9 — Change Button Content

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(products => {

    let api = document.querySelector(".api");

    products.forEach(product => {

        let div = document.createElement("div");

        div.className = "card";

        div.innerHTML = `
            <h3>${product.title}</h3>

            <button>
                Buy for $${product.price}
            </button>
        `;

        api.appendChild(div);

    });

});