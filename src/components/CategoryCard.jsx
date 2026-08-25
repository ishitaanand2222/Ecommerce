import { useState } from "react";
export default function CategoryCard({category}){
    return(
        <div className="category_container__card">
            <img src={category.imageUrl}/>
        {/* <h2>Category name: {category.category_name}</h2> */}
        {/* <p>Discount: {category.discount}</p> */}
        <p className="product-category">{category.category_name}</p>
          <h3>discount: {category.discount}</h3>
        </div>
    )
}