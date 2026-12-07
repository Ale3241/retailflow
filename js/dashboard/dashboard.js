import {getProducts, getCategories, initializeStorage} from '../storage.js';
import { formatCurrency } from '../utils/formatters.js';
import { LOW_STOCK_THRESHOLD, getProductStatus } from '../products/product-utils.js';

initializeStorage();

function renderDashboardStats(){
    const products =  getProducts();
    const categories = getCategories();
    const lowStock = products.filter(product => product.quantity < LOW_STOCK_THRESHOLD);

    const totalProducts = products.length;
    const totalCategories = categories.length;
    const lowStockProducts = lowStock.length;
    const inventoryValue = products.reduce((total, product) => {
        return total + (product.price * product.quantity);
    }, 0);

    document.getElementById("total_products_card").textContent = totalProducts;
    document.getElementById("total_categories_card").textContent = totalCategories;
    document.getElementById("low_stock_card").textContent = lowStockProducts;
    document.getElementById("inventory_value_card").textContent = formatCurrency(inventoryValue);

}

function createCell(text, className = ""){
    const cell = document.createElement("td");
    cell.textContent = text;
    
    if(className){
        cell.classList.add(className);
    }

    return cell;
}

function renderRecentProducts(){
    /* Status Classes Mapping */
    const STATUS_CLASSES = {
        "In stock": "in_stock",
        "Low stock": "low_stock",
        "Out of stock": "out_of_stock"
    }

    /* Recent Products Limit */
    const RECENT_PRODUCTS_LIMIT = 5;

    const products = getProducts();
    const categories = getCategories();
    const recentProducts = [...products].sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
    }).slice(0, RECENT_PRODUCTS_LIMIT);
    

    const tableBody = document.getElementById("recent_products_body");

    tableBody.innerHTML = "";
    
    recentProducts.forEach(product => {
        const category = categories.find(category => category.id === product.categoryId);
        const categoryName = category?.name ?? "Unknown";
        const productStatus = getProductStatus(product.quantity);
        const priceFormatted = formatCurrency(product.price);
        
        const row = document.createElement("tr");

        row.append(
            createCell(product.name),
            createCell(categoryName),
            createCell(priceFormatted),
            createCell(product.quantity),
            createCell(productStatus, STATUS_CLASSES[productStatus])
        );



        tableBody.appendChild(row);
    });
}


renderDashboardStats();
renderRecentProducts();
