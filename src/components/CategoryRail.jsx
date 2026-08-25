const categories = [
  { label: 'All pieces', value: 'All' },
  { label: 'Furniture', value: 'Furniture' },
  { label: 'Lighting', value: 'Lighting' },
  { label: 'Objects', value: 'Objects' },
  { label: 'Textiles', value: 'Textiles' },
]

function CategoryRail({ activeCategory, onCategoryChange }) {
  return (
    <div className="category-rail" aria-label="Product categories">
      {categories.map((category) => (
        <button
          className={activeCategory === category.value ? 'category-button active' : 'category-button'}
          key={category.value}
          type="button"
          onClick={() => onCategoryChange(category.value)}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}

export default CategoryRail
