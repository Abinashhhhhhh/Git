'use client';

import * as React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useCart } from '@/components/providers/CartProvider';
import { products } from '@/constants';
import { formatPrice } from '@/utils/format';

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    updateCartQty,
    clearCart,
    isCartOpen,
    setIsCartOpen,
    cartCount,
  } = useCart();

  const [isCheckingOut, setIsCheckingOut] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [orderSuccess, setOrderSuccess] = React.useState(false);
  const [formData, setFormData] = React.useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });

  const [formErrors, setFormErrors] = React.useState<Record<string, string>>({});
  const [orderNumber, setOrderNumber] = React.useState('');

  const [dbProducts, setDbProducts] = React.useState<any[]>([]);

  // Close everything on exit or drawer toggle
  React.useEffect(() => {
    if (!isCartOpen) {
      // Reset states shortly after close animation finishes
      const timer = setTimeout(() => {
        setIsCheckingOut(false);
        setOrderSuccess(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isCartOpen]);

  // Fetch live products when cart drawer is opened to resolve database product IDs
  React.useEffect(() => {
    if (isCartOpen) {
      fetch('/api/products')
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setDbProducts(data);
          }
        })
        .catch((err) => console.error('Error fetching products in CartDrawer:', err));
    }
  }, [isCartOpen]);

  // Map cart items to full products
  const cartDetailedItems = React.useMemo(() => {
    const list = dbProducts.length > 0 ? dbProducts : products;
    return cart
      .map((item) => {
        const product = list.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          ...item,
          product,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [cart, dbProducts]);

  // Subtotal Calculation
  const subtotal = React.useMemo(() => {
    return cartDetailedItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartDetailedItems]);

  // Free shipping threshold ($50)
  const shippingCost = subtotal >= 50 || subtotal === 0 ? 0 : 5.99;
  const total = subtotal + shippingCost;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.phone.trim()) errors.phone = 'Phone number is required';
    if (!formData.address.trim()) errors.address = 'Delivery address is required';
    
    // Simple email validation if email is entered
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Invalid email address';
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          total,
          shippingName: formData.name,
          shippingPhone: formData.phone,
          shippingEmail: formData.email,
          shippingAddress: formData.address,
          notes: formData.notes,
          items: cartDetailedItems.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.product.price,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setIsSubmitting(false);
      setOrderSuccess(true);
      setOrderNumber(data.orderNumber || `CN-${Math.floor(100000 + Math.random() * 900000)}`);
      // Clear form state
      setFormData({
        name: '',
        phone: '',
        email: '',
        address: '',
        notes: '',
      });
      // Clear cart
      clearCart();
    } catch (err: any) {
      setIsSubmitting(false);
      alert(err.message || 'Failed to place order. Please try again.');
    }
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="flex h-full w-full flex-col p-0 sm:max-w-md border-l border-border bg-background shadow-soft-lg">
        
        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b border-border bg-card/50 flex flex-row items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-primary" />
            <SheetTitle className="font-serif text-lg font-bold text-foreground">
              {orderSuccess ? 'Order Placed!' : isCheckingOut ? 'Checkout' : 'Shopping Bag'}
            </SheetTitle>
            {!orderSuccess && !isCheckingOut && cartCount > 0 && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                {cartCount}
              </span>
            )}
          </div>
        </SheetHeader>

        {/* Content Container */}
        <div className="flex-1 overflow-y-auto min-h-0 bg-background/50">
          
          {/* SUCCESS STATE */}
          {orderSuccess ? (
            <div className="flex flex-col items-center justify-center p-8 text-center h-full space-y-6 animate-fade-in">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-500 shadow-soft-sm">
                <CheckCircle2 className="h-10 w-10 animate-bounce" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-foreground">Thank you for your order!</h3>
                <p className="text-sm text-primary font-medium">Order Number: {orderNumber}</p>
                <p className="text-sm text-muted-foreground leading-relaxed px-4">
                  We have received your request. We stitch every item with love and care and will notify you when it ships.
                </p>
              </div>
              <Button
                onClick={() => setIsCartOpen(false)}
                className="w-full max-w-xs font-semibold hover:scale-101 active:scale-99 transition-all"
              >
                Continue Shopping
              </Button>
            </div>
          ) : isCheckingOut ? (
            
            /* CHECKOUT FORM STATE */
            <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-5 animate-fade-in">
              <button
                type="button"
                onClick={() => setIsCheckingOut(false)}
                className="flex items-center gap-1 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors mb-4"
              >
                <ArrowLeft className="h-3 w-3" />
                Back to Bag
              </button>

              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-xs font-semibold text-foreground">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Jane Doe"
                  className={`bg-background/80 border-${formErrors.name ? 'destructive focus:ring-destructive' : 'border'}`}
                />
                {formErrors.name && (
                  <span className="text-[10px] font-bold text-destructive">{formErrors.name}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone" className="text-xs font-semibold text-foreground">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+1 (555) 000-0000"
                  type="tel"
                  className={`bg-background/80 border-${formErrors.phone ? 'destructive focus:ring-destructive' : 'border'}`}
                />
                {formErrors.phone && (
                  <span className="text-[10px] font-bold text-destructive">{formErrors.phone}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-xs font-semibold text-foreground">Email Address (Optional)</Label>
                <Input
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="jane.doe@example.com"
                  type="email"
                  className={`bg-background/80 border-${formErrors.email ? 'destructive focus:ring-destructive' : 'border'}`}
                />
                {formErrors.email && (
                  <span className="text-[10px] font-bold text-destructive">{formErrors.email}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="address" className="text-xs font-semibold text-foreground">Delivery Address *</Label>
                <Textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Street Address, Apartment, City, State, ZIP"
                  rows={3}
                  className={`bg-background/80 border-${formErrors.address ? 'destructive focus:ring-destructive' : 'border'} resize-none`}
                />
                {formErrors.address && (
                  <span className="text-[10px] font-bold text-destructive">{formErrors.address}</span>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-xs font-semibold text-foreground">Delivery Notes / Custom Requests</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="E.g. Wrap as a gift, leave at door, customization colors"
                  rows={2}
                  className="bg-background/80 resize-none"
                />
              </div>
            </form>
          ) : cartDetailedItems.length === 0 ? (
            
            /* EMPTY CART STATE */
            <div className="flex flex-col items-center justify-center p-8 text-center h-full space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary/60">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-lg font-bold text-foreground">Your bag is empty</p>
                <p className="text-xs text-muted-foreground leading-relaxed px-4">
                  Add custom amigurumi creations, flowers, or keychains to start your order.
                </p>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsCartOpen(false)}
                className="mt-2 font-semibold"
              >
                Browse Catalog
              </Button>
            </div>
          ) : (
            
            /* CART ITEMS LIST STATE */
            <div className="divide-y divide-border/60 p-4 space-y-4">
              {cartDetailedItems.map((item) => (
                <div key={item.productId} className="flex gap-4 pt-4 first:pt-0 animate-fade-in">
                  
                  {/* Thumbnail */}
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-secondary">
                    <Image
                      src={item.product.image.url}
                      alt={item.product.image.alt}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  {/* Details block */}
                  <div className="flex flex-1 flex-col justify-between py-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-foreground leading-snug line-clamp-1">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] font-medium text-muted-foreground">
                          {item.product.category}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-foreground shrink-0">
                        {formatPrice(item.product.price * item.quantity, item.product.currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity Toggles */}
                      <div className="flex items-center rounded-lg border border-border bg-background">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:pointer-events-none transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId)}
                        className="flex h-8 w-8 items-center justify-center text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-full transition-all duration-200"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartDetailedItems.length > 0 && !orderSuccess && (
          <div className="border-t border-border bg-card/60 px-6 py-5 space-y-4 shrink-0 shadow-soft">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold text-foreground">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold text-foreground">
                  {shippingCost === 0 ? (
                    <span className="text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">
                      FREE
                    </span>
                  ) : (
                    formatPrice(shippingCost)
                  )}
                </span>
              </div>

              {shippingCost > 0 && (
                <div className="rounded-lg bg-primary/5 p-2.5 text-center text-[11px] font-medium text-primary">
                  💡 Add <span className="font-bold">{formatPrice(50 - subtotal)}</span> more to unlock **FREE SHIPPING!**
                </div>
              )}

              <hr className="border-border/60 my-1" />
              <div className="flex items-center justify-between text-base">
                <span className="font-bold text-foreground">Total</span>
                <span className="font-extrabold text-foreground">{formatPrice(total)}</span>
              </div>
            </div>

            {isCheckingOut ? (
              /* Place Order Form Actions */
              <Button
                onClick={handleCheckoutSubmit}
                disabled={isSubmitting}
                className="w-full font-semibold hover:scale-101 active:scale-99 transition-all text-sm gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  `Confirm & Place Order (${formatPrice(total)})`
                )}
              </Button>
            ) : (
              /* Bag Place Order Transition */
              <Button
                onClick={() => setIsCheckingOut(true)}
                className="w-full font-semibold hover:scale-101 active:scale-99 transition-all text-sm"
              >
                Proceed to Checkout
              </Button>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
