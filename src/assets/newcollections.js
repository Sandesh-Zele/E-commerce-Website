import p1_img from '../assets/women1.jfif'
import p2_img from '../assets/men1.webp'
import p7_img from '../assets/men4.jfif'
import p8_img from '../assets/women4.webp'
import p9_img from '../assets/men5.webp'
import p10_img from '../assets/women5.webp'
import p11_img from '../assets/men6.webp'
import p12_img from '../assets/women6.webp'
let new_collections = [
        {
                id: 1,
                name: "Kurti",
                category: "women",
                image: p1_img,
                new_price: 500,
                old_price: 800
        },
        { id: 2, name: "Shirt", category: "men", image: p2_img, new_price: 600, old_price: 905 },
        { id: 7, name: "cargo-Pants", category: "men", image: p7_img, new_price: 950, old_price: 1500 },
        { id: 8, name: "Leggings", category: "women", image: p8_img, new_price: 550, old_price: 1000 },
        { id: 9, name: "Vest", category: "men", image: p9_img, new_price: 700, old_price: 1100 },
        { id: 10, name: "Jumpsuit", category: "women", image: p10_img, new_price: 880, old_price: 1350 },
        { id: 11, name: "Coat", category: "men", image: p11_img, new_price: 920, old_price: 1450 },
        { id: 12, name: "Gown", category: "women", image: p12_img, new_price: 990, old_price: 1600 },
]

export default new_collections;