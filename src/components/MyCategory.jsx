import { useState } from "react";
import { products as initialValue } from "../data/products";
import CategoryCard from "./CategoryCard";

export default function MyCategory(){
    const[category, setCategory] = useState(initialValue)
    return(
        <div className="category_container">
         {category.map((item) => {
            return <CategoryCard keys={item.id} category={item}/>
         })}
        </div>
    )
}