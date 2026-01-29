let foods = [
    {
    name: 'Rolex Deluxe',
    image: '/images/rolex.jpg',
    description: '(Eggs, Vegetables, Chapati roll)',
    price:   8000
}, {
    name: 'Crispy Goat Samosa',
    image: '/images/Crispy goat samosa.jpg',
    description: '(Spiced minced goat meat)',
    price: 7500
}, {
    name: 'Avocado Kachumbari',
    image: '/images/avocado-kachumbari.jpg',
    description: '(Fresh avocado, tomato, onion lime)',
    price: 7000
}, {
    name: 'Luwombo Chicken',
    image: '/images/luwombo chicken.jpg',
    description: '(Steamed Chicken in banana leaves)',
    price: 25000

}, {
    name: 'Beef Matooke Stew',
    image: '/images/beef matooke stew.jpg',
    description: '(Slow cooked beef with matooke)',
    price:22000

}, {
    name: 'Gilled Tilapia',
    image: '/images/gilled tilpia.jpg',
    description: '(Whole tilapia with lemon buffer)',
    price: 28000

}, {
    name: 'Vegetation Groundnut stew',
    image: '/images/vegetation groundnut stew.jpg',
    description: '(Beans, vegetables, peanut sauce)',
    price: 20000

}, {
    name: 'Golden Cassava Fries',
    image: '/images/Golden cassava.jpg',
    description: '(Crispy cassava sticks)',
    price: 6000

}, {
    name: 'Steamed Matooke',
    image: '/images/steamed matooke.jpg',
    description: 'Traditional green bananas',
    price: 5000

}, {
    name: 'Spiced Rice',
    image: '/images/spiced rice.jpg',
    description: '(Aromatic Africn Rice)',
    price: 4000

}, {
    name: 'Passion Fruit Juice',
    image: '/images/passion fruit juice.jpg',
    description: '(Chilled and refreshing)',
    price: 5000

}, {
    name: 'African Tea',
    image: '/images/african tea.jpg',
    description: '(Milk, Tea leaves, spices)',
    price: 3000
}, {
    name: 'Mango Smoothie',
    image: '/images/mango smoothie.jpg',
    description: '(Fresh mango and yogurt)',
    price: 7000

}, {
     name: 'Pineaple ginger cake',
    image: '/images/pineaple ginger cake.jpg',
    description: '(warm with ginger glaze)',
    price: 9000

}, {
     name: 'Banana Fritters',
    image: '/images/banana fritters.jpg',
    description: '(Deep fried banana bites)',
    price: 6000
}]

let foodsHTML = '';
foods.forEach((food)=>{
    foodsHTML += `
        <div class="food-grid">
            <div class="food-image-container">
                <img src="${food.image}" alt="" width="350px">
            </div>

            <div class="food-name">
                ${food.name}
            </div>

            <div class="food-description limit-text-to-2-lines">
                ${food.description}
            </div>

            <div class="food-price">
                Ugx: ${food.price}
            </div>

            <div class="food-quantity">
                <select name="" id="Quantity">
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                </select>
            </div>

            <div class="order">
                <button id="placeOrder">Place order</button>
            </div>
        </div>
    `  
})

 document.querySelector('.js-foods-grid').innerHTML = foodsHTML;