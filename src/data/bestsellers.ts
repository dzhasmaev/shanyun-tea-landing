export type Bestseller = {
  slug: string;
  title: string;
  weight: string;
  price: string;
  image: string;
};

export const bestsellers: Bestseller[] = [
  {
    slug: "shu-puer",
    title: "Шу-Пуэр «Глубокая гармония»",
    weight: "357 г",
    price: "2 590 ₽",
    image: "/images/shu-puer.jpg",
  },
  {
    slug: "shen-puer",
    title: "Шен-Пуэр «Весенние почки»",
    weight: "357 г",
    price: "2 890 ₽",
    image: "/images/shen-puer.jpg",
  },
  {
    slug: "da-hong-pao",
    title: "Да-Хун-Пао «Каменный аромат»",
    weight: "50 г",
    price: "1 690 ₽",
    image: "/images/da-hong-pao.jpg",
  },
  {
    slug: "gaba",
    title: "Габа «Спокойствие»",
    weight: "100 г",
    price: "1 490 ₽",
    image: "/images/gaba.jpg",
  },
];
