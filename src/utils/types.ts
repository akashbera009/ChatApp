export type RootStackParamList = {
  Home: undefined;
  ProductPage: undefined;
  Login: undefined
  Chats: undefined
  TextEditor: undefined
  // ProductDetails: { product: ProductType };
  ProductDetails: { productId: string };
};

export type ProductType = {
  id: string;
  name: string;
  price: string;
  description: string;
};

export interface user {
  userId: string,
  userName: string,
  fcmToken: string | null,
  authToken?: string | null
}
