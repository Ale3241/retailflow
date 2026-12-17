const BASE_URL = new URL("../../", import.meta.url);

const navigationItems = [
    {
        name: "Dashboard",
        icon: "house",
        href: "index.html",
        page: "dashboard"
    },
    {
        name: "Products",
        icon: "package",
        href: "pages/products.html",
        page: "products"
    },
    {
        name: "Inventory",
        icon: "boxes",
        href: "pages/inventory.html",
        page: "inventory"
    },
    {
        name: "Categories",
        icon: "tags",
        href: "pages/categories.html",
        page: "categories"
    },
    {
        name: "Profile",
        icon: "user",
        href: "pages/profile.html",
        page: "profile"
    },
    {
        name: "Reports",
        icon: "bar-chart-3",
        href: "pages/reports.html",
        page: "reports"
    },
    {
        name: "Settings",
        icon: "settings",
        href: "pages/settings.html",
        page: "settings"
    }
];


function resolvePath(path) {
    return new URL(path, BASE_URL).href;
}


function getActivePage(){
    const currentPath = window.location.pathname;

    const activeItem = navigationItems.find(item => {
        const itemPath = new URL(resolvePath(item.href)).pathname;

        return itemPath === currentPath;
    });

    return activeItem?.page ?? "dashboard";
}



function generateNavigationItems(activePage){
    return navigationItems.map( item => {
        const isActive = item.page === activePage;

        const navOption = document.createElement('li');
        navOption.classList.add("side_options");
        if(isActive){
            navOption.classList.add("selected_page");
        }
        
        const linkPage = document.createElement('a');
        linkPage.setAttribute('href', resolvePath(item.href));
        linkPage.setAttribute("aria-label", item.name);
        if (isActive) {
            linkPage.setAttribute("aria-current", "page");
        }

        const icon = document.createElement('i');
        icon.setAttribute('data-lucide', item.icon);

        const optionLabel = document.createElement('span');
        optionLabel.classList.add("nav_label");
        optionLabel.textContent = item.name;

        linkPage.append(icon, optionLabel);
        navOption.append(linkPage);

        return navOption;

    });
}


function createLogo(path, className) {
    const logo = document.createElement("img");

    logo.src = resolvePath(path);
    logo.classList.add(className);
    logo.alt = "RetailFlow";

    return logo;
}


export function renderSidebar(){

    const container = document.getElementById("sidebar_container");

    if (!container) return;

    const activePage = getActivePage();

    const sidebar = document.createElement("aside");
    sidebar.id = "sidebar";
    sidebar.classList.add("sidebar");

    // Continue here

    // Logo
    const logo = document.createElement("span");
    logo.classList.add("app_logo");
    logo.append(
        createLogo("assets/logos/logo-retail-flow.png", "logo_retailflow")
    );

    //Nav

    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", "Main navigation");

    const ul = document.createElement("ul");

    //Tablet logo

    const tabletLogo = document.createElement("li");
    tabletLogo.append(
        createLogo("assets/logos/icon-retail-flow.png", "tablet_logo")
    );

    // Others sidebar elements

    const elements = generateNavigationItems(activePage);

    ul.append(tabletLogo, ...elements);
    nav.append(ul);
    sidebar.append(logo, nav);

    container.replaceChildren(sidebar);

}