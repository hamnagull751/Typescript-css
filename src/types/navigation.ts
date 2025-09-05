// src/types/navigation.ts
export interface NavigationProps {
  onAdminClick: () => void;
  onUserClick: () => void;
  onCartClick: () => void;
  cartItemsCount: number;
}