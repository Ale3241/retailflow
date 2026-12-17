import { renderSidebar } from "./components/sidebar.js";


/* Sidebar */
function initializeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menu_toggle");

    if (!sidebar || !menuToggle) return;

    menuToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.toggle("is-open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

renderSidebar();

lucide.createIcons();

initializeSidebar();