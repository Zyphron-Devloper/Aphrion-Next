export const products = [
  {
    id: "currency",
    name: "Currency System",
    price: "500 Robux",
    gamepassPrice: "650 Robux",
    description: "A coin or currency setup for your Roblox game.",
    features: ["Coin values", "Basic earn flow", "Screen display support"]
  },
  {
    id: "admin",
    name: "Admin Commands",
    price: "1000 Robux",
    gamepassPrice: "1300 Robux",
    description: "A server-side command system for managing your game.",
    features: ["Kick and ban commands", "Useful moderation tools", "Clean setup inside Studio"]
  },
  {
    id: "datastore",
    name: "DataStore Saving",
    price: "Coming Soon",
    gamepassPrice: "Coming Soon",
    description: "A save/load setup for player data. This product is not available yet.",
    features: ["Status: Coming Soon", "Saves player values", "Loads data on join"],
    comingSoon: true
  },
  {
    id: "anticheat",
    name: "Anti-Cheat",
    price: "Coming Soon",
    gamepassPrice: "Coming Soon",
    description: "Server-side checks to reduce obvious cheating. This product is not available yet.",
    features: ["Status: Coming Soon", "Remote validation", "Basic sanity checks"],
    comingSoon: true
  }
];

export function getProduct(productId) {
  return products.find((product) => product.id === productId);
}

