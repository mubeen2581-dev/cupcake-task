export const products = [
  {
    id: "cake-001",
    slug: "classic-vanilla-cake",
    name: "Classic Vanilla Cake",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-002",
    slug: "chocolate-fudge-cake",
    name: "Chocolate Fudge Cake",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-003",
    slug: "red-velvet-cake",
    name: "Red Velvet Cake",
    price: 27.5,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-004",
    slug: "lemon-drizzle-cake",
    name: "Lemon Drizzle Cake",
    price: 23.99,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-005",
    slug: "birthday-sprinkles-cake",
    name: "Birthday Sprinkles Cake",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-006",
    slug: "fresh-strawberry-cake",
    name: "Fresh Strawberry Cake",
    price: 31.0,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-007",
    slug: "carrot-walnut-cake",
    name: "Carrot Walnut Cake",
    price: 25.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cake-008",
    slug: "classic-cheesecake",
    name: "Classic Cheesecake",
    price: 28.75,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cup-006",
    slug: "assorted-cupcake-box-6",
    name: "Assorted Cupcake Box (6)",
    price: 10.0,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "cup-012",
    slug: "assorted-cupcake-box-12",
    name: "Assorted Cupcake Box (12)",
    price: 18.0,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&h=600&fit=crop&crop=center",
    type: "standard",
  },
  {
    id: "mix-001",
    slug: "cupcake-mix-and-match",
    name: "Cupcake Mix & Match (12)",
    price: 12.0,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&h=600&fit=crop&crop=center",
    type: "mixmatch",
    max: 12,
    options: [
      { id: "vanilla", name: "Vanilla" },
      { id: "chocolate", name: "Chocolate" },
      { id: "red-velvet", name: "Red Velvet" },
      { id: "lemon", name: "Lemon" },
      { id: "strawberry", name: "Strawberry" },
      { id: "salted-caramel", name: "Salted Caramel" },
    ],
  },
  {
    id: "mix-002",
    slug: "cupcake-mix-and-match-24",
    name: "Cupcake Mix & Match (24)",
    price: 22.0,
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=800&h=600&fit=crop&crop=center",
    type: "mixmatch",
    max: 24,
    options: [
      { id: "vanilla", name: "Vanilla" },
      { id: "chocolate", name: "Chocolate" },
      { id: "red-velvet", name: "Red Velvet" },
      { id: "lemon", name: "Lemon" },
      { id: "strawberry", name: "Strawberry" },
      { id: "salted-caramel", name: "Salted Caramel" },
      { id: "cookies-cream", name: "Cookies & Cream" },
      { id: "banana", name: "Banana" },
    ],
  },
];

export function getAllProducts() {
  return products;
}

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}


