// Personal feature, digit 1 — filter the menu by category.
// Pure function: no React, no Firebase, so it is easy to test.
export function filterByCategory(items, category) {
    if (!category || category === 'All') return items
    return items.filter((item) => item.category === category)
}
