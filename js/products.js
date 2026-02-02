// Products Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    const productCards = document.querySelectorAll('.product-card');
    const categoryFilters = document.querySelectorAll('input[name="category"]');
    const brandFilters = document.querySelectorAll('input[name="brand"]');
    const minPriceInput = document.getElementById('min-price');
    const maxPriceInput = document.getElementById('max-price');
    const applyPriceBtn = document.querySelector('.apply-price-btn');
    const resetFiltersBtn = document.querySelector('.reset-filters-btn');
    const sortSelect = document.getElementById('sort-select');
    const resultsCount = document.getElementById('results-count');
    
    // Filter products
    function filterProducts() {
        const selectedCategories = Array.from(categoryFilters)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        const selectedBrands = Array.from(brandFilters)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        
        const minPrice = parseInt(minPriceInput.value) || 0;
        const maxPrice = parseInt(maxPriceInput.value) || Infinity;
        
        let visibleCount = 0;
        
        productCards.forEach(card => {
            const category = card.dataset.category;
            const brand = card.dataset.brand;
            const price = parseInt(card.dataset.price);
            
            const categoryMatch = selectedCategories.length === 0 || 
                                selectedCategories.includes('all') ||
                                selectedCategories.includes(category);
            
            const brandMatch = selectedBrands.length === 0 || 
                             selectedBrands.includes(brand);
            
            const priceMatch = price >= minPrice && price <= maxPrice;
            
            if (categoryMatch && brandMatch && priceMatch) {
                card.style.display = 'block';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });
        
        resultsCount.textContent = visibleCount;
    }
    
    // Sort products
    function sortProducts() {
        const sortValue = sortSelect.value;
        const productsGrid = document.querySelector('.products-grid');
        const cardsArray = Array.from(productCards);
        
        cardsArray.sort((a, b) => {
            switch(sortValue) {
                case 'price-asc':
                    return parseInt(a.dataset.price) - parseInt(b.dataset.price);
                case 'price-desc':
                    return parseInt(b.dataset.price) - parseInt(a.dataset.price);
                case 'name-asc':
                    return a.querySelector('h3').textContent.localeCompare(
                        b.querySelector('h3').textContent
                    );
                case 'name-desc':
                    return b.querySelector('h3').textContent.localeCompare(
                        a.querySelector('h3').textContent
                    );
                default:
                    return 0;
            }
        });
        
        cardsArray.forEach(card => productsGrid.appendChild(card));
    }
    
    // Reset all filters
    function resetFilters() {
        categoryFilters.forEach(cb => {
            cb.checked = cb.value === 'all';
        });
        brandFilters.forEach(cb => cb.checked = false);
        minPriceInput.value = 0;
        maxPriceInput.value = 10000000;
        sortSelect.value = 'default';
        
        filterProducts();
    }
    
    // Event listeners
    categoryFilters.forEach(filter => {
        filter.addEventListener('change', filterProducts);
    });
    
    brandFilters.forEach(filter => {
        filter.addEventListener('change', filterProducts);
    });
    
    applyPriceBtn.addEventListener('click', filterProducts);
    resetFiltersBtn.addEventListener('click', resetFilters);
    sortSelect.addEventListener('change', sortProducts);
    
    // Initial count
    resultsCount.textContent = productCards.length;
    
    // Handle search from URL
    const urlParams = new URLSearchParams(window.location.search);
    const searchTerm = urlParams.get('search');
    
    if (searchTerm) {
        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            if (!productName.includes(searchTerm.toLowerCase())) {
                card.style.display = 'none';
            }
        });
        
        const visibleCards = Array.from(productCards).filter(
            card => card.style.display !== 'none'
        );
        resultsCount.textContent = visibleCards.length;
    }
});
