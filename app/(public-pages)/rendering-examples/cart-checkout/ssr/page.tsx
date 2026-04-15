import { Button } from "@/components/ui/button";
import Link from "next/link";
import { prisma } from "@/lib/providers/prisma";
import { auth } from "@/auth";

// Hybrid Cart / Checkout Page - SSR Version
// Combines cart display with checkout form, server-rendered
// Note: With cacheComponents enabled, dynamic export is not compatible

async function getUserCart(userId: string) {
  try {
    // In a real app, you'd fetch from a cart table or session
    // For demo, we'll return a mock cart structure
    const userOrders = await prisma.order.findMany({
      where: {
        userId,
        status: "PENDING",
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                images: true,
              },
            },
          },
        },
      },
      take: 1,
    });

    if (userOrders.length > 0) {
      return userOrders[0].items.map((item) => ({
        id: item.id,
        product: {
          id: item.product.id,
          name: item.product.productName,
          price: parseFloat(item.product.price.toString()),
          image: item.product.images[0]?.publicUrl || null,
        },
        quantity: item.quantity,
        subtotal: parseFloat(item.price.toString()) * item.quantity,
      }));
    }

    return [];
  } catch (error) {
    console.error("Error fetching cart:", error);
    return [];
  }
}

export default async function CartCheckoutSSRPage() {
  const session = await auth();
  const renderTime = new Date().toISOString();

  // For demo, we'll show a sample cart even if not logged in
  const cartItems = session?.user
    ? await getUserCart(session.user.id)
    : [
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
      ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.subtotal, 0);
  const shipping = 10.0;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.25em] text-blue-700">
          SSR - Cart / Checkout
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
          Review your cart and complete your purchase. This hybrid page combines
          cart display with checkout functionality, all server-rendered.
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
                    <p className="mt-2 text-lg font-bold text-blue-600">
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
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-6">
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
              <div className="border-t border-blue-200 pt-3">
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
            <form className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue={session?.user?.email || ""}
                  className="w-full rounded border border-slate-300 px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">
                  Shipping Address
                </label>
                <textarea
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

      <section className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
        <p className="font-semibold">Rendering Details</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Rendering Method: Server-Side Rendering (SSR)</li>
          <li>Rendered at: {renderTime}</li>
          <li>Page Type: Hybrid (Cart + Checkout)</li>
          <li>Cache: Disabled (force-dynamic)</li>
        </ul>
      </section>
    </main>
  );
}
