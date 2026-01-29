import placeholderData from './placeholder-images.json';

export type MerchItem = {
  id: string;
  name: string;
  description: string;
  price: number; // in EUR
  imageId: string;
  image?: { imageUrl: string; description: string; imageHint: string };
};

export const getMerchItems = (): MerchItem[] => {
  const merchItemsData: Omit<MerchItem, 'image'>[] = [
    {
      id: 'merch-1',
      name: '"The Explorer" Tee',
      description: 'High-quality black cotton t-shirt with a subtle embroidered Exotic Escapes logo. Perfect for your next adventure.',
      price: 29.99,
      imageId: 'merch-t-shirt',
    },
    {
      id: 'merch-2',
      name: 'Adventure Cap',
      description: 'A classic baseball cap in durable black fabric, featuring the mountain logo. Your stylish companion for sunny destinations.',
      price: 24.99,
      imageId: 'merch-cap',
    },
    {
      id: 'merch-3',
      name: '"Carry-On" Tote Bag',
      description: 'A spacious and durable canvas tote bag, ideal for beach days or city explorations. Features a minimalist design.',
      price: 34.99,
      imageId: 'merch-tote-bag',
    },
  ];

  return merchItemsData.map((item) => ({
    ...item,
    image: placeholderData.placeholderImages.find((p) => p.id === item.imageId),
  }));
};

export const voucherOptions = [5, 10, 25, 50, 100, 250, 500, 1000];
