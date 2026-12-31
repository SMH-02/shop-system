"use client";
import { useState } from "react";
import { changeStatus, transitions } from "@/services/repairStatus";
import styles from "./repairs.module.css";

const labels = {
  received: "مستلَم",
  inspecting: "قيد الفحص",
  waiting_approval: "بانتظار موافقة",
  repairing: "قيد الإصلاح",
  ready: "جاهز",
  delivered: "مسلَّم",
};
const user = { role: "staff" }; // مؤقت لحد تسجيل الدخول

export default function RepairsPage() {
  const [repairs, setRepairs] = useState([]);
  const [customer, setCustomer] = useState("");
  const [device, setDevice] = useState("");
  const [error, setError] = useState("");

  function addRepair(e) {
    e.preventDefault();
    if (!customer.trim() || !device.trim()) return setError("اكتب اسم الزبون والجهاز");
    setRepairs([...repairs, { id: Date.now(), customer, device, status: "received" }]);
    setCustomer("");
    setDevice("");
    setError("");
  }

  function move(id, status) {
    setRepairs(repairs.map((r) => (r.id === id ? changeStatus(r, status, user) : r)));
  }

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