// cart modal
let cartsection = document.querySelector(".cart-section")
let cartproducts = document.querySelector(".cart-modal")
let checkout = document.querySelector(".checkout")
let close = document.querySelector(".wrapper-icon")
cartsection.addEventListener("click", (e) => {
    cartproducts.style.display = "flex"
    checkout.style.display = "flex"
    cartsection.style.display = "none"
    document.querySelector(".product-category").style.display = "block"
    document.querySelector(".product-type-start").style.display = "none"
})
close.addEventListener("click", (e) => {
    cartproducts.style.display = "none"
    checkout.style.display = "none"
    cartsection.style.display = "flex"
    document.querySelector(".product-category").style.display = "block"
    document.querySelector(".product-type-start").style.display = "block"
})
window.onclick = function(event) {
    if (event.target == cartproducts) {
        cartproducts.style.display = "none";
        cartsection.style.display = "flex"

    }
}

// slider for products
document.querySelectorAll('.slider-section').forEach(section => {
    const productivity = section.querySelector('.productivity');
    const prevBtn = section.querySelector('.previouslide');
    const nextBtn = section.querySelector('.nextslide');
    const buyingproduct = section.querySelector('.buying-product');
    let offset = 0;
    let trueslide = true

    nextBtn.addEventListener("click", () => {
        if (offset <= 0 || offset <= 810 || offset <= 1620) {
            offset += 810;
        }
        if (offset == 2430) {
            offset -= 810;
        }
        productivity.style.transform = `translateX(-${offset}px)`;

    });

    prevBtn.addEventListener("click", () => {
        if (offset >= 2360 || offset >= 1620 || offset >= 810) {
            offset -= 810;
        }
        productivity.style.transform = `translateX(-${offset}px)`;
    });
});


// responsive footer
let responsive = document.querySelector(".responisve-footer")
let footer = document.querySelector(".real-footer")
let closeresponsive = document.querySelector("#responisve-close")
let response = false

responsive.addEventListener("click", (e) => {
    if (!response) {
        response = true
        footer.style.display = "block"
        closeresponsive.classList.replace("ri-add-fill", "ri-subtract-fill")
    } else {
        response = false
        footer.style.display = "none"
        closeresponsive.classList.replace("ri-subtract-fill", "ri-add-fill")
    }

})


// product showing start
let diary = [
    { name: "Amul Tazza Toned Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹29" },
    { name: "Gokul Full Cream Milk", Image: "dairy/gokul-milk.avif", quantity: "500 ml", price: "₹37" },
    { name: "Amul Cow Milk", Image: "dairy/amul-cow-milk.avif", quantity: "500 ml", price: "₹29" },
    { name: "Amul Masti Pouch Curd", Image: "dairy/masti-dahi.avif", quantity: "390 ml", price: "₹35" },
    { name: "Yojana Poultry Power White Eggs - 6 pcs", Image: "dairy/yojnaeggs6pcs.avif", quantity: "6 peices", price: "₹29" },
    { name: "Amul Salted Butter", Image: "dairy/amul-salted-butter.avif", quantity: "100 g", price: "₹58" },
    { name: "Amul Masti Cup Curd", Image: "dairy/amsti-curd-cup.avif", quantity: "200 g", price: "₹24" },
    { name: "Yojana Poultry Power White Eggs", Image: "dairy/yojnapoultryegg12.avif", quantity: "12 peices", price: "₹107" },
    { name: "Amul Taaza Homogenised Toned Milk", Image: "dairy/amul-tzzaatonelmilk-1l.avif", quantity: "! ltr", price: "₹74" },
    { name: "Britannia Vitarich Sandwich White Bread", Image: "dairy/britania-white-bread.avif", quantity: "350 g", price: "₹40" },
    { name: "Amul Masti Cup Cup Curd", Image: "dairy/masti-dahi-cup400g.avif", quantity: "400 g", price: "₹47" },
    { name: "Britannia Brown Bread", Image: "dairy/britania-brown-bread.avif", quantity: "400 g", price: "₹40" },
    { name: "Gokul Satvik Pasteurized Cow Milk", Image: "dairy/gokul-stavikmil.avif", quantity: "500 ml", price: "₹29" },
    { name: "Amul Gold Full Cream Milk", Image: "dairy/amul-goldmilk.avif", quantity: "500 ml", price: "₹35" },
    { name: "Amul Taaza Toned Milk", Image: "dairy/amul-tazzatonedmilk-200ml.avif", quantity: "200ml", price: "₹29" },
]
let diary2 = [
    { name: "Amul Tazza Toned Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹29" },
    { name: "Gokul Full Cream Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹37" },
    { name: "Amul Cow Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹29" },
    { name: "Amul Masti Pouch Curd", Image: "dairy/amul-milk.avif", quantity: "390 ml", price: "₹35" },
    { name: "Yojana Poultry Power White Eggs - 6 pcs", Image: "dairy/amul-milk.avif", quantity: "6 peices", price: "₹29" },
    { name: "Amul Salted Butter", Image: "dairy/amul-milk.avif", quantity: "100 g", price: "₹58" },
    { name: "Amul Masti Cup Curd", Image: "dairy/amul-milk.avif", quantity: "200 g", price: "₹24" },
    { name: "Yojana Poultry Power White Eggs", Image: "dairy/amul-milk.avif", quantity: "12 peices", price: "₹107" },
    { name: "Amul Taaza Homogenised Toned Milk", Image: "dairy/amul-milk.avif", quantity: "! ltr", price: "₹74" },
    { name: "Britannia Vitarich Sandwich White Bread", Image: "dairy/amul-milk.avif", quantity: "350 g", price: "₹40" },
    { name: "Amul Masti Cup Cup Curd", Image: "dairy/amul-milk.avif", quantity: "400 g", price: "₹47" },
    { name: "Britannia Brown Bread", Image: "dairy/amul-milk.avif", quantity: "400 g", price: "₹40" },
    { name: "Gokul Satvik Pasteurized Cow Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹29" },
    { name: "Amul Gold Full Cream Milk", Image: "dairy/amul-milk.avif", quantity: "500 ml", price: "₹35" },
    { name: "Amul Taaza Toned Milk", Image: "dairy/amul-milk.avif", quantity: "200ml", price: "₹29" },
]

function showingproduct() {
    let clutter = ""
    diary.forEach((product, index) => {
        clutter += ` <div class="buying-product">
         <div class="buying-product-image">
                        <img src="${product.Image}" alt="">
                    </div>
                    <div class="buying-product-details">
                        <div class="buying-product-timing">
                            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=180/assets/eta-icons/15-mins-filled.png" alt="">
                            <div>17 Mins</div>
                        </div>
                        <div class="buying-porduct-name">${product.name}</div>
                        <div class="buying-product-weight">${product.quantity}</div>
                        <div class="buying-product-value">
                            <div class="buying-product-price">${product.price}</div>
                            <div class="product-adding" data-index=${index}>ADD</div>
                        </div>
                    </div>
                    </div>`

    })
    localStorage.setItem("prods", clutter)
    document.querySelector(".productivity").innerHTML = localStorage.getItem("prods")
}
showingproduct();

function showingproduct2() {
    let clutter = ""
    diary2.forEach((product, index) => {
        clutter += ` <div class="buying-product">
         <div class="buying-product-image">
                        <img src="${product.Image}" alt="">
                    </div>
                    <div class="buying-product-details">
                        <div class="buying-product-timing">
                            <img src="https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=180/assets/eta-icons/15-mins-filled.png" alt="">
                            <div>17 Mins</div>
                        </div>
                        <div class="buying-porduct-name">${product.name}</div>
                        <div class="buying-product-weight">${product.quantity}</div>
                        <div class="buying-product-value">
                            <div class="buying-product-price">${product.price}</div>
                            <div class="product-adding" data-index=${index}>ADD</div>
                        </div>
                    </div>
                    </div>`

    })
    document.querySelector(".productivity2").innerHTML = clutter
}
showingproduct2();

let cart = JSON.parse(localStorage.getItem("cart")) || []

function addtocart() {
    document.querySelector(".productivity").addEventListener("click", (e) => {
        if (e.target.classList.contains("product-adding")) {
            cart.push(diary[e.target.dataset.index])
            localStorage.setItem("cart", JSON.stringify(cart));
            showtocart()
        }
    });

    document.querySelector(".productivity2").addEventListener("click", (e) => {
        if (e.target.classList.contains("product-adding")) {
            cart.push(diary[e.target.dataset.index])
            localStorage.setItem("cart", JSON.stringify(cart));
            showtocart()
        }
    });
}
addtocart();
console.log(cart)


function showtocart() {
    let cluttering = ""
    cart.forEach((prod, index) => {
        cluttering += `  <div class="deleivery-products">
            <div class="product-image">
                <img src="${prod.Image}" alt="">
            </div>
            <div class="about-product">
                <div class="product-desc">
                    <div class="product-name">${prod.name}</div>
                    <div class="product-weight">${prod.quantity}</div>
                    <div class="product-price">${prod.price}</div>
                </div>
                <div class="product-quantity">
                    <div class="decreament" data-index=${index}>-</div>
                    <div class="product-count">1</div>
                    <div class="increament">+</div>
                </div>  
            </div>
        </div>`
    })
    document.querySelector(".buy-products").innerHTML = cluttering
}
showtocart();

// increament dcreament fucntifon
// increat
function delerteitme() {
    document.querySelectorAll(".decreament").forEach((element => {
        element.addEventListener("click", (e) => {
            let indexing = e.target.dataset.index
            console.log(indexing)
        })
    }))
}



// doing search engine
// let input = document.querySelector("#searchin")

// input.addEventListener("focus", (e) => {
//     document.querySelector(".main").style.display = "none"
//         // document.querySelector(".first-hero-section").style.display = "none"
//         // document.querySelector(".product-category").style.display = "none"
//         // document.querySelectorAll(".product-type-start").style.display = "none"
// })
// input.addEventListener("input", (e) => {
//     console.log(input.value)
// })



// console.log(localStorage.getItem("adding"))











// var arr = [
//     { name: "Petals of roses", image: "https://images.unsplash.com/photo-1518621736915-f3b1c41bfd00?q=80&w=3786&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "Animals of town", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?q=80&w=2688&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "the crowd of city", image: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=3872&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "fruits of planet", image: "https://images.unsplash.com/photo-1618897996318-5a901fa6ca71?q=80&w=3764&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "orange peeled", image: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=3337&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "web design", image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=3870&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
//     { name: "apple juice", image: "https://images.unsplash.com/photo-1576673442511-7e39b6545c87?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
// ]

// function showTheCards() {
//     var clutter = "";
//     arr.forEach(function(obj) {
//         clutter += `<div class="box">
//         <img class="cursor-pointer" src="${obj.image}" alt="image">
//         <div class="caption">${obj.name}</div>
//     </div>`;
//     })

//     document.querySelector(".container")
//         .innerHTML = clutter;
// }

// function handleSearchFunctionality() {
//     var input = document.querySelector("#searchinput");


//     input
//         .addEventListener("focus", function() {
//             document.querySelector(".overlay").style.display = "block";
//         })

//     input
//         .addEventListener("blur", function() {
//             document.querySelector(".overlay").style.display = "none";
//         })

//     input
//         .addEventListener("input", function() {
//             const filteredArray = arr.filter(obj => obj.name.toLowerCase().startsWith(input.value));
//             var clutter = "";
//             filteredArray.forEach(function(obj) {
//                 clutter += `<div class="res flex px-8 py-3">
//             <i class="ri-search-line font-semibold mr-5"></i>
//             <h3 class="font-semibold">${obj.name}</h3>
//         </div>`
//             })
//             document.querySelector(".searchdata").style.display = "block";
//             document.querySelector(".searchdata").innerHTML = clutter;
//         })
// }

// handleSearchFunctionality();
// showTheCards();