import { useState } from "react";

export default function Navbar(){

    return(
        <nav className="category-nav" aria-label="Fashion categories">
        {['Men', 'Women', 'Kids', 'Home & Living', 'Beauty', 'Studio'].map((item) => <a href="#shop" key={item}>{item}</a>)}
      </nav>
    )
}