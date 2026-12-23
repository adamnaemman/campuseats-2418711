// Lab 10 B5 (digit 1, filter by category): one small SVG icon per category.
// The files live in public/category-icons/, so Vite copies them into dist/ and
// Workbox precaches them with the rest of the app shell.
const CATEGORY_ICONS = {
    All: '/category-icons/all.svg',
    'Kek Tapak Kuda': '/category-icons/kek-tapak-kuda.svg',
    'Cheese Cake': '/category-icons/cheese-cake.svg',
    Mochi: '/category-icons/mochi.svg',
}

function CategoryFilter({ categories, selectedCategory, onSelectCategory }) {
    return (
        <div className="category-filter">
            {categories.map((category) => (
                <button
                    key={category}
                    type="button"
                    className={selectedCategory === category ? 'category-btn active' : 'category-btn'}
                    onClick={() => {
                        console.log('Selected category:', category)
                        if (onSelectCategory) {
                            onSelectCategory(category)
                        }
                    }}
                >
                    {CATEGORY_ICONS[category] && (
                        <img
                            className="category-icon"
                            src={CATEGORY_ICONS[category]}
                            alt=""
                            width="18"
                            height="18"
                        />
                    )}
                    {category}
                </button>
            ))}
        </div>
    )
}

export default CategoryFilter