import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: any[];
  onUpdateItems: (items: any[]) => void;
  onCheckout: () => void;
}

const CartSidebar = ({ isOpen, onClose, items, onUpdateItems, onCheckout }) => {
  const removeItem = (itemToRemove) => {
    const updatedItems = items.filter(item => item.id !== itemToRemove.id);
    onUpdateItems(updatedItems);
  };

  const increaseQuantity = (itemToUpdate) => {
    const updatedItems = items.map(item =>
      item.id === itemToUpdate.id ? { ...item, quantity: item.quantity + 1 } : item
    );
    onUpdateItems(updatedItems);
  };

  const decreaseQuantity = (itemToUpdate) => {
    if (itemToUpdate.quantity > 1) {
      const updatedItems = items.map(item =>
        item.id === itemToUpdate.id ? { ...item, quantity: item.quantity - 1 } : item
      );
      onUpdateItems(updatedItems);
    } else {
      removeItem(itemToUpdate);
    }
  };

  const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Your Cart</SheetTitle>
          <SheetDescription>
            Review and manage items in your cart.
          </SheetDescription>
        </SheetHeader>

        {/* Items List */}
        <div className="divide-y divide-gray-200 mt-4">
          {items.length === 0 ? (
            <div className="py-6 text-center text-gray-500">
              Your cart is empty.
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex items-center justify-between py-4">
                <div className="flex items-center space-x-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <div className="flex items-center space-x-2">
                      <Button size="icon" onClick={() => decreaseQuantity(item)}>
                        -
                      </Button>
                      <span>{item.quantity}</span>
                      <Button size="icon" onClick={() => increaseQuantity(item)}>
                        +
                      </Button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  <Button variant="link" size="sm" onClick={() => removeItem(item)}>
                    Remove
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with total and checkout */}
        <div className="border-t pt-4 mt-4">
          <div className="flex justify-between items-center mb-4">
            <span className="text-lg font-semibold">Total:</span>
            <span className="text-2xl font-bold text-purple-600">
              ${total.toFixed(2)}
            </span>
          </div>
          
          <div className="space-y-2">
            <Button 
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              onClick={onCheckout}
              disabled={items.length === 0}
            >
              Proceed to Checkout
            </Button>
            <Button variant="outline" className="w-full" onClick={onClose}>
              Continue Shopping
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartSidebar;
