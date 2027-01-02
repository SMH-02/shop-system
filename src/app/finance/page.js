"use client";
import { useEffect, useState } from "react";
import { summarize } from "@/services/finance";
import styles from "./finance.module.css";
import { queryList } from "@/services/listTools";
const user = { role: "admin" }; // مؤقت لحد تسجيل الدخول

export default function FinancePage() {
  const [list, setList] = useState([]);
  const [amount, setAmount] = useState("");
  const [direction, setDirection] = useState("in");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState({ search: "", direction: "all", sort: "newest", page: 1 });
  const change = (values) => setQuery({ ...query, page: 1, ...values });
  const load = () => fetch("/api/finance").then((r) => r.json()).then(setList);
  useEffect(() => { load(); }, []);
  async function add(e) {
    e.preventDefault();
    const response = await fetch("/api/finance", {
      method: "POST",
      body: JSON.stringify({ amount: Number(amount), direction, note }),
    });
    if (!response.ok) return setError((await response.json()).message);
    setAmount("");
    setNote("");
    setError("");
    load();
  }

  const { totalIn, totalOut, balance } = summarize(list, user);
  const { items, pages, current } = queryList(list, query);
  return (
    <main dir="rtl" className={styles.page}>
      <h1>الحركات المالية</h1>
      <form onSubmit={add}>
        <input type="number" placeholder="المبلغ" value={amount} onChange={(e) => setAmount(e.target.value)} />
        <select value={direction} onChange={(e) => setDirection(e.target.value)}>
          <option value="in">داخل</option>
          <option value="out">خارج</option>
        </select>
        <input placeholder="السبب" value={note} onChange={(e) => setNote(e.target.value)} />
        <button>تسجيل</button>
      </form>
      <p>{error}</p>
      <h2>الداخل: {totalIn} | الخارج: {totalOut} | الرصيد: <bdi dir="ltr">{balance}</bdi></h2>
           <input placeholder="بحث بالسبب" value={query.search} onChange={(e) => change({ search: e.target.value })} />
      <select value={query.direction} onChange={(e) => change({ direction: e.target.value })}>
        <option value="all">الكل</option>
        <option value="in">داخل</option>
        <option value="out">خارج</option>
      </select>
      <select value={query.sort} onChange={(e) => change({ sort: e.target.value })}>
        <option value="newest">الأحدث</option>
        <option value="amount">الأكبر مبلغاً</option>
      </select>
      {items.map((t) => (
        <p key={t.id}>{t.direction === "in" ? "داخل" : "خارج"}: {t.amount} - {t.note}</p>
      ))}
      <button disabled={current === 1} onClick={() => change({ page: current - 1 })}>السابق</button>
      <span> {current} / {pages} </span>
      <button disabled={current === pages} onClick={() => change({ page: current + 1 })}>التالي</button>
    </main>
  );
}