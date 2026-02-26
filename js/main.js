
// declaration function,  expression function, IIFE function
// [{}]
let allCartItems = document.getElementById('all-cart-items');
let allProductData = []
let emptyCart = document.querySelector('.emptyCart')
let finallTotalPrice = 0;
let allProductNumbers = 0;
let loading = document.querySelector('.loading')
let total_products = document.querySelector('.total-products')
let deleteElement = document.querySelector('.trash')
let cartIcon = document.querySelector(".cart-icon");
let cartMenu = document.querySelector(".cart-menu");


async function fetchData() {
   showSpinner()
   let response = await fetch('https://fakestoreapi.com/products');
   let resultRespnse = await response.json();
   showAllProducts(resultRespnse);
   hideSpinner()
   allProductData = resultRespnse;

}
fetchData()


function showAllProducts(data) {


   let divContainer = document.createElement('div');

   divContainer.classList.add('row', 'g-3')
   data.forEach(function (item, index) {
      divContainer.innerHTML += `
      <div class="col-md-4">
      <div class="card border-0 shadow p-4 text-bg-secondary border-warning"  >
<img src="${item.image}" class="card-img-top w-75" alt="...">
<div class="card-body">
   <h5 class="card-title">${item.category}</h5> 
   <p class="card-text">${item.title.split(' ').slice(0, 4).join(' ')}</p>
   <p >count: ${item.rating.count} - rate: ${item.rating.rate}</p>
   <p>price: ${item.price}$</p>
   <div class="btn-group" role="group" aria-label="Basic example">
<button type="button" class="btn btn-primary " onclick="decreaseCount (this)"><i class="fa-solid fa-minus "></i></button>
<button type="button" class="btn  btn-primary elemen-counter ">0</button>
<button type="button" class="btn btn-primary" onclick="increaseCount (this)"><i class="fa-solid fa-plus "></i></button>
</div>
<button class="btn btn-success" onclick="addItemsBahvior(${index}, this)">add to cart</button>
</div>
</div>
      </div>
      `
   });

   document.querySelector('.list').appendChild(divContainer)
}

function increaseCount(btn) {
   let counterElement = btn.previousElementSibling
   let count = Number(counterElement.textContent);
   counterElement.textContent = count + 1;
}
function decreaseCount(btn) {
   let counterElement = btn.nextElementSibling
   let count = Number(counterElement.textContent);
   if (count > 0) {
      counterElement.textContent = count - 1;
   }
}



// add items to cart

function addItemsToCart(price, img, quantity) {
   emptyCart.classList.add('d-none')
   let totalPrice = price * quantity;
   let cartItem = document.createElement('div');
   cartItem.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'border-bottom', 'py-2')
   cartItem.innerHTML = `
   <img src="${img}"  class="w-25">
   <div>
   <p> ${price}$ x ${quantity} =  ${totalPrice} $</p>
   </div>
   <i class=" trash fa-solid fa-trash-can text-muted "></i>
   `
   finallTotalPrice += totalPrice;
   document.querySelector('.badge').textContent = finallTotalPrice.toFixed(3)
   allProductNumbers += quantity
   total_products.textContent = allProductNumbers
   allCartItems.appendChild(cartItem)
}


// add behavior
function addItemsBahvior(index, btn) {
   let counterElement = btn.previousElementSibling.querySelector('.elemen-counter');
   let quantity = Number(counterElement.textContent);

   if (quantity == 0) return;

   let productImg = allProductData[index].image;
   let productPrice = allProductData[index].price
   addItemsToCart(productPrice, productImg, quantity);
   counterElement.textContent = 0
}


// loading spinner

function showSpinner() {
   loading.classList.remove('d-none');
   loading.classList.add('d-flex')
}
function hideSpinner() {
   loading.classList.remove('d-flex');
   loading.classList.add('d-none')
}

// delete product 

function addItemsToCart(price, img, quantity) {
   emptyCart.classList.add('d-none')
   let totalPrice = price * quantity;
   let cartItem = document.createElement('div');
   cartItem.classList.add('d-flex', 'justify-content-between', 'align-items-center', 'border-bottom', 'py-2')
   cartItem.innerHTML = `
      <img src="${img}"  class="w-25">
      <div>
         <p>${price}$ x ${quantity} = ${totalPrice}$</p>
      </div>
      <i class="trash fa-solid fa-trash-can text-muted" style="cursor:pointer"></i>
   `;
   let deleteBtn = cartItem.querySelector('.trash');
   deleteBtn.addEventListener("click", function () {
      cartItem.remove();
      finallTotalPrice -= totalPrice;
      document.querySelector('.badge').textContent = finallTotalPrice.toFixed(3);
      allProductNumbers -= quantity;
      total_products.textContent = allProductNumbers;
   });
   finallTotalPrice += totalPrice;
   document.querySelector('.badge').textContent = finallTotalPrice.toFixed(3);
   allProductNumbers += quantity;
   total_products.textContent = allProductNumbers;
   allCartItems.appendChild(cartItem);
}

// update total price


// task >>>>>>> delete item from cart / update total price  /  update total items
