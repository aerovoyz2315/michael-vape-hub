// === PRODUCT DATA ===
const products = [
// 📦 CATEGORY 1: VAPE DEVICES (vape-dev-01.jpg ~ vape-dev-15.jpg)
{ name: "Vape Device Kit — Black Edition", price: 850.00, stock: 25, image: "vape-dev-01.jpg", category: "vape" },
{ name: "Compact Pod System — Mini White", price: 799.00, stock: 22, image: "vape-dev-02.jpg", category: "vape" },
{ name: "Box Mod Vape — Advanced Power", price: 1599.00, stock: 18, image: "vape-dev-03.jpg", category: "vape" },
{ name: "Starter Vape Kit — Complete Set", price: 599.00, stock: 30, image: "vape-dev-04.jpg", category: "vape" },
{ name: "Luxury Vape Mod — Premium Gold", price: 2899.00, stock: 8, image: "vape-dev-05.jpg", category: "vape" },
{ name: "Pod Mod Kit — Full Bundle", price: 950.00, stock: 25, image: "vape-dev-06.jpg", category: "vape" },
{ name: "Portable Vape Pen — Slim Matte", price: 450.00, stock: 35, image: "vape-dev-07.jpg", category: "vape" },
{ name: "Dual Battery Mod — High Power 200W", price: 2199.00, stock: 12, image: "vape-dev-08.jpg", category: "vape" },
{ name: "Colorful Pod System — Aurora Gradient", price: 680.00, stock: 28, image: "vape-dev-09.jpg", category: "vape" },
{ name: "Waterproof Vape Device — IP67 Rated", price: 1250.00, stock: 15, image: "vape-dev-10.jpg", category: "vape" },
{ name: "Compact Starter Kit — Pocket Friendly", price: 499.00, stock: 40, image: "vape-dev-11.jpg", category: "vape" },
{ name: "Pro Vape Mod — LCD Screen Display", price: 1850.00, stock: 14, image: "vape-dev-12.jpg", category: "vape" },
{ name: "Sleek Pod System — Matte Black", price: 550.00, stock: 32, image: "vape-dev-13.jpg", category: "vape" },
{ name: "Limited Edition Mod — Midnight Series", price: 3200.00, stock: 6, image: "vape-dev-14.jpg", category: "vape" },
{ name: "Complete Vape Kit — Full Accessories Bundle", price: 1100.00, stock: 20, image: "vape-dev-15.jpg", category: "vape" },

// 🍧 CATEGORY 2: VAPE JUICE (vape-juice-01.jpg ~ vape-juice-15.jpg)
{ name: "Berry Blast — Mixed Berry 60ml", price: 250.00, stock: 40, image: "vape-juice-01.jpg", category: "juice" },
{ name: "Mango Ice — Tropical Chill 100ml", price: 320.00, stock: 35, image: "vape-juice-02.jpg", category: "juice" },
{ name: "Fruit Mix — Tropical Blend 60ml", price: 260.00, stock: 38, image: "vape-juice-03.jpg", category: "juice" },
{ name: "Menthol Fresh — Cool Breeze 60ml", price: 245.00, stock: 45, image: "vape-juice-04.jpg", category: "juice" },
{ name: "Classic Tobacco — Rich & Smooth 60ml", price: 280.00, stock: 30, image: "vape-juice-05.jpg", category: "juice" },
{ name: "Vanilla Custard — Creamy Dessert 60ml", price: 270.00, stock: 32, image: "vape-juice-06.jpg", category: "juice" },
{ name: "Berry Medley — Strawberry Blueberry 60ml", price: 265.00, stock: 36, image: "vape-juice-07.jpg", category: "juice" },
{ name: "Pineapple Citrus — Island Breeze 60ml", price: 255.00, stock: 42, image: "vape-juice-08.jpg", category: "juice" },
{ name: "Fresh Mint — Pure Clean 100ml", price: 310.00, stock: 40, image: "vape-juice-09.jpg", category: "juice" },
{ name: "Cola Ice — Soda Refresh 60ml", price: 250.00, stock: 44, image: "vape-juice-10.jpg", category: "juice" },
{ name: "Candy Apple — Sweet & Tart 60ml", price: 260.00, stock: 38, image: "vape-juice-11.jpg", category: "juice" },
{ name: "Iced Lemonade — Zesty Cool 100ml", price: 325.00, stock: 32, image: "vape-juice-12.jpg", category: "juice" },
{ name: "Orange Citrus — Sunrise Zest 60ml", price: 255.00, stock: 42, image: "vape-juice-13.jpg", category: "juice" },
{ name: "Tropical Fruit Punch — Island Mix 100ml", price: 330.00, stock: 28, image: "vape-juice-14.jpg", category: "juice" },
{ name: "Premium Collection — Glass Bottle Set 3×60ml", price: 750.00, stock: 15, image: "vape-juice-15.jpg", category: "juice" },

// 🔌 CATEGORY 3: PODS & CARTRIDGES (pod-cart-01.jpg ~ pod-cart-15.jpg)
{ name: "Empty Refillable Pod — Universal Fit", price: 180.00, stock: 60, image: "pod-cart-01.jpg", category: "pod" },
{ name: "Glass Cartridge — Clear 1.5ml Tank", price: 320.00, stock: 32, image: "pod-cart-02.jpg", category: "pod" },
{ name: "Ceramic Cartridge — Pure Flavor 1.0Ω", price: 260.00, stock: 40, image: "pod-cart-03.jpg", category: "pod" },
{ name: "Replacement Pod — 0.8Ω Standard", price: 220.00, stock: 50, image: "pod-cart-04.jpg", category: "pod" },
{ name: "Replacement Pod — 1.0Ω Best Seller", price: 220.00, stock: 48, image: "pod-cart-05.jpg", category: "pod" },
{ name: "Ceramic Cartridge — 1.2Ω Smooth Draw", price: 270.00, stock: 38, image: "pod-cart-06.jpg", category: "pod" },
{ name: "Empty Pod Cartridge — 1.5ml Capacity", price: 190.00, stock: 55, image: "pod-cart-07.jpg", category: "pod" },
{ name: "Glass Cartridge — 2.0ml Large Tank", price: 350.00, stock: 28, image: "pod-cart-08.jpg", category: "pod" },
{ name: "Refillable Pod — Integrated Mouthpiece", price: 210.00, stock: 52, image: "pod-cart-09.jpg", category: "pod" },
{ name: "Leak-Proof Pod — Secure Seal Design", price: 245.00, stock: 42, image: "pod-cart-10.jpg", category: "pod" },
{ name: "Transparent Pod — Clear View Window", price: 195.00, stock: 58, image: "pod-cart-11.jpg", category: "pod" },
{ name: "Pod Variety Pack — 3 Mixed Pods", price: 599.00, stock: 25, image: "pod-cart-12.jpg", category: "pod" },
{ name: "Magnetic Pod — Snap & Go Connection", price: 255.00, stock: 38, image: "pod-cart-13.jpg", category: "pod" },
{ name: "Cartridge with Coil — Pre-Installed 1.0Ω", price: 280.00, stock: 35, image: "pod-cart-14.jpg", category: "pod" },
{ name: "Mouthpiece Set — 3 Drip Tips + Cartridge", price: 165.00, stock: 70, image: "pod-cart-15.jpg", category: "pod" },

// ⚡ CATEGORY 4: COILS (vape-coil-01.jpg ~ vape-coil-15.jpg)
{ name: "Mesh Coil — 0.3Ω Cloud Maker", price: 150.00, stock: 60, image: "vape-coil-01.jpg", category: "coil" },
{ name: "Organic Cotton — Japanese Wick Strips 10pcs", price: 85.00, stock: 120, image: "vape-coil-02.jpg", category: "coil" },
{ name: "Mesh Coil — 0.3Ω Replacement Head", price: 145.00, stock: 65, image: "vape-coil-03.jpg", category: "coil" },
{ name: "Mesh Coil — 0.4Ω Balanced Vapor", price: 150.00, stock: 58, image: "vape-coil-04.jpg", category: "coil" },
{ name: "Standard Coil — 0.5Ω Flavor Focus", price: 145.00, stock: 62, image: "vape-coil-05.jpg", category: "coil" },
{ name: "Standard Coil — 1.0Ω Smooth Draw", price: 120.00, stock: 80, image: "vape-coil-06.jpg", category: "coil" },
{ name: "Prebuilt Coil Set — 5pcs Mixed Wire", price: 350.00, stock: 30, image: "vape-coil-07.jpg", category: "coil" },
{ name: "Ceramic Coil — 1.0Ω Even Heat", price: 155.00, stock: 55, image: "vape-coil-08.jpg", category: "coil" },
{ name: "Cotton Wick — Organic Strips 5pcs", price: 65.00, stock: 95, image: "vape-coil-09.jpg", category: "coil" },
{ name: "Coil Pack — 5pcs Mesh 0.3Ω", price: 650.00, stock: 20, image: "vape-coil-10.jpg", category: "coil" },
{ name: "Dual Mesh Coil — 0.2Ω High Power", price: 165.00, stock: 52, image: "vape-coil-11.jpg", category: "coil" },
{ name: "Triple Mesh Coil — 0.15Ω Max Vapor", price: 175.00, stock: 48, image: "vape-coil-12.jpg", category: "coil" },
{ name: "Wire Spool Set — Ni80 + SS316L", price: 280.00, stock: 25, image: "vape-coil-13.jpg", category: "coil" },
{ name: "Premium Cotton — Long Life Wick 10pcs", price: 110.00, stock: 85, image: "vape-coil-14.jpg", category: "coil" },
{ name: "Coil Variety Pack — 10pcs Assorted Heads", price: 680.00, stock: 18, image: "vape-coil-15.jpg", category: "coil" },

// 🎒 CATEGORY 5: ACCESSORIES (vape-accessory-01.jpg ~ vape-accessory-15.jpg)
{ name: "USB Charger Cable — Type-C 1m", price: 180.00, stock: 50, image: "vape-accessory-01.jpg", category: "accessory" },
{ name: "Hard Shell Case — Protective Travel Pouch", price: 280.00, stock: 22, image: "vape-accessory-02.jpg", category: "accessory" },
{ name: "Silicone Skin — Matte Black Cover", price: 85.00, stock: 45, image: "vape-accessory-03.jpg", category: "accessory" },
{ name: "Stainless Steel Drip Tip — Polished Mouthpiece", price: 95.00, stock: 38, image: "vape-accessory-04.jpg", category: "accessory" },
{ name: "Replacement Glass — Standard Tank Tube", price: 145.00, stock: 28, image: "vape-accessory-05.jpg", category: "accessory" },
{ name: "Coil Building Kit — Jig + Screwdriver Set", price: 220.00, stock: 16, image: "vape-accessory-06.jpg", category: "accessory" },
{ name: "Empty Refill Bottle — Leak-Proof 100ml", price: 65.00, stock: 80, image: "vape-accessory-07.jpg", category: "accessory" },
{ name: "Neck Lanyard — Adjustable Holder Strap", price: 45.00, stock: 100, image: "vape-accessory-08.jpg", category: "accessory" },
{ name: "Battery Case — 2-Slot Safety Box", price: 75.00, stock: 65, image: "vape-accessory-09.jpg", category: "accessory" },
{ name: "Cleaning Brush Set — Maintenance Tool Kit", price: 110.00, stock: 30, image: "vape-accessory-10.jpg", category: "accessory" },
{ name: "Magnetic Adapter — Quick-Connect Charger", price: 135.00, stock: 25, image: "vape-accessory-11.jpg", category: "accessory" },
{ name: "Silicone Band — Anti-Slip Grip Ring", price: 55.00, stock: 75, image: "vape-accessory-12.jpg", category: "accessory" },
{ name: "Vape Stand — Portable Display Holder", price: 95.00, stock: 35, image: "vape-accessory-13.jpg", category: "accessory" },
{ name: "Needle Tip Bottle — Precision Filling 60ml", price: 75.00, stock: 60, image: "vape-accessory-14.jpg", category: "accessory" },
{ name: "Accessories Bundle — Complete Care Kit", price: 450.00, stock: 12, image: "vape-accessory-15.jpg", category: "accessory" }
];

const categoryNames = {
all: "🔥 All Products",
vape: "📦 Vape Devices",
juice: "🍧 Vape Juice",
pod: "🔌 Pods & Cartridges",
coil: "⚡ Coils",
accessory: "🎒 Accessories"
};

const searchKeywords = {
vape: ["vape", "device", "mod", "pod system", "pen", "kit", "starter", "pro mod", "mini pod", "waterproof", "gold edition", "box mod", "compact", "portable", "premium"],
juice: ["juice", "liquid", "e-liquid", "flavor", "mango", "berry", "watermelon", "mint", "strawberry", "grape", "peach", "tobacco", "60ml", "100ml", "ice", "menthol", "tropical", "citrus", "custard", "cola", "candy"],
pod: ["pod", "cartridge", "refillable", "ceramic", "glass", "resistance", "ohm", "top fill", "leak proof", "magnetic", "bundle", "pack", "mouthpiece", "transparent", "tank"],
coil: ["coil", "mesh", "resistance", "ohm", "cotton", "wick", "wire", "ni80", "ss316l", "clapton", "heating", "atomizer", "pack", "ceramic coil", "dual mesh", "triple mesh"],
accessory: ["charger", "cable", "dock", "case", "skin", "drip tip", "glass", "tool", "building kit", "bottle", "lanyard", "battery", "holder", "adapter", "band", "stand", "brush", "maintenance"]
};