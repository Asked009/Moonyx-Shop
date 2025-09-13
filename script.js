const products = [
  {
    name: "iPhone 15 Pro",
    price: "349 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/f/f6/Phone_of_iPhone_15_Pro.png/revision/latest/scale-to-width-down/1000?cb=20250803153600"
  },
  {
    name: "iPhone 15",
    price: "279 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/0/05/IPhone_15_colors_2023-09.png/revision/latest/scale-to-width-down/1000?cb=20250804062639"
  },
  {
    name: "iPhone 14 Pro",
    price: "249 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/0/02/IPhone_14_Pro_colors_2022-09.png/revision/latest/scale-to-width-down/1000?cb=20250803205045"
  },
  {
    name: "iPhone 14",
    price: "189 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/f/f5/IPhone_14_colors_2023-03.png/revision/latest/scale-to-width-down/1000?cb=20250803205338"
  },
  {
    name: "iPhone 13 Pro",
    price: "179 990 Ft",
    image: "https://media.cdn.kaufland.de/product-images/400x400/0b04deec6890ea2480df453a49866e82.webp"
  },
  {
    name: "iPhone 13",
    price: "159 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/4/43/IPhone_13_%28Blue%29.png/revision/latest?cb=20241004135819"
  },
  {
    name: "iPhone 12 Pro",
    price: "139 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/1/12/IPhone_12_Pro_Max_back_colors.jpg/revision/latest/thumbnail/width/360/height/450?cb=20201014073402"
  },
  {
    name: "iPhone 12",
    price: "119 990 Ft",
    image: "https://static.wikia.nocookie.net/ipod/images/a/ae/IPhone_12_colors.png/revision/latest?cb=20201014130133"
  }
];

// A további kód változatlan


const productList = document.getElementById("product-list");
products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <h2>${product.name}</h2>
    <p>${product.price}</p>
    <button onclick="order('${product.name}')">Megrendelés</button>
  `;
  productList.appendChild(div);
});

function order(productName) {
  const productInput = document.getElementById("product");
  productInput.value = productName;
  document.getElementById("orderForm").scrollIntoView({ behavior: 'smooth' });
}

// AJAX alapú elküldés (opcionális)
document.getElementById("orderForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const form = this;
  const action = form.action;
  const formData = new FormData(form);

  try {
    const response = await fetch(action, {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      document.getElementById("confirmation").style.display = "block";
      form.reset();
    } else {
      alert("❌ Hiba történt a rendelés során.");
    }
  } catch (err) {
    alert("⚠️ Hálózati hiba!");
    console.error(err);
  }
});

const toggleBtn = document.getElementById("theme-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});
