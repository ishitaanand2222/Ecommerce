import { useState } from "react";
import { catgs } from "../data/products";
export default function Categories(){
    const[cats, setCats] = useState(catgs);

    return(
        <section className="category-feature" id="new-in">
          <div className="section-heading"><div><p className="eyebrow">Shop by mood</p><h2>Find your everyday</h2></div></div>
          <div className="category-grid">{cats.map((category) => <a className="category-tile" href="#shop" key={category.name}><img src={category.image} alt="" loading="lazy" /><span>{category.name} <b>↗</b></span></a>)}</div>
        </section>
    )
}