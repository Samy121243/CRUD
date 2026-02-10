var productNameInput = document.getElementById("productName");
var productPriceInput = document.getElementById("productPrice");
var productDescInput = document.getElementById("productDesc");
var productCategoryInput = document.getElementById("productCategory");
var addProductButton = document.getElementById("addProduct");
var updateProductButton = document.getElementById("updateProduct");
var productContainer = [];
var currentIndex = 0;
if (localStorage.getItem("products") != null) {
  ((productContainer = JSON.parse(localStorage.getItem("products"))),
    console.log(productContainer));
  displayProducts(productContainer);
}
// add product

function addProduct() {
  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    desc: productDescInput.value,
    category: productCategoryInput.value,
  };

  productContainer.push(product);

  localStorage.setItem("products", JSON.stringify(productContainer));
  console.log(productContainer);

  displayProducts(productContainer);
  clearForm();
}

// clearing inputs
function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productDescInput.value = "";
  productCategoryInput.value = "";
}

// display products
function displayProducts(arr) {
  var products = "";
  for (var i = 0; i < arr.length; i++) {
    products += ` <tr>
                              <td>${arr[i].name}</td>
                              <td>${arr[i].price}</td>
                              <td>${arr[i].category}</td>
                              <td>${arr[i].desc}</td>
                              <td><button class="btn btn-success" onclick="setFormForUpdate(${i})">Update</button></td>
                              <td><button class="btn btn-warning" onclick="deleteProduct(${i})" >Delete</button></td>
                        </tr> `;
  }

  document.getElementById("tableBody").innerHTML = products;
}

// delete product
function deleteProduct(index) {
  productContainer.splice(index, 1);
  localStorage.setItem("products", JSON.stringify(productContainer));

  displayProducts(productContainer);

  console.log(productContainer);
}

// search product
function searchProduct(term) {
  var matchedProducts = [];
  for (var i = 0; i < productContainer.length; i++) {
    if (
      productContainer[i].name.toLowerCase().includes(term.toLowerCase()) ==
      true
    ) {
      matchedProducts.push(productContainer[i]);
      console.log(matchedProducts);
      displayProducts(matchedProducts);
    }
  }
}

function setFormForUpdate(index) {
  addProductButton.classList.replace("d-block", "d-none");
  updateProductButton.classList.replace("d-none", "d-block");

  productNameInput.value = productContainer[index].name;
  productPriceInput.value = productContainer[index].price;
  productDescInput.value = productContainer[index].desc;
  productCategoryInput.value = productContainer[index].category;

  currentIndex = index;
}

function updateProduct() {
  var product = {
    name: productNameInput.value,
    price: productPriceInput.value,
    desc: productDescInput.value,
    category: productCategoryInput.value,
  };
  productContainer[currentIndex] = product;
  localStorage.setItem("products", JSON.stringify(productContainer));
  console.log(productContainer);
  displayProducts(productContainer);
  clearForm();
  addProductButton.classList.replace("d-none", "d-block");    
  updateProductButton.classList.replace("d-block", "d-none");

}
  
// local storage
// localStorage.setItem("tt" , "dddd")
// localStorage.getItem("sam")
// console.log();

// localStorage.removeItem("sam")
// localStorage.clear()
// localStorage.length
// console.log(localStorage.length);

// console.log(localStorage.key(2));
