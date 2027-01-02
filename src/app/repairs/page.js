"use client";
import { useEffect, useState } from "react";
import { transitions } from "@/services/repairStatus";
import styles from "./repairs.module.css";

const labels = {
  received: "مستلَم",
  inspecting: "قيد الفحص",
  waiting_approval: "بانتظار موافقة",
  repairing: "قيد الإصلاح",
  ready: "جاهز",
  delivered: "مسلَّم",
};

export default function RepairsPage() {
  const [repairs, setRepairs] = useState([]);
  const [customer, setCustomer] = useState("");
  const [device, setDevice] = useState("");
  const [error, setError] = useState("");

    const load = () => fetch("/api/repairs").then((r) => r.json()).then(setRepairs);
  useEffect(() => { load(); }, []);

  async function send(method, body) {
    const response = await fetch("/api/repairs", { method, body: JSON.stringify(body) });
    setError(response.ok ? "" : (await response.json()).message);
    if (response.ok) load();
    return response.ok;
  }

  async function addRepair(e) {
    e.preventDefault();
    if (await send("POST", { customer, device })) {
      setCustomer("");
      setDevice("");
    }
  }

  const move = (id, status) => send("PATCH", { id, status });

  return (
    <main dir="rtl" className={styles.page}>
      <h1>الصيانة</h1>
      <form onSubmit={addRepair}>
        <input placeholder="اسم الزبون" value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <input placeholder="الجهاز" value={device} onChange={(e) => setDevice(e.target.value)} />
        <button>استقبال الجهاز</button>
      </form>
      <p>{error}</p>
      {repairs.map((r) => (
        <div key={r.id} className={styles.card}>
          <p>{r.customer} - {r.device}: <strong>{labels[r.status]}</strong></p>
          {transitions[r.status].map((next) => (
            <button key={next} onClick={() => move(r.id, next)}>{labels[next]}</button>
          ))}
        </div>
      ))}
    </main>
  );
}