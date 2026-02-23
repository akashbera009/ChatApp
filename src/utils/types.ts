export type RootStackParamList = {
  Home: undefined;
  ProductPage: undefined;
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
