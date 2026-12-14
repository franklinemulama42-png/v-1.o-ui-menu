
// ========================================
// NEXORA - PROFESSIONAL 3D GLASS MENU
// ========================================

"use strict";

const menu = document.getElementById("glassMenu");
const toggle = document.getElementById("toggle");
const items = document.querySelectorAll(".menu-item");

// Check that required elements exist
if (!menu || !toggle) {
    throw new Error("Menu elements could not be found.");
}

// ========================================
// 1. EXPAND AND COLLAPSE
// ========================================

toggle.addEventListener("click", () => {
    const isCollapsed = menu.classList.toggle("collapsed");

    toggle.setAttribute(
        "aria-expanded",
        String(!isCollapsed)
    );

    menu.style.transform = "rotateX(0deg) rotateY(0deg)";
});

// ========================================
// 2. ACTIVE MENU SELECTION
// ========================================

items.forEach((item) => {

    item.addEventListener("click", (event) => {

        event.preventDefault();

        items.forEach((link) => {
            link.classList.remove("active");
        });

        item.classList.add("active");

    });

});

// ========================================
// 3. 3D MOUSE TILT EFFECT
// ========================================

menu.addEventListener("mousemove", (event) => {

    if (menu.classList.contains("collapsed")) return;

    const rect = menu.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (centerY - y) / 18;
    const rotateY = (x - centerX) / 18;

    menu.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
    `;

});

// ========================================
// 4. RESET 3D POSITION
// ========================================

menu.addEventListener("mouseleave", () => {

    menu.style.transform = `
        perspective(1000px)
        rotateX(0deg)
        rotateY(0deg)
    `;

});

// ========================================
// 5. DYNAMIC PURPLE GLASS LIGHTING
// ========================================

menu.addEventListener("mousemove", (event) => {

    if (menu.classList.contains("collapsed")) return;

    const rect = menu.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    menu.style.background = `
        radial-gradient(
            circle at ${x}px ${y}px,
            rgba(130, 90, 255, 0.20),
            rgba(255, 255, 255, 0.07) 65%
        )
    `;

});

// ========================================
// 6. RESET GLASS LIGHTING
// ========================================

menu.addEventListener("mouseleave", () => {

    menu.style.background =
        "rgba(255,255,255,0.07)";

});

// ========================================
// 7. PREVENT 3D EFFECT ON TOUCH DEVICES
// ========================================

if (window.matchMedia("(pointer: coarse)").matches) {

    menu.style.transform = "none";

}

// ========================================
// 8. PROJECT INITIALIZATION
// ========================================

console.log("NEXORA 3D GLASS MENU INITIALIZED");
