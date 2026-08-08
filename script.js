 // ১. পরবর্তীতে ফোন নম্বর দিতে চাইলে নিচে "91XXXXXXXXXX" ফরম্যাটে লিখুন
const PHONE_NUMBER = ""; 

// ২. ওনার লগইন করার ডিফল্ট পাসওয়ার্ড
const ADMIN_PASSWORD = "1234"; 

// প্রাথমিক ডেমো প্রোডাক্ট লিস্ট (যা আপনার চাহিদামতো সেট করা)
const defaultProducts = [
    { name: "Heavy Steel Almirah (আলমারি)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=500", enhanced: true },
    { name: "Glass Showcase (শোকেস)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=500", enhanced: true },
    { name: "Comfortable Sofa Set (সোফা)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=500", enhanced: true },
    { name: "Metal & Wooden Khat (খাট)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=500", enhanced: true },
    { name: "Comfort Godi / Mattress (গদি)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=500", enhanced: true },
    { name: "Various Types Chair (বিভিন্ন ধরণের চেয়ার)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?q=80&w=500", enhanced: true },
    { name: "Dining & Office Table (টেবিল)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?q=80&w=500", enhanced: true },
    { name: "Baby Chair (বাচ্চাদের চেয়ার)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=500", enhanced: true },
    { name: "Water Filter (ওয়াটার ফিল্টার)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4e?q=80&w=500", enhanced: true },
    { name: "Steel Alna (আলনা)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?q=80&w=500", enhanced: true },
    { name: "Tea Table (টি টেবিল)", price: "দাম জানতে কথা বলুন", image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?q=80&w=500", enhanced: true }
];

let products = JSON.parse(localStorage.getItem('jamjam_products')) || defaultProducts;
let isAdmin = false;

// প্রোডাক্ট ডিসপ্লে
function renderProducts() {
    const grid = document.getElementById("product-list");
    grid.innerHTML = products.map((item, index) => `
        <div class="product-card">
            <div class="img-container">
                <span class="badge">JAM JAM CHOICE</span>
                <img src="${item.image}" alt="${item.name}" class="${item.enhanced ? 'enhanced-img' : ''}">
            </div>
            <h3>${item.name}</h3>
            <p class="price">${item.price}</p>
            <button class="btn whatsapp-btn" onclick="inquireProduct('${item.name}')">
                <i class="fa-brands fa-whatsapp"></i> জানুন / অর্ডার করুন
            </button>
            ${isAdmin ? `
                <div class="admin-actions">
                    <button class="edit-btn" onclick="openEditModal(${index})"><i class="fa-solid fa-pen"></i> Edit</button>
                    <button class="delete-btn" onclick="deleteProduct(${index})"><i class="fa-solid fa-trash"></i> Delete</button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// ওনার লগইন
function openAdminModal() {
    if (!isAdmin) {
        const pass = prompt("Owner Password দিন:");
        if (pass === ADMIN_PASSWORD) {
            isAdmin = true;
            document.getElementById("add-new-btn").style.display = "inline-block";
            renderProducts();
            alert("Owner Login সফল হয়েছে! এখন আপনি ফার্নিচার যোগ, পরিবর্তন বা ডিলিট করতে পারবেন।");
        } else if(pass !== null) {
            alert("ভুল পাসওয়ার্ড!");
        }
    } else {
        alert("আপনি ইতিমধ্যে ওনার মোডে লগইন আছেন।");
    }
}

// মডাল কন্ট্রোল
function openAddModal() {
    document.getElementById("modal-title").innerText = "নতুন ফার্নিচার যোগ করুন";
    document.getElementById("editIndex").value = "";
    document.getElementById("productForm").reset();
    document.getElementById("autoEnhance").checked = true;
    document.getElementById("productModal").style.display = "flex";
}

function openEditModal(index) {
    const item = products[index];
    document.getElementById("modal-title").innerText = "ফার্নিচারের তথ্য পরিবর্তন করুন";
    document.getElementById("editIndex").value = index;
    document.getElementById("pName").value = item.name;
    document.getElementById("pPrice").value = item.price;
    document.getElementById("pImg").value = item.image;
    document.getElementById("autoEnhance").checked = item.enhanced !== false;
    document.getElementById("productModal").style.display = "flex";
}

function closeModal() {
    document.getElementById("productModal").style.display = "none";
}

// সেভ প্রোডাক্ট
function saveProduct(event) {
    event.preventDefault();
    const index = document.getElementById("editIndex").value;
    const name = document.getElementById("pName").value;
    const price = document.getElementById("pPrice").value;
    const img = document.getElementById("pImg").value;
    const enhance = document.getElementById("autoEnhance").checked;

    const obj = { name: name, price: price, image: img, enhanced: enhance };

    if (index === "") {
        products.push(obj);
    } else {
        products[index] = obj;
    }

    localStorage.setItem('jamjam_products', JSON.stringify(products));
    renderProducts();
    closeModal();
    alert("সফলভাবে সেভ করা হয়েছে!");
}

// ডিলিট প্রোডাক্ট
function deleteProduct(index) {
    if (confirm(`আপনি কি "${products[index].name}" প্রোডাক্টটি মুছে ফেলতে চান?`)) {
        products.splice(index, 1);
        localStorage.setItem('jamjam_products', JSON.stringify(products));
        renderProducts();
    }
}

// যোগাযোগ ও ফোন নম্বর চেক
function setupPhoneNumber() {
    const phoneDisplay = document.getElementById("phone-display");
    const waLink = document.getElementById("whatsapp-link");

    if (PHONE_NUMBER && PHONE_NUMBER.trim() !== "") {
        const cleanNumber = PHONE_NUMBER.replace(/\D/g, '');
        phoneDisplay.innerHTML = `<i class="fa-solid fa-phone"></i> <strong>ফোন / হোয়াটসঅ্যাপ:</strong> +${cleanNumber}`;
        waLink.href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent("হ্যালো JAM JAM FURNITURE, আমি ফার্নিচার সম্পর্কে জানতে চাই।")}`;
    } else {
        phoneDisplay.innerHTML = `<i class="fa-solid fa-phone"></i> <strong>ফোন / হোয়াটসঅ্যাপ:</strong> <i>ফোন নম্বর শীঘ্রই দেওয়া হবে</i>`;
        waLink.href = "javascript:alert('ফোন নম্বর এখনো যুক্ত করা হয়নি!');";
    }
}

function inquireProduct(name) {
    if (PHONE_NUMBER && PHONE_NUMBER.trim() !== "") {
        const cleanNumber = PHONE_NUMBER.replace(/\D/g, '');
        const msg = `হ্যালো JAM JAM FURNITURE! আমি আপনার দোকানের "${name}" ফার্নিচারটি সম্পর্কে জানতে চাই।`;
        window.open(`https://wa.me/${cleanNumber}?text=${encodeURIComponent(msg)}`, '_blank');
    } else {
        alert("ধন্যবাদ! JAM JAM FURNITURE-এর যোগাযোগ নম্বর শীঘ্রই যুক্ত করা হবে। শোরুমের ঠিকানা: ভাতাড় বাজার (Bank of India-এর বিপরীতে)।");
    }
}

setupPhoneNumber();
renderProducts();
  
