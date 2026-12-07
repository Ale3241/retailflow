import {getProducts, getCategories, initializeStorage} from '../storage.js';
import { formatCurrency } from '../utils/formatters.js';
import { renderProductTable } from "../products/product-table.js";
import { LOW_STOCK_THRESHOLD } from '../products/product-utils.js';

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

function renderRecentProducts(){

    /* Recent Products Limit */
    const RECENT_PRODUCTS_LIMIT = 5;
    const products = getProducts();
    const recentProducts = [...products].sort((a, b) => {
        return new Date(b.createdAt) - new Date(a.createdAt);
    }).slice(0, RECENT_PRODUCTS_LIMIT);
    
    renderProductTable(recentProducts, "recent_products_body");

}


renderDashboardStats();
renderRecentProducts();
