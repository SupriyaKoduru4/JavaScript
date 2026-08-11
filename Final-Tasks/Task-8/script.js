// Task 8 — First 20 Characters

fetch("https://fakestoreapi.com/products")
.then(res => res.json())
.then(products => {

    let api = document.querySelector(".api");

    products.forEach(product => {

        let div = document.createElement("div");

        div.className = "card";

        div.innerHTML = `
            <p>Title: ${product.title}</p>
            <p> Description: ${product.description.slice(0, 20)} </p>

            <hr>
        `;

        api.appendChild(div);

    });

});