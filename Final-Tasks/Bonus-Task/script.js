const productContainer = document.getElementById("productContainer");

fetch("https://fakestoreapi.com/products")
    .then(function(res) {
        return res.json();
    })
    .then(function(products) {

        products.forEach(function(product) {

            const card = document.createElement("div");

            card.classList.add("card");

            card.innerHTML = `
                <img src="${product.image}" alt="${product.title}">
                <h2>${product.title}</h2>
                <p>${product.description.slice(0, 80)}...</p>
                <p class="price">$${product.price}</p>
            `;

            productContainer.append(card);
        });
    })
    .catch(function(error) {
        console.log("Error:", error);
    });