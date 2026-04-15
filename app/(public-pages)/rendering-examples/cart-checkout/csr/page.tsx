"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

// Hybrid Cart / Checkout Page - CSR Version
// Combines cart display with checkout form, client-rendered
type CartItem = {
  id: string;
  product: {
    id: string;
    name: string;
    price: number;
    image: string | null;
  };
  quantity: number;
  subtotal: number;
};

export default function CartCheckoutCSRPage() {
  const { data: session } = useSession();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [renderTime, setRenderTime] = useState<string>("");
  const [formData, setFormData] = useState({
    email: "",
    address: "",
  });

  useEffect(() => {
    const loadCart = async () => {
      setLoading(true);
      try {
        // In a real app, fetch from API
        // For demo, use localStorage or API
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        } else {
          // Demo cart
          setCartItems([
            {
              id: "demo-1",
              product: {
                id: "prod-1",
                name: "Sample Product",
                price: 29.99,
                image: null,
              },
              quantity: 2,
              subtotal: 59.98,
            },
          ]);
        }
      } catch (error) {
        console.error("Error loading cart:", error);
      } finally {
        setLoading(false);
        setRenderTime(new Date().toISOString());
      }
    };

    loadCart();
    if (session?.user?.email) {
      setFormData((prev) => ({ ...prev, email: session.user.email || "" }));
    }
  }, [session]);

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 10.0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Checkout functionality would be implemented here");
  };

  if (loading) {
    return (
      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
        <div className="animate-pulse space-y-8">
          <div className="h-8 w-64 bg-slate-200 rounded"></div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-32 bg-slate-200 rounded"></div>
              ))}
            </div>
            <div className="h-64 bg-slate-200 rounded"></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-amber-700">
          CSR - Cart / Checkout
        </p>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h1 className="text-3xl font-bold text-slate-900">
            Shopping Cart & Checkout
          </h1>
          <Button variant="outline" asChild>
            <Link href="/rendering-examples">Back to Examples</Link>
          </Button>
        </div>
        <p className="max-w-3xl text-base text-slate-700">
          Review your cart and complete your purchase. This hybrid page loads
          on the client side with interactive cart management.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-2xl font-bold text-slate-900">Cart Items</h2>
          {cartItems.length === 0 ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-8 text-center">
              <p className="text-slate-600">Your cart is empty</p>
              <Button className="mt-4" asChild>
                <Link href="/collections">Continue Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
                >
                  {item.product.image ? (
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-slate-100">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-24 w-24 flex-shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 text-xs">
                      No Image
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">
                      {item.product.name}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Quantity: {item.quantity}
                    </p>
                    <p className="mt-2 text-lg font-bold text-amber-600">
                      ${item.subtotal.toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Summary */}
        <div className="space-y-4">
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-6">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              Order Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-slate-700">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-amber-200 pt-3">
                <div className="flex justify-between text-lg font-bold text-slate-900">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Checkout Form */}
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="mb-4 text-xl font-bold text-slate-900">
              Checkout Information
            </h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded border border-slate-300 px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Shipping Address
                </label>
                <textarea
                  value={formData.address}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full rounded border border-slate-300 px-3 py-2"
                  rows={3}
                  required
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Complete Purchase
              </Button>
            </form>
          </div>
        </div>
      </div>

      <section className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Client-Side Rendering (CSR)</li>
          <li>Rendered at: {renderTime || "Loading..."}</li>
          <li>Page Type: Hybrid (Cart + Checkout)</li>
          <li>Cart State: Managed on client side</li>
        </ul>
      </section>
    </main>
  );
}
