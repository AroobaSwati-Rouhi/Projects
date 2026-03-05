const API_URL = "https://fakestoreapi.com/products";

const productContainer = document.getElementById("productContainer");
const productModal = document.getElementById("productModal");
const addProductBtn = document.getElementById("addProductBtn");
const cancelBtn = document.getElementById("cancelBtn");
const productForm = document.getElementById("productForm");
const modalTitle = document.getElementById("modalTitle");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");

let products = [];

// Form Inputs
const productId = document.getElementById("productId");
const title = document.getElementById("title");
const price = document.getElementById("price");
const description = document.getElementById("description");
const image = document.getElementById("image");
const category = document.getElementById("category");

/* ---------------------------
   Toast Notification
----------------------------*/
function showToast(message, type="success"){
    toast.textContent = message;
    toast.className = `fixed top-5 right-5 px-4 py-2 rounded shadow-lg text-white transition-opacity duration-300 ${
        type === "success" ? "bg-green-500" : "bg-red-500"
    }`;
    toast.style.opacity = "1";
    setTimeout(()=> { toast.style.opacity = "0"; }, 3000);
}

/* ---------------------------
   Fetch Products
----------------------------*/
async function fetchProducts() {
    try {
        productContainer.innerHTML = `<p class="col-span-full text-center p-4">Loading products...</p>`;
        const res = await fetch(API_URL);
        if(!res.ok) throw new Error("Failed to fetch products");
        const data = await res.json();
        products = data;
        displayProducts();
    } catch(error) {
       productContainer.innerHTML = "";

for(let i=0;i<8;i++){
    productContainer.innerHTML += `
    <div class="bg-white p-4 rounded-lg shadow animate-pulse">
        <div class="w-full h-40 bg-gray-300 mb-3"></div>
        <div class="h-4 bg-gray-300 mb-2"></div>
        <div class="h-4 bg-gray-300 mb-2 w-3/4"></div>
        <div class="h-4 bg-gray-300 w-1/2"></div>
    </div>
    `;
} }
}

/* ---------------------------
   Display Products
----------------------------*/
function displayProducts(list = products){
    productContainer.innerHTML = "";

    if(list.length === 0){
        emptyState.classList.remove("hidden");
        return;
    } else {
        emptyState.classList.add("hidden");
    }

    list.forEach(product => {
        const card = document.createElement("div");
card.className = "bg-white p-4 rounded-xl shadow hover:shadow-xl transition hover:-translate-y-1 duration-300 flex flex-col h-[420px] relative group";        // Highlight cheap products < $20
        const priceColor = product.price < 20 ? "text-red-600 font-bold" : "text-gray-800 font-semibold";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="w-full h-44 object-contain mb-3"/>
            <h3 class="text-lg font-bold mb-1 line-clamp-2">${product.title}</h3>            
            <p class="${priceColor} mb-1">$${product.price}</p>
            <p class="text-sm text-gray-500 mb-1">${product.category}</p>
            <p class="text-sm text-gray-600 mb-3 line-clamp-3">${product.description}</p>            
          <div class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition flex gap-2">

<button onclick="editProduct(${product.id})"
class="bg-yellow-500 text-white px-2 py-1 rounded text-sm">
Edit
</button>

<button onclick="deleteProduct(${product.id})"
class="bg-red-600 text-white px-2 py-1 rounded text-sm">
Delete
</button>

</div>
        `;
        productContainer.appendChild(card);
    });
}

/* ---------------------------
   Search Products
----------------------------*/

searchInput.addEventListener("input", () => {

const keyword = searchInput.value.toLowerCase();

const filtered = products.filter(product =>
product.title.toLowerCase().includes(keyword)
);

displayProducts(filtered);

});
/* ---------------------------
   Open Modal
----------------------------*/
addProductBtn.addEventListener("click", () => {
    productForm.reset();
    productId.value = "";
    modalTitle.textContent = "Add Product";
    productModal.classList.remove("hidden");
});

cancelBtn.addEventListener("click", () => {
    productModal.classList.add("hidden");
});

/* ---------------------------
   Add / Update Product
----------------------------*/
productForm.addEventListener("submit", async (e)=>{
    e.preventDefault();
    const productData = {
        title: title.value,
        price: parseFloat(price.value),
        description: description.value,
        image: image.value,
        category: category.value
    };
    try {
        if(productId.value){
            // UPDATE
            const res = await fetch(`${API_URL}/${productId.value}`, {
                method: "PUT",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify(productData)
            });
            if(!res.ok) throw new Error("Update failed");
            const updatedProduct = await res.json();
            const index = products.findIndex(p=>p.id==productId.value);
            products[index] = updatedProduct;
            showToast("Product updated successfully!");
        } else {
            // CREATE
            const res = await fetch(`${API_URL}`, {
                method: "POST",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify(productData)
            });
            if(!res.ok) throw new Error("Add failed");
            const newProduct = await res.json();
            products.push(newProduct);
            showToast("Product added successfully!");
        }
        displayProducts();
        productModal.classList.add("hidden");
        productForm.reset();
    } catch(error) {
        console.error(error);
        showToast(error.message,"error");
    }
});

/* ---------------------------
   Edit Product
----------------------------*/
function editProduct(id){
    const product = products.find(p=>p.id===id);
    productId.value = product.id;
    title.value = product.title;
    price.value = product.price;
    description.value = product.description;
    image.value = product.image;
    category.value = product.category;
    modalTitle.textContent = "Edit Product";
    productModal.classList.remove("hidden");
}

/* ---------------------------
   Delete Product
----------------------------*/
async function deleteProduct(id){
    if(!confirm("Delete this product?")) return;
    try{
        const res = await fetch(`${API_URL}/${id}`, {method:"DELETE"});
        if(!res.ok) throw new Error("Delete failed");
        products = products.filter(p=>p.id!==id);
        displayProducts();
        showToast("Product deleted successfully!");
    } catch(error){
        console.error(error);
        showToast(error.message,"error");
    }
}

/* ---------------------------
   Filter by Category
----------------------------*/
categoryFilter.addEventListener("change", async ()=>{
    const selected = categoryFilter.value;
    if(selected===""){
        displayProducts();
        return;
    }
    try{
        const res = await fetch(`${API_URL}/category/${encodeURIComponent(selected)}`);
        if(!res.ok) throw new Error("Filter failed");
        const data = await res.json();
        displayProducts(data);
    } catch(error){
        console.error(error);
        showToast(error.message,"error");
    }
});

/* ---------------------------
   Initial Load
----------------------------*/
fetchProducts();