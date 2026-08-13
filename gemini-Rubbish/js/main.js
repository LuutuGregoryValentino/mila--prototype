document.addEventListener("DOMContentLoaded", () => {
    // Expandable Search Bar Logic (Desktop)
    const searchTrigger = document.getElementById("search-trigger");
    const searchInput = document.getElementById("search-input");

    if (searchTrigger && searchInput) {
        searchTrigger.addEventListener("click", () => {
            searchInput.classList.toggle("active");
            if (searchInput.classList.contains("active")) {
                searchInput.focus();
            }
        });
    }

    // Optional: Visual toggle for wishlist icons
    const heartIcons = document.querySelectorAll('.wishlist-icon');
    heartIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            icon.classList.toggle('fa-regular');
            icon.classList.toggle('fa-solid');
            icon.style.color = icon.classList.contains('fa-solid') ? 'var(--brand-pink)' : 'var(--brand-black)';
        });
    });
});