import type { Product } from "../types/Product";

import product1 from "../assets/product1.png";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";
import product5 from "../assets/product5.jpg";
import product6 from "../assets/product6.jpg";
import product7 from "../assets/product7.jpg";
import product8 from "../assets/product8.jpg";
import product9 from "../assets/product9.jpg";

export const products: Product[] = [
  {
    id: 1,
    name: "Silk on Silk Kishuthara with rich motifs",
    price: 2780,
    image: product1,
    tag: "NEW",
    category: "Kira",
  },
  {
    id: 2,
    name: "Silk on Cotton with Butterfly Motifs",
    price: 390,
    image: product2,
    tag: "HOT",
    category: "Kira",
  },
  {
    id: 3,
    name: "Kishuthara Silk on Silk Sling Bag",
    price: 200,
    image: product3,
    tag: "HOT",
    category: "Accessories",
  },
  {
    id: 4,
    name: "Purple Silk Kira Set",
    price: 380,
    image: product4,
    category: "Kira",
  },
  {
    id: 5,
    name: "Intricate pattern on Silk on Cotton kira",
    price: 920,
    image: product5,
    category: "Kira",
  },
  {
    id: 6,
    name: "Traditional Green Kira Set",
    price: 260,
    image: product6,
    category: "Kira",
  },
  {
    id: 7,
    name: "Pink Traditional Kira",
    price: 230,
    image: product7,
    category: "Kira",
  },
  {
    id: 8,
    name: "B11 Silk on Silk Hor Gho",
    price: 1050,
    image: product8,
    category: "Gho",
  },
  {
    id: 9,
    name: "Kishuthara inspired silk traditional belt",
    price: 280,
    image: product9,
    category: "Accessories",
  },
];