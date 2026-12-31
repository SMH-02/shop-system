"use client";
import { useState } from "react";
import { calculateInvoice } from "@/services/invoice";
import styles from "./sales.module.css";

const products = [
  { productId: 1, name: "تلفون", price: 1000, stock: 3 },
  { productId: 2, name: "سماعة", price: 50, stock: 10 },
];

export default function SalesPage() {
  const [quantities, setQuantities] = useState({});

  const items = products
    .map((p) => ({ ...p, quantity: quantities[p.productId] || 0 }))
    .filter((p) => p.quantity !== 0);

  let message = "المجموع: 0";
  try {
    if (items.length > 0) message = `المجموع: ${calculateInvoice(items).total}`;
  } catch (error) {
    message = error.message;
  }

  return (
    <main dir="rtl" className={styles.page}>
      <h1>فاتورة جديدة</h1>
      {products.map((p) => (
        <p key={p.productId}>
          <label>
            {p.name} ({p.price}){" "}
            <input
              type="number"
              min="0"
              onChange={(e) =>
                setQuantities({ ...quantities, [p.productId]: Number(e.target.value) })
              }
            />
          </label>
        </p>
      ))}
      <h2>{message}</h2>
    </main>
  );
}