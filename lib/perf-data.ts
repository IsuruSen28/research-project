export type PerfProduct = {
  id: number;
  title: string;
  category: string;
  price: number;
  tag: "new" | "bestseller" | "sale";
  rating: number;
  stock: number;
  image: string;
};

const baseImages = [
  "/wearmeangels/model1.png",
  "/wearmeangels/model2.png",
  "/wearmeangels/model3.png",
  "/wearmeangels/model4.png",
  "/wearmeangels/model5.png",
  "/wearmeangels/model6.png",
  "/wearmeangels/model7.png",
];

const productNames = [
  "Airy Linen Blazer",
  "Structured Denim Jacket",
  "Featherlight Tee",
  "Studio Knit Dress",
  "Layered Utility Vest",
  "Everyday Chino",
  "Downtown Hoodie",
  "Daybreak Maxi",
  "Studio Track Pant",
  "Cloudstepper Sneaker",
  "Tailored Shirt Dress",
  "Weekender Bomber",
];

export const perfProducts: PerfProduct[] = Array.from(
  { length: 24 },
  (_, index) => {
    const name = productNames[index % productNames.length];
    const image = baseImages[index % baseImages.length];
    const tagIndex = index % 3;

    return {
      id: index + 1,
      title: `${name} ${index + 1}`,
      category: index % 2 === 0 ? "Casual" : "Evening",
      price: 69 + (index % 6) * 11,
      tag: tagIndex === 0 ? "new" : tagIndex === 1 ? "bestseller" : "sale",
      rating: 3.7 + (index % 4) * 0.3,
      stock: 6 + (index % 5) * 4,
      image,
    };
  }
);

export const getPerfProducts = async (delayMs = 220): Promise<PerfProduct[]> => {
  if (delayMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  return perfProducts;
};

export const getStaticHeroProducts = (count = 6): PerfProduct[] =>
  perfProducts.slice(0, count);

