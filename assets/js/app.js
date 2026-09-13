import { createProductCard } from "./module/product.js";
import { products, images1, images2 } from "./module/data.js";
import { createAutoSlider } from "./module/slider.js";
import { toggleTheme } from "./module/theme.js";

// ایجاد کارت ها
const productsContainer = document.getElementById('products')
products.forEach(product => {
    const card = createProductCard(product)
    productsContainer.appendChild(card)
})

createAutoSlider('slider1', images1)
createAutoSlider('slider2', images2)

document.getElementById('themeToggle').onclick = toggleTheme