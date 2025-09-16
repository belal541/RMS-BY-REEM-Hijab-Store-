let Account = document.getElementById("Account-Lin");
let Accountd = document.querySelector(".Account-Dropdown");
let Mony = document.getElementById("Mony");
let MonyType = document.querySelector(".Mony-Type");

// Mony Dropdown Function
function MonyDropdown() {
    Mony.onclick = function() {
        let Monyvisibility = Mony.getBoundingClientRect();
        MonyType.style.top = `${Monyvisibility.bottom + 5}px`;
        MonyType.style.left = `${Monyvisibility.left}px`;

        let currentDisplay = window.getComputedStyle(MonyType).display;

        if (currentDisplay === "flex") {
            MonyType.style.opacity = "0";
            MonyType.style.display = "none";
        } else {
            MonyType.style.opacity = "1";
            MonyType.style.display = "flex";
        }
    }
}

// To Start The Function
MonyDropdown();


// Account Dropdown Function
function accountDropdown() {
    Account.onclick = function() {
        let Accountdvisibility = Account.getBoundingClientRect();
        Accountd.style.top = `${Accountdvisibility.bottom + 5}px`;
        Accountd.style.left = `${Accountdvisibility.left}px`;

        let currentDisplay = window.getComputedStyle(Accountd).display;

        if (currentDisplay === "flex") {
            Accountd.style.opacity = "0";
            Accountd.style.display = "none";
        } else {
            Accountd.style.opacity = "1";
            Accountd.style.display = "flex";
        }
    }
}

// To the Sticy third Navbar

let third = document.querySelector(".third");
let sticky = third.offsetTop;

window.addEventListener("scroll", function() {
    if (window.scrollY > sticky) {
        third.classList.add("sticky");
    }else {
        third.classList.remove("sticky");
    }
});


// To Start The Function
accountDropdown();



// Index file style function
function endexdynamicstyle() {
    // Web Style System



// Body Background Change System
let slidesData = [
  {img: "images/7xm68c2d03322f6e.jpg",title: "Our Fashion", subtitle: "New Arrivals"},
  {img: "images/a.jpg", title: "Our Fashion", subtitle: "Latest Trends"},
  {img: "images/7xm68c2cb7fafcb9.jpg", title: "Our Fashion", subtitle: "Elegant Styles"},
];

let carouselInner = document.querySelector(".carousel-inner");

// Generate slides dynamically
slidesData.forEach((slide, i) => {
  const div = document.createElement("div");
  div.classList.add("slide");
  if (i === 0) div.classList.add("active");
  div.style.backgroundImage = `url('${slide.img}')`;

  div.innerHTML = `
    <div class="text">
      <p>${slide.title}</p>
      <h1>${slide.subtitle}</h1>
    </div>
  `;

  carouselInner.appendChild(div);
});

    let slides = document.querySelectorAll(".slide");
    let prevBtn = document.querySelector(".prev");
    let nextBtn = document.querySelector(".next");
    let index = 0;
    let autoSlide;

    function showSlide(i) {
      slides.forEach(slide => slide.classList.remove("active"));
      slides[i].classList.add("active");
    }

    // Next Slide
    function nextSlide() {
      index = (index + 1) % slides.length;
      showSlide(index);
    }

    // Previous Slide
    function prevSlide() {
      index = (index - 1 + slides.length) % slides.length;
      showSlide(index);
    }

    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetAutoSlide();
    });

    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetAutoSlide();
    });

    // Auto Slide Every 4s
    function startAutoSlide() {
      autoSlide = setInterval(nextSlide, 4000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlide);
      startAutoSlide();
    }

    // To Start the Auto Slide
    startAutoSlide();
}

// To Start the Index File Style Function
if (document.getElementById("endex-pro")) {
    endexdynamicstyle();
}


// Catolo Padge Style

function catolgPadge() {
  let filterSVG = document.querySelector("main .products .filter-show i");
  let selectionI = document.querySelector("main .products .filter-show select");

  function stlying() {
    filterSVG.onclick = function () {
      if (selectionI.classList.contains("show")) {
        selectionI.classList.remove("show");
      } else {
        selectionI.classList.add("show");
      }
    };
  }

  // Start styling
  stlying();
}

// Start the function only on Products.html
if (window.location.pathname.endsWith("Products.html")) {
  catolgPadge();
}




let products = JSON.parse(localStorage.getItem("products")) || [];
let productsCopy = JSON.parse(localStorage.getItem("productsCopy")) || [];

fetch("https://www.niswafashion.com/collections/sale/products.json")
  .then(res => res.json())
  .then(data => {
    products = data.products;
    localStorage.setItem("products", JSON.stringify(products));

    productsCopy = [...products];
    localStorage.setItem("productsCopy", JSON.stringify(productsCopy));

    filterProducts(products);
  })
  .catch(err => console.log("Error:", err));


// main filtering function
function filterProducts(products) {
  for (let i = 0; i < products.length; i++) {
    delete products[i].body_html;
    delete products[i].product_type;
  }

  console.log("Filtering Products:", products);
}

// Dynamic Product Auto Fill Data
let productList = document.querySelector(".product-list");

// To Fill The Product
function DynamicProductAutoFillData() {
  productList.style.display = "grid";

  for (let i = 0; i < products.length; i++) {
    let productD = document.createElement("div");
    productD.className = "Pro";
    productD.style.position = "relative"; // to position discount badge
    productD.className = "Pro";

    // add staggered animation delay and trigger class
    productD.style.animationDelay = `${i * 80}ms`; // each item delayed by 80ms
    // add class that triggers the animation
    productD.classList.add("animate-in");


    // Product Image
    let productI = document.createElement("img");
    productI.src = products[i].images[0].src;
    productD.appendChild(productI);

    // ===== Discount Badge =====
    let compareAt = parseFloat(products[i].variants[0].compare_at_price);
    let price = parseFloat(products[i].variants[0].price);

    if (compareAt && compareAt > price) {
      let discountPercent = (((compareAt - price) / compareAt) * 100).toFixed(1);

      let discountBadge = document.createElement("span");
      discountBadge.className = "discount-badge";
      discountBadge.textContent = `-${discountPercent}%`;

      // style for discount badge
      discountBadge.style.position = "absolute";
      discountBadge.style.top = "10px";
      discountBadge.style.left = "10px";
      discountBadge.style.backgroundColor = "red";
      discountBadge.style.color = "white";
      discountBadge.style.padding = "4px 6px";
      discountBadge.style.fontSize = "12px";
      discountBadge.style.fontWeight = "bold";
      discountBadge.style.borderRadius = "4px";

      productD.appendChild(discountBadge);
    }

    // Product Title
    let productT = document.createElement("h3");
    let h3T = document.createTextNode(products[i].title);
    productT.appendChild(h3T);
    productD.appendChild(productT);

    // Show product sizes
    let productSD = document.createElement("div");
    productSD.className = `ProductSD`;
    for (let j = 0; j < products[i].options[0].values.length; j++) {
      let productS = document.createElement("p");
      let pS = document.createTextNode(`${products[i].options[0].values[j]}`);
      productS.appendChild(pS);
      productSD.appendChild(productS);
    }
    productD.appendChild(productSD);

    // Product Price
    let productP = document.createElement("h4");
    productP.className = `Product-Size`;

    if (compareAt && compareAt > price) {
      // strike old price
      let oldPrice = document.createElement("span");
      oldPrice.textContent = `$${compareAt}`;
      oldPrice.style.textDecoration = "line-through";
      oldPrice.style.color = "#999";
      oldPrice.style.marginRight = "8px";

      productP.appendChild(oldPrice);
    }

    let newPrice = document.createElement("span");
    newPrice.textContent = `$${price}`;
    newPrice.style.fontWeight = "bold";
    productP.appendChild(newPrice);

    productD.appendChild(productP);

    // See Option button
    let ProductB = document.createElement("button");
    let BT = document.createTextNode(`See Option`);
    ProductB.appendChild(BT);
    ProductB.addEventListener("click", () => showProductInfo(i));
    productD.appendChild(ProductB);

    productList.appendChild(productD);
  }
}



// Filting and Check to work
if (document.querySelector(".sort-by")) {


  setTimeout(() => {
  DynamicProductAutoFillData()
}, 3000);


  let sortSelect = document.querySelector(".sort-by");

sortSelect.addEventListener("change", function () {
  let val = this.value;

  switch (val) {
    case "manual": // Featured
      products = [...productsCopy];
      break;

    case "best-selling": // Sort by highest discount
      products = [...productsCopy].sort((a, b) => {
        let discountA =
          a.variants[0].compare_at_price && a.variants[0].price
            ? parseFloat(a.variants[0].compare_at_price) -
              parseFloat(a.variants[0].price)
            : 0;

        let discountB =
          b.variants[0].compare_at_price && b.variants[0].price
            ? parseFloat(b.variants[0].compare_at_price) -
              parseFloat(b.variants[0].price)
            : 0;

        return discountB - discountA; // bigger discount first
      });
      break;

    case "title-ascending": // A-Z
      products = [...productsCopy].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
      break;

    case "title-descending": // Z-A
      products = [...productsCopy].sort((a, b) =>
        b.title.localeCompare(a.title)
      );
      break;

    case "price-ascending": // Price Low → High
      products = [...productsCopy].sort(
        (a, b) => parseFloat(a.variants[0].price) - parseFloat(b.variants[0].price)
      );
      break;

    case "price-descending": // Price High → Low
      products = [...productsCopy].sort(
        (a, b) => parseFloat(b.variants[0].price) - parseFloat(a.variants[0].price)
      );
      break;

    case "created-descending": // New → Old
      products = [...productsCopy].sort(
        (a, b) => new Date(b.created_at) - new Date(a.created_at)
      );
      break;

    case "created-ascending": // Old → New
      products = [...productsCopy].sort(
        (a, b) => new Date(a.created_at) - new Date(b.created_at)
      );
      break;
  }

  // Clear old products and show new ones
  productList.innerHTML = "";
  DynamicProductAutoFillData();
});

}


// The Last Step Before The Card
function showProductInfo(i) {
  productList.style.display = "none";

  let ProInfo = document.querySelector(".Info");
  ProInfo.innerHTML = "";

  // main image container
  let mainImageBox = document.createElement("div");
  mainImageBox.className = "main-image-box";

  let mainImage = document.createElement("img");
  mainImage.src = products[i].images[0].src;
  mainImage.className = "main-image";
  mainImageBox.appendChild(mainImage);

  // thumbnails
  let imagD = document.createElement("div");
  imagD.className = "INPro-I";

  for (let j = 0; j < products[i].images.length; j++) {
    let productI = document.createElement("img");
    productI.src = products[i].images[j].src;
    productI.addEventListener("click", () => {
      mainImage.src = products[i].images[j].src;
    });
    imagD.appendChild(productI);
  }

  ProInfo.appendChild(mainImageBox);
  ProInfo.appendChild(imagD);

  let productT = document.createElement("h2");
  productT.textContent = products[i].title;
  ProInfo.appendChild(productT);

  let priceBox = document.createElement("div");
  priceBox.className = "price-box";

  let productP = document.createElement("span");
  productP.className = "price";
  productP.textContent = `$${products[i].variants[0].price}`;
  priceBox.appendChild(productP);

  if (products[i].variants[0].compare_at_price) {
    let compareP = document.createElement("span");
    compareP.className = "compare-price";
    compareP.textContent = `$${products[i].variants[0].compare_at_price}`;
    priceBox.appendChild(compareP);
  }
  ProInfo.appendChild(priceBox);

  let productvendor = document.createElement("p");
  productvendor.innerHTML = `<strong>Vendor:</strong> ${products[i].vendor}`;
  ProInfo.appendChild(productvendor);

  let tagsBox = document.createElement("p");
  tagsBox.innerHTML = `<strong>Tags:</strong> ${products[i].tags.join(", ")}`;
  ProInfo.appendChild(tagsBox);

  let sizeBox = document.createElement("div");
  sizeBox.className = "size-options";
  let sizeTitle = document.createElement("h4");
  sizeTitle.textContent = "Available Sizes:";
  sizeBox.appendChild(sizeTitle);

  products[i].options.find(o => o.name === "Size").values.forEach(size => {
    let btn = document.createElement("button");
    btn.textContent = size;
    btn.value = size
    btn.className = "size-btn";

    btn.addEventListener("click", () => {
      document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });

    sizeBox.appendChild(btn);
  });
  ProInfo.appendChild(sizeBox);

  let colorBox = document.createElement("div");
  colorBox.className = "color-options";
  let colorTitle = document.createElement("h4");
  colorTitle.textContent = "Colors:";
  colorBox.appendChild(colorTitle);

  products[i].options.find(o => o.name === "Color").values.forEach(color => {
    let c = document.createElement("span");
    c.className = "color-circle";
    c.style.backgroundColor = color.toLowerCase();
    c.addEventListener("click", () => {
      document.querySelectorAll(".color-circle").forEach(col => col.classList.remove("active"));
      c.classList.add("active");
    });
    colorBox.appendChild(c);
  });
  ProInfo.appendChild(colorBox);

  let qtyBox = document.createElement("div");
  qtyBox.className = "qty-box";

  let minusBtn = document.createElement("button");
  minusBtn.textContent = "-";

  let qtyInput = document.createElement("input");
  qtyInput.type = "number";
  qtyInput.value = 1;
  qtyInput.min = 1;

  let plusBtn = document.createElement("button");
  plusBtn.textContent = "+";

  minusBtn.addEventListener("click", () => {
    if (qtyInput.value > 1) qtyInput.value--;
  });
  plusBtn.addEventListener("click", () => {
    qtyInput.value++;
  });

  qtyBox.appendChild(minusBtn);
  qtyBox.appendChild(qtyInput);
  qtyBox.appendChild(plusBtn);

  ProInfo.appendChild(qtyBox);

  let addToCartBtn = document.createElement("button");
  addToCartBtn.className = "add-to-cart";
  addToCartBtn.textContent = "Add To Cart";
  addToCartBtn.addEventListener("click", () => SaveTheAddPro(i))
  ProInfo.appendChild(addToCartBtn);

  let buyNowBtn = document.createElement("button");
  buyNowBtn.className = "buy-now";
  buyNowBtn.textContent = "Buy Now";
  ProInfo.appendChild(buyNowBtn);
}



// Get old cart or start empty
let cart = JSON.parse(localStorage.getItem("addpro")) || [];

// Get The Elemants
function SaveTheAddPro(i) {
  let count = document.querySelector(".qty-box input").value;
  let sizeBtn = document.querySelector(".size-btn.active");
  let colorCircle = document.querySelector(".color-circle.active");
  let image = document.querySelector(".main-image").src

  // Validation
  if (!count || count <= 0) {
    alert("من فضلك حدد الكمية");
    return;
  }
  if (!sizeBtn) {
    alert("من فضلك اختر المقاس");
    return;
  }
  if (!colorCircle) {
    alert("من فضلك اختر اللون");
    return;
  }

  let size = sizeBtn.value;
  let color = window.getComputedStyle(colorCircle).backgroundColor;
  let id = products[i].id;

  let addpro = {
    id: id,
    size: size,
    color: color,
    quantity: count,
    image : image,
    title: products[i].title,
    price: products[i].variants[0].price
  };

  // Push new product
  cart.push(addpro);

  // Save back to localStorage
  localStorage.setItem("addpro", JSON.stringify(cart));

  alert("Product Saved ✅");
}





























function DynamicCartFill() {
  let cartContainer = document.createElement("div");
  cartContainer.className = "cart-container";

  let cartItems = JSON.parse(localStorage.getItem("addpro")) || [];

  if (cartItems.length === 0) {
    cartContainer.innerHTML = `<p class="empty">Your cart is empty 🛒</p>`;
  } else {
    let total = 0;

    for (let i = 0; i < cartItems.length; i++) {
      let item = cartItems[i];

      let cartRow = document.createElement("div");
      cartRow.className = "cart-row";

      let cartInfo = document.createElement("div");
      cartInfo.className = "cart-info";

      let img = document.createElement("img");
      img.src = item.image || "images/default.png";
      img.alt = item.title;

      let infoBox = document.createElement("div");
      let title = document.createElement("h3");
      title.textContent = item.title;

      let details = document.createElement("p");
      details.innerHTML = `
        Size: ${item.size} | 
        Color: <span class="color-box" style="background:${item.color}"></span> |
        <span class="unit-price">$${item.price}</span> × <span class="unit-qty">${item.quantity}</span>
      `;

      infoBox.appendChild(title);
      infoBox.appendChild(details);

      cartInfo.appendChild(img);
      cartInfo.appendChild(infoBox);

      let itemTotal = parseFloat(item.price) * parseInt(item.quantity);
      total += itemTotal;

      let priceBox = document.createElement("div");
      priceBox.className = "cart-price";
      priceBox.textContent = `$${itemTotal.toFixed(2)}`;

      let qtyBox = document.createElement("div");
      qtyBox.className = "cart-qty";
      let qtyInput = document.createElement("input");
      qtyInput.type = "number";
      qtyInput.value = item.quantity;
      qtyInput.min = 1;
      qtyInput.dataset.index = i;
      qtyBox.appendChild(qtyInput);

      let removeBox = document.createElement("div");
      removeBox.className = "cart-remove";
      let removeBtn = document.createElement("button");
      removeBtn.dataset.index = i;
      removeBtn.className = "cart-remove-btn";
      removeBtn.innerHTML = `<i class="fa fa-trash"></i>`;
      removeBox.appendChild(removeBtn);

      cartRow.appendChild(cartInfo);
      cartRow.appendChild(priceBox);
      cartRow.appendChild(qtyBox);
      cartRow.appendChild(removeBox);

      cartContainer.appendChild(cartRow);
    }

    let totalBox = document.createElement("div");
    totalBox.className = "cart-total";
    totalBox.innerHTML = `<h3>Total: $${total.toFixed(2)}</h3>`;

    let checkout = document.createElement("button");
    checkout.className = "checkout-C";
    checkout.innerHTML = "Pay";
    totalBox.appendChild(checkout);

    cartContainer.appendChild(totalBox);
  }

  document.querySelector("main").appendChild(cartContainer);

  // Handle clicks inside the cart
  cartContainer.addEventListener("click", (e) => {
    let btn = e.target.closest("button");
    if (!btn) return;

    if (btn.classList.contains("cart-remove-btn")) {
      let index = btn.dataset.index;
      cartItems.splice(index, 1);
      localStorage.setItem("addpro", JSON.stringify(cartItems));
      location.reload();
    }

    // زرار الـ Pay
    if (btn.classList.contains("checkout-C")) {
      checkoutData();
    }
  });

  // Handle quantity change
  cartContainer.addEventListener("input", (e) => {
    if (e.target.type === "number") {
      let index = e.target.dataset.index;
      cartItems[index].quantity = parseInt(e.target.value) || 1;
      localStorage.setItem("addpro", JSON.stringify(cartItems));
      location.reload();
    }
  });
}

// Call function
if (window.location.pathname.endsWith("card.html") || window.location.pathname.endsWith("checkout.html")) {
  DynamicCartFill();
}

function checkoutData() {
  window.location.href = "checkout.html";
}



function endex8Pro() {
  productList = document.getElementById("endex-pro")


  productList.style.display = "grid";

  for (let i = 0; i < 10 ; i++) {

    let productD = document.createElement("div");
    productD.className = "Pro";
    productD.style.position = "relative"; // to position discount badge
    productD.className = "Pro";

    // add staggered animation delay and trigger class
    productD.style.animationDelay = `${i * 80}ms`; // each item delayed by 80ms
    // add class that triggers the animation
    productD.classList.add("animate-in");


    // Product Image
    let productI = document.createElement("img");
    productI.src = products[i].images[0].src;
    productD.appendChild(productI);

    // ===== Discount Badge =====
    let compareAt = parseFloat(products[i].variants[0].compare_at_price);
    let price = parseFloat(products[i].variants[0].price);

    if (compareAt && compareAt > price) {
      let discountPercent = (((compareAt - price) / compareAt) * 100).toFixed(1);

      let discountBadge = document.createElement("span");
      discountBadge.className = "discount-badge";
      discountBadge.textContent = `-${discountPercent}%`;

      // style for discount badge
      discountBadge.style.position = "absolute";
      discountBadge.style.top = "10px";
      discountBadge.style.left = "10px";
      discountBadge.style.backgroundColor = "red";
      discountBadge.style.color = "white";
      discountBadge.style.padding = "4px 6px";
      discountBadge.style.fontSize = "12px";
      discountBadge.style.fontWeight = "bold";
      discountBadge.style.borderRadius = "4px";

      productD.appendChild(discountBadge);
    }

    // Product Title
    let productT = document.createElement("h3");
    let h3T = document.createTextNode(products[i].title);
    productT.appendChild(h3T);
    productD.appendChild(productT);

    // Show product sizes
    let productSD = document.createElement("div");
    productSD.className = `ProductSD`;
    for (let j = 0; j < products[i].options[0].values.length; j++) {
      let productS = document.createElement("p");
      let pS = document.createTextNode(`${products[i].options[0].values[j]}`);
      productS.appendChild(pS);
      productSD.appendChild(productS);
    }
    productD.appendChild(productSD);

    // Product Price
    let productP = document.createElement("h4");
    productP.className = `Product-Size`;

    if (compareAt && compareAt > price) {
      // strike old price
      let oldPrice = document.createElement("span");
      oldPrice.textContent = `$${compareAt}`;
      oldPrice.style.textDecoration = "line-through";
      oldPrice.style.color = "#999";
      oldPrice.style.marginRight = "8px";

      productP.appendChild(oldPrice);
    }

    let newPrice = document.createElement("span");
    newPrice.textContent = `$${price}`;
    newPrice.style.fontWeight = "bold";
    productP.appendChild(newPrice);

    productD.appendChild(productP);

    // See Option button
    let ProductB = document.createElement("button");
    let BT = document.createTextNode(`See Option`);
    ProductB.appendChild(BT);
    ProductB.addEventListener("click", () => {
      window.location.href = "HTML/Products.html";
    });
    productD.appendChild(ProductB);

    productList.appendChild(productD);
  }
}

if (document.getElementById("endex-pro")) {
  setTimeout(() => {
    endex8Pro();
  }, 3000);
}


let links = document.querySelectorAll('nav a');
let blogLink = Array.from(links).find(a => a.textContent.trim() === "Blog");

if (blogLink) {
  blogLink.addEventListener("click", function(e) {
    e.preventDefault();
    window.alert(`Sorry, the Blog Page will be available soon`);
  });
}





console.log("Nice 😊, JS File is Working ✔️");