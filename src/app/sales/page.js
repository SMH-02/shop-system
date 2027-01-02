"use client";
import { useEffect, useState } from "react";
import { calculateInvoice } from "@/services/invoice";
import styles from "./sales.module.css";


export default function SalesPage() {
  const [quantities, setQuantities] = useState({});
    const [products, setProducts] = useState([]);
  const [result, setResult] = useState("");

  const load = () => fetch("/api/products").then((r) => r.json()).then(setProducts);
  useEffect(() => { load(); }, []);

  async function sell() {
    const response = await fetch("/api/sales", {
      method: "POST",
      body: JSON.stringify({ items: items.map(({ productId, quantity }) => ({ productId, quantity })) }),
    });
    const data = await response.json();
    setResult(response.ok ? `تم البيع، فاتورة رقم ${data.invoiceId}` : data.message);
    if (response.ok) load();
  }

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
            <button onClick={sell}>إتمام البيع</button>
      <p>{result}</p>
    </main>
  );
}