import { createIcon } from "./icons.js";

export function createCell(text, className = "") {
    const cell = document.createElement("td");
    cell.textContent = text;

    if (className) {
        cell.classList.add(className);
    }

    return cell;
}

export function createEmptyState(colSpan, iconName, title, description) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = colSpan;

    const emptyState = document.createElement("div");
    emptyState.classList.add("empty_state");

    const icon = createIcon(iconName);

    const h3 = document.createElement("h3");
    h3.textContent = title;

    const p = document.createElement("p");
    p.textContent = description;

    emptyState.append(icon, h3, p);
    cell.appendChild(emptyState);
    row.appendChild(cell);

    return row;
}