document.write("<p>Hello world!!!</p>");

const tableBody = document.getElementById("table-body");
const btnCreate = document.getElementById('create-btn');
const btnClear = document.getElementById('clear-btn');
const clickBtn = document.getElementById('click-btn');
const nav = document.getElementById('nav');


clickBtn.onclick = ()=>{
    console.log("Click me isclicked....");
    //clickBtn.innerHTML += "+";
    
    if (clickBtn.innerHTML == "Dark Theme")
    {
        clickBtn.innerHTML = "Light Theme";
        //delete old class
       
        //add new class
         nav.classList.remove('navbar-dark');
        nav.classList.remove('bg-dark');
        
         nav.classList.add('navbar-light');
        nav.classList.add('bg-primary');

       

    }
    else{
        clickBtn.innerHTML = "Dark Theme";
        nav.classList.remove('navbar-light');
        nav.classList.remove('bg-primary');

        nav.classList.add('navbar-dark');
        nav.classList.add('bg-dark');
    }
}

tableBody.innerHTML = "";

var products = [];

btnClear.onclick = ()=>{
    tableBody.innerHTML = "";
    products = [];
};

function getProductFromForm() {
    const modelInput = document.getElementById('modelInput');
    const descrInput = document.getElementById('desInput');
    const priceInput = document.getElementById('priceInput');

    return {
        id : products.length + 1,
        model: modelInput.value,
        description: descrInput.value,
        price: +priceInput.value,
    }
}


btnCreate.onclick = () => {
    console.log("button clicked from JS");

    const newProduct = getProductFromForm();
    products.push(newProduct);
    //AddNewProduct(newProduct);

    tableBody.innerHTML += `
                    <tr class="table-danger">
                    <th scope="row">${newProduct.id}</th>
                    <td>${newProduct.model}</td>
                    <td>${newProduct.description}</td>
                    <td>${newProduct.price}</td>
                </tr>`

}
// void AddNewProduct(product)
// {
//  tableBody.innerHTML += `
//                     <tr class="table-danger">
//                     <th scope="row">${product.id}</th>
//                     <td>${product.model}</td>
//                     <td>${product.description}</td>
//                     <td>${product.price}</td>
//                 </tr>`
// }
