import { useState } from "react";
import { useApp } from "../context/AppContext";
import Timeline from "../components/Timeline";
import { findByTrack, trackNumber, rub } from "../logic";

export default function TrackPage() {
  const { orders, tariffs } = useApp();
  const [code, setCode] = useState("");
  const [res, setRes] = useState(null);
  const submit = e => { e.preventDefault(); setRes(code.trim() ? findByTrack(orders, code) || "none" : null); };
  const t = res && res !== "none" ? tariffs.find(x => x.id === res.tariffId) : null;
  return (
    <div className="two">
      <div>
        <h1>Где мой груз?</h1>
        <p className="muted">Введите номер из заявки, например TR-100001. Войти в аккаунт для этого не нужно.</p>
        <form onSubmit={submit}>
          <label>Номер отправления<input value={code} onChange={e => setCode(e.target.value)} placeholder="TR-100001" /></label>
          <button className="p">Найти</button>
        </form>
      </div>
      <div>
        {res === "none" && <div className="panel"><h3>Не нашли такой номер</h3><p className="muted">Проверьте, что номер введён полностью: две буквы, дефис и шесть цифр.</p></div>}
        {res && res !== "none" && (
          <div className="panel">
            <span className="muted">{trackNumber(res)}</span>
            <h3>{res.from} → {res.to}</h3>
            <p className="muted">{t?.name} · {res.weight} т · {res.km} км · погрузка {res.date}</p>
            <Timeline status={res.status} />
            <div className="price">{rub(res.price)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
