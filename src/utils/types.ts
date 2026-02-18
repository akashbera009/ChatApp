export type RootStackParamList = {
  Home: undefined;
  Product: undefined;
  Login: undefined
  Chats: undefined
  ProductDetails: { product: ProductType };
};

export type ProductType = {
  id: string;
  name: string;
  price: string;
  description: string;
};
