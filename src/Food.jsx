function Food() {

    const foods = [
        {
            id: 1,
            name: "Pizza Margherita",
            description: "Tomato sauce, mozzarella and fresh basil.",
            price: 9.90,
            image: "/images/pizza.jpg"
        },
        {
            id: 2,
            name: "Classic Burger",
            description: "Beef, cheddar, lettuce and tomatoes.",
            price: 11.90,
            image: "/images/burger.jpg"
        },
        {
            id: 3,
            name: "Pasta Bolognese",
            description: "Italian pasta with beef and tomato sauce.",
            price: 12.50,
            image: "/images/pasta.jpg"
        },
        {
            id: 4,
            name: "Grilled Chicken",
            description: "Grilled chicken with roasted vegetables.",
            price: 13.90,
            image: "/images/chicken.jpg"
        },
        {
            id: 5,
            name: "Caesar Salad",
            description: "Fresh lettuce, parmesan and croutons.",
            price: 8.90,
            image: "/images/salad.jpg"
        },
        {
            id: 6,
            name: "Grilled Salmon",
            description: "Fresh salmon with lemon and vegetables.",
            price: 17.90,
            image: "/images/salmon.jpg"
        },
        {
            id: 7,
            name: "Mexican Tacos",
            description: "Tortillas with beef, avocado and salsa.",
            price: 10.90,
            image: "/images/tacos.jpg"
        },
        {
            id: 8,
            name: "Beef Steak",
            description: "Grilled steak with potatoes and herbs.",
            price: 19.90,
            image: "/images/steak.jpg"
        },
        {
            id: 9,
            name: "Sushi Mix",
            description: "Japanese sushi with salmon and avocado.",
            price: 16.90,
            image: "/images/sushi.jpg"
        },
        {
            id: 10,
            name: "Chocolate Cake",
            description: "Homemade chocolate cake with cream.",
            price: 6.50,
            image: "/images/cake.jpg"
        }
    ];

    return (
        <main className="food-container">

            <p className="subtitle">Fresh & Delicious</p>

            <h1>Our Food Menu</h1>

            <p className="description">
                Discover our delicious specialties
            </p>

            <div className="food-grid">

                {foods.map((food) => (

                    <div className="food-card" key={food.id}>

                        <img
                            src={food.image}
                            alt={food.name}
                        />

                        <div className="food-info">

                            <h2>{food.name}</h2>

                            <p>{food.description}</p>

                            <span className="food-price">
                                {food.price.toFixed(2)} €
                            </span>

                            <button className="order-btn">
                                Order now
                            </button>

                        </div>

                    </div>

                ))}

            </div>

        </main>
    );
}

export default Food;