const products = 

const homeView = document.getElementById('home-view');
const productsView = document.getElementById('products-view');
const navHome = document.getElementById('nav-home');
const navProducts = document.getElementById('nav-products');

// function createCard(p) {
//     return `
//     `;
// }

navProducts.onclick = () => {
    homeView.classList.add('hidden');
    productsView.classList.remove('hidden');
    navProducts.className = "text-indigo-600 border-b-2 border-indigo-600 pb-1";
    navHome.className = "text-gray-500 hover:text-indigo-600 pb-1";
    document.getElementById('all-products-grid').innerHTML = products.map(createCard).join('');
};

navHome.onclick = () => {
    productsView.classList.add('hidden');
    homeView.classList.remove('hidden');
    navHome.className = "text-indigo-600 border-b-2 border-indigo-600 pb-1";
    navProducts.className = "text-gray-500 hover:text-indigo-600 pb-1";
};

// Initialize Home Trending
document.getElementById('trending-grid').innerHTML = products.slice(0, 3).map(createCard).join('');