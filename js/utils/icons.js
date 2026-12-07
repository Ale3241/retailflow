export function createIcon(iconName) {
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", iconName);

    return icon;
}