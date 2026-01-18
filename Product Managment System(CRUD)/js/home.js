var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDescriPtion = document.getElementById("productDescriPtion");
var productImage = document.getElementById("productImage");
var addBtn=document.getElementById("addBtn");
var updateBtn=document.getElementById("updateBtn");
var productList=[] ;

if(localStorage.getItem("productList")!=null){
productList=JSON.parse(localStorage.getItem("productList"));
displayProduct(productList);
}

function validateProduct(element){
  var regex = {
    prproductName:/^[A-Z][a-z0-9]{5,8}$/,
    productPrice:/^([1-9][0-9]|100)$/,
    productCategory:/(tv|laptop|phone|screen|other)/i,
    productDescriPtion:/.{10}/
  }

  if(regex[element.id].test(element.value)==true){
    
  }
}


function addProduct() {
  console.log(productImage.files[0].name);
  var product = {
    name: productName.value,
    price: productPrice.value,
    category: productCategory.value,
    descriPtion: productDescriPtion.value,
    image:`images/${productImage.files[0]?.name}`,
    id:productList.length
  };
  productList.push(product);
  updateLocalStorage();
  displayProduct(productList);
  reset();
  
}

function displayProduct(lista) {
  var cartona = ``;
  for (var i = 0; i < lista.length; i++) {
    cartona += `<div class="col-md-4 my-2 mx-0 border-black rounded-2 border overflow-hidden">
                <img src="${lista[i].image}" class="w-100 my-3" alt="product image">
                <h2 class="h1 mb-3">~${lista[i].newName?lista[i].newName:lista[i].name}</h2>
                <h4 class="h5 mb-3">~${lista[i].price}</h4>
                <p class="mb-3">~${lista[i].descriPtion}</p>
                <h5 class="h6 mb-3">~${lista[i].category}</h4>
                <button class="btn w-100 my-2 btn-outline-warning" onclick="getDataToUpdate(${i})">Update</button>
                <button class="btn w-100 my-2 btn-outline-danger" onclick="deleteProduct(${i})">Delete</button>
            </div>`;
  }
  document.getElementById("datalist").innerHTML = cartona;
}
function updateLocalStorage(){
  localStorage.setItem("productList",JSON.stringify(productList));
}
function reset() {
  productName.value = null;
  productPrice.value = null;
  productCategory.value = null;
  productDescriPtion.value = null;
  productImage.value = null;
}

function deleteProduct(index){
    productList.splice(index,1);    
     localStorage.setItem("productList",JSON.stringify(productList));
    displayProduct(productList);
}

function getDataToUpdate(index){
  productName.value=productList[index].name;
  productPrice.value=productList[index].price;
  productCategory.value=productList[index].category;
  productDescriPtion.value=productList[index].descriPtion;
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  currentIndex=index;

}

function updateProduct(currentIndex){
  productList[currentIndex].name=productName.value;
  productList[currentIndex].price=productPrice.value;
  productList[currentIndex].category=productCategory.value;
  productList[currentIndex].descriPtion=productDescriPtion.value;

 updateLocalStorage();
 displayProduct(productList);
 updateBtn.classList.add("d-none");
 addBtn.classList.remove("d-none");
 reset();
}

function searchProduct(searchValue){
  var searched=[]
  for(var i=0;i<productList.length;i++){
    if(productList[i].name.toLowerCase().includes(searchValue.toLowerCase())){
      console.log(productList[i].name);
      productList[i].newName=productList[i].name.replace(searchValue.toLowerCase(),`<span class="text-danger">${searchValue.toLowerCase()}</span>`)
      searched.push(productList[i]);
      
    }
  }
  displayProduct(searched);
}
