import { useState } from "react";
import { useApp, useGo } from "../context/AppContext";
import { CITIES, TYPES, filterTariffs, distanceKm, calcPrice, canCarry, estimateDays, today, rub } from "../logic";

export default function TariffsPage() {
  const { tariffs, me, createOrder } = useApp();
  const go = useGo();
  const [f, setF] = useState({ q: "", type: "Все", sort: "" });
  const [sel, setSel] = useState(null);
  const [form, setForm] = useState({ from: "Красноярск", to: "Новосибирск", weight: "1", date: today() });
  const [err, setErr] = useState("");
  const list = filterTariffs(tariffs, f);
  const km = sel ? distanceKm(form.from, form.to) : 0;
  const weight = Number(form.weight);
  const ok = sel && km > 0 && canCarry(sel, weight);
  const open = t => { setSel(t); setErr(""); setForm({ ...form, weight: String(Math.min(1, t.capacity)) }); };
  const submit = () => {
    if (form.from === form.to) return setErr("Выберите разные города отправления и доставки");
    if (!canCarry(sel, weight)) return setErr("Вес должен быть больше 0 и не больше " + sel.capacity + " т");
    if (form.date < today()) return setErr("Дата не может быть в прошлом");
    if (createOrder({ tariffId: sel.id, from: form.from, to: form.to, km, weight, date: form.date, price: calcPrice(sel, km, weight) })) setSel(null);
  };
  return (
    <>
      <section className="hero">
        <div>
          <h1>Перевезём всё — от коробки до фуры</h1>
          <p>Выберите машину, укажите маршрут и вес — стоимость посчитается сразу. Статус груза можно смотреть по номеру, без звонков диспетчеру.</p>
          <input className="hero-search" placeholder="Найти тариф, например «рефрижератор»" value={f.q} onChange={e => setF({ ...f, q: e.target.value })} />
          <div className="row">
            {!me && <button className="p" onClick={() => go("register")}>Оформить перевозку</button>}
            <button onClick={() => go("track")}>Отследить груз</button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true" />
      </section>
      <h2>Тарифы</h2>
      <div className="row filters">
        {["Все", ...TYPES].map(t => <button key={t} className={"chip" + (f.type === t ? " on" : "")} onClick={() => setF({ ...f, type: t })}>{t}</button>)}
      </div>
      <div className="row filters">
        <select value={f.sort} onChange={e => setF({ ...f, sort: e.target.value })}>
          <option value="">Как в каталоге</option><option value="base">Сначала дешёвые</option><option value="perKm">Дешевле за километр</option><option value="capacity">Грузоподъёмнее</option>
        </select>
        <span className="muted">Найдено: {list.length}</span>
      </div>
      <div className="grid">
        {list.map(t => (
          <div className="card click" key={t.id} onClick={() => open(t)}>
            <span className={"tag type-" + t.type.split(" ")[0]}>{t.type}</span>
            <h3>{t.name}</h3>
            <p className="muted">{t.capacity} т · {t.volume} м³</p>
            <div className="price">от {rub(t.base)}</div>
            <div className="muted">{t.perKm} ₽ за километр</div>
          </div>
        ))}
      </div>
      {!list.length && <p className="muted">Такого тарифа нет. Попробуйте изменить запрос.</p>}
      {sel && (
        <div className="modal" onClick={() => setSel(null)}>
          <div className="dialog" onClick={e => e.stopPropagation()}>
            <h2>{sel.name}</h2>
            <p className="muted">{sel.description} Грузоподъёмность {sel.capacity} т, объём {sel.volume} м³.</p>
            <h3>Рассчитать перевозку</h3>
            <div className="field-row">
              <label>Откуда<select value={form.from} onChange={e => setForm({ ...form, from: e.target.value })}>{CITIES.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
              <label>Куда<select value={form.to} onChange={e => setForm({ ...form, to: e.target.value })}>{CITIES.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
            </div>
            <div className="field-row">
              <label>Вес груза, т<input type="number" step="0.1" min="0" value={form.weight} onChange={e => setForm({ ...form, weight: e.target.value })} /></label>
              <label>Дата погрузки<input type="date" min={today()} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} /></label>
            </div>
            <div className="calc">
              {ok ? <><div className="muted">{km} км · в пути около {estimateDays(km)} дн.</div><b>{rub(calcPrice(sel, km, weight))}</b></> : <span className="muted">Укажите разные города и вес до {sel.capacity} т</span>}
            </div>
            {err && <div className="err">{err}</div>}
            <div className="row">
              <button className="p" onClick={submit}>Оформить заявку</button>
              <button onClick={() => setSel(null)}>Закрыть</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
