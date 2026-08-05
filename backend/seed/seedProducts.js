import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "../models/Product.js";

dotenv.config();

const products = [
  {
    name: "Aria Canvas Tote",
    description: "A rugged waxed-canvas tote with leather straps, built for daily carry and years of wear.",
    price: 48.0,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=600&q=80",
    stock: 25,
    rating: 4.6,
  },
  {
    name: "Forge Steel Water Bottle",
    description: "Double-walled stainless steel bottle that keeps drinks cold for 24 hours or hot for 12.",
    price: 32.0,
    category: "Outdoor",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    stock: 40,
    rating: 4.8,
  },
  {
    name: "Ridgeline Wool Sweater",
    description: "Merino wool sweater with a ribbed collar, made for cold trails and quiet mornings.",
    price: 89.0,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1614975059251-992f11792b9f?w=600&q=80",
    stock: 15,
    rating: 4.7,
  },
  {
    name: "Basalt Ceramic Mug Set",
    description: "Set of two matte-glaze ceramic mugs, hand-finished with a natural stone texture.",
    price: 26.0,
    category: "Home",
    image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&q=80",
    stock: 60,
    rating: 4.5,
  },
  {
    name: "Anchor Leather Wallet",
    description: "Slim full-grain leather wallet with six card slots and a coin pocket that snaps shut.",
    price: 42.0,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80",
    stock: 30,
    rating: 4.4,
  },
  {
    name: "Kestrel Trail Backpack",
    description: "22L daypack with a padded laptop sleeve, weatherproof zippers, and a molded back panel.",
    price: 110.0,
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    stock: 18,
    rating: 4.9,
  },
  {
    name: "Ember Cast Iron Skillet",
    description: "Pre-seasoned 10-inch cast iron skillet, made for stovetop, oven, and open flame.",
    price: 54.0,
    category: "Home",
    image: "https://images.unsplash.com/photo-1584990347449-a5d9f800a783?w=600&q=80",
    stock: 22,
    rating: 4.8,
  },
  {
    name: "Drift Linen Shirt",
    description: "Breathable washed-linen button-up with a relaxed cut, made for warm weather.",
    price: 64.0,
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80",
    stock: 35,
    rating: 4.3,
  },
];

export const seedProducts = async () => {
  try {
    if (mongoose.connection.readyState !== 1) {
      const uri = process.env.MONGO_URI || "mongodb+srv://abubakrdeveloper00_db_user:LCvnLEQtpkEkAItn@cluster0.zhuh9ri.mongodb.net/?appName=Cluster0";
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
      });
    }

    console.log("Connected. Checking products...");

    const existingCount = await Product.countDocuments();
    if (existingCount > 0) {
      console.log(`Products already present (${existingCount}). No seeding required.`);
      return existingCount;
    }

    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} products.`);
    return products.length;
  } catch (err) {
    console.error("Seed error:", err.message);
    throw err;
  }
};

if (process.argv[1] && process.argv[1].endsWith("seedProducts.js")) {
  seedProducts()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
