import { getProductStatus } from "./product-utils.js";
import { getCategories } from "../storage.js";
import { formatCurrency } from "../utils/formatters.js";
import { createCell, createEmptyState } from "../utils/create-table.js";

const STATUS_CLASSES = {
    "In stock": "in_stock",
    "Low stock": "low_stock",
    "Out of stock": "out_of_stock"
};

export function renderProductTable(products, tableId) {
    const tableBody = document.getElementById(tableId);

    if (!tableBody) {
        throw new Error(`Table body "${tableId}" not found`);
    }

    tableBody.innerHTML = "";

    if (!products || products.length === 0) {
        const emptyRow = createEmptyState(
            5,
            "package-open",
            "No products found",
            "Add your first product to get started"
        );

        tableBody.appendChild(emptyRow);
        lucide.createIcons();
        return;
    }

    const categories = getCategories();

    products.forEach(product => {
        const category = categories.find(
            category => category.id === product.categoryId
        );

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