"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import OtpLoginModal from "@/components/auth/OtpLoginModal";
import Button from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";
import { fetchMyOrders, type Order } from "@/lib/orderApi";
import { getApiErrorMessage } from "@/lib/api";
import { formatPrice } from "@/lib/format";

const STATUS_COLORS: Record<Order["status"], string> = {
  pending: "bg-amber-100 text-amber-800",
  confirmed: "bg-blue-100 text-blue-800",
  shipped: "bg-indigo-100 text-indigo-800",
  delivered: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-100 text-red-700",
};

export default function MyOrdersView() {
  const { isLoggedIn, isHydrated } = useAuth();
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (!isHydrated || !isLoggedIn) return;
    let cancelled = false;
    setLoading(true);
    fetchMyOrders()
      .then((data) => {
        if (!cancelled) setOrders(data);
      })
      .catch((err) => {
        if (!cancelled) setError(getApiErrorMessage(err, "Could not load your orders."));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isHydrated, isLoggedIn]);

  if (!isHydrated) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading…
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <>
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-slate-900">Sign in to see your orders</h2>
          <p className="mt-2 text-slate-600">
            Verify your mobile number to view your order history.
          </p>
          <div className="mt-6 flex justify-center">
            <Button size="lg" onClick={() => setLoginOpen(true)}>
              Login with mobile
            </Button>
          </div>
        </div>
        <OtpLoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      </>
    );
  }

  if (loading) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading your orders…
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
        {error}
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <h2 className="text-xl font-semibold text-slate-900">No orders yet</h2>
        <p className="mt-2 text-slate-600">When you place your first order, it&apos;ll show up here.</p>
        <div className="mt-6 flex justify-center">
          <Link href="/products">
            <Button size="lg">Start shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ul className="space-y-4">
      {orders.map((order) => (
        <li
          key={order.orderId}
          className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500">Order</p>
              <p className="font-mono text-sm font-semibold text-slate-900">{order.orderId}</p>
              <p className="mt-1 text-xs text-slate-500">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
            <span
              className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_COLORS[order.status]}`}
            >
              {order.status}
            </span>
          </div>

          <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
            {order.items.map((item) => (
              <li key={item.productId} className="flex justify-between gap-3">
                <span className="line-clamp-1">
                  {item.nameSnapshot} <span className="text-slate-500">× {item.quantity}</span>
                </span>
                <span className="font-medium text-slate-900">
                  {formatPrice(item.priceSnapshot * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-sm">
            <span className="text-slate-500">
              Shipping{" "}
              <span className="capitalize">
                {order.shippingZone === "inside" ? "Inside Dhaka" : "Outside Dhaka"}
              </span>
              {" · "}
              {formatPrice(order.shippingFee)}
            </span>
            <span className="text-lg font-bold text-slate-900">{formatPrice(order.total)}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}