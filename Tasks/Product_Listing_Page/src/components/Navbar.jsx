import React from 'react'

function Navbar({ setSelectedCategory, categories, cart}) {



    return (
        <nav>
            <button onClick={() => setSelectedCategory("all")}>All</button>
            {categories.map((cat) => (
                <button key={cat} onClick={() => setSelectedCategory(cat)}>
                    {cat}
                </button>
            ))}

            <div>
                🛒 Cart: {cart.length} items
            </div>

        </nav>
    )
}

export default Navbar