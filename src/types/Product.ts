export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  tag?: "NEW" | "HOT";
  category: "Accessories" | "Kira" | "Gho";
};