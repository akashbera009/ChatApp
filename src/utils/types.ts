export type RootStackParamList = {
  Home: undefined;
  Product: undefined;
  Login: undefined
  Chats: undefined
  // ProductDetails: { product: ProductType };
  ProductDetails: { productId: string };
};

export type ProductType = {
  id: string;
  name: string;
  price: string;
  description: string;
};
