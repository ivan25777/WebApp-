import { useState } from "react";
import { useApp } from "../context/AppContext";
import { TYPES, STATUSES, stats, trackNumber, rub } from "../logic";

export default function AdminPage() {
  const { me, users, setUsers, tariffs, setTariffs, orders, setOrders, notify } = useApp();
  const [tab, setTab] = useState("stats");
  const blank = { name: "", type: TYPES[0], capacity: "", volume: "", base: "", perKm: "", description: "" };
  const [n, setN] = useState(blank);
  const [edit, setEdit] = useState(null);
  const st = stats(users, tariffs, orders);
  const upd = (id, p) => setUsers(users.map(u => (u.id === id ? { ...u, ...p } : u)));
  const num = k => <input type="number" min="0" step="any" value={n[k]} onChange={e => setN({ ...n, [k]: e.target.value })} required />;
  const delUser = id => {
    if (id === me.id) return notify("Себя удалить нельзя");
    if (!confirm("Удалить пользователя вместе с его заявками?")) return;
    setUsers(users.filter(u => u.id !== id));
    setOrders(orders.filter(o => o.userId !== id));
  };
  const saveTariff = e => {
    e.preventDefault();
    const t = { name: n.name.trim(), type: n.type, capacity: +n.capacity, volume: +n.volume, base: +n.base, perKm: +n.perKm, description: n.description.trim() };
    setTariffs(edit ? tariffs.map(x => (x.id === edit ? { ...x, ...t } : x)) : [...tariffs, { ...t, id: Date.now() }]);
    notify(edit ? "Тариф обновлён" : "Тариф добавлен");
    setN(blank); setEdit(null);
  };
  return (
    <>
      <h1>Диспетчерская</h1>
      <div className="row filters">
        {[["stats", "Обзор"], ["tariffs", "Тарифы"], ["orders", "Заявки"], ["users", "Пользователи"]].map(([k, t]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{t}</button>)}
      </div>
      {tab === "stats" && (
        <>
          <div className="stats">
            {[["Заявок", st.orders], ["В пути", st.inTransit], ["Выручка", rub(st.revenue)], ["Пользователей", st.users], ["Тарифов", st.tariffs]].map(([t, v]) => <div className="stat" key={t}><span className="muted">{t}</span><b>{v}</b></div>)}
          </div>
          <div className="panel"><h3>Самые востребованные тарифы</h3>
            {!st.top.length && <p className="muted">Заявок пока нет.</p>}
            {st.top.map((t, i) => <div key={t.name} className="row between top"><span>{i + 1}. {t.name}</span><b>{t.count}</b></div>)}
          </div>
        </>
      )}
      {tab === "tariffs" && (
        <div className="two">
          <form onSubmit={saveTariff}>
            <h3>{edit ? "Правка тарифа" : "Новый тариф"}</h3>
            <label>Название<input value={n.name} onChange={e => setN({ ...n, name: e.target.value })} required /></label>
            <label>Тип<select value={n.type} onChange={e => setN({ ...n, type: e.target.value })}>{TYPES.map(t => <option key={t}>{t}</option>)}</select></label>
            <div className="field-row"><label>Грузоподъёмность, т{num("capacity")}</label><label>Объём, м³{num("volume")}</label></div>
            <div className="field-row"><label>Подача, ₽{num("base")}</label><label>За километр, ₽{num("perKm")}</label></div>
            <label>Описание<textarea rows="3" value={n.description} onChange={e => setN({ ...n, description: e.target.value })} required /></label>
            <div className="row"><button className="p">{edit ? "Сохранить" : "Добавить"}</button>{edit && <button type="button" onClick={() => { setEdit(null); setN(blank); }}>Отмена</button>}</div>
          </form>
          <div>
            <h3>Все тарифы ({tariffs.length})</h3>
            {tariffs.map(t => (
              <div key={t.id} className="row between" style={{ marginBottom: 6 }}>
                <span>{t.name} <span className="muted">· {t.type}</span></span>
                <span className="row"><button className="mini" onClick={() => { setEdit(t.id); setN({ ...t, capacity: String(t.capacity), volume: String(t.volume), base: String(t.base), perKm: String(t.perKm) }); }}>Править</button><button className="mini" onClick={() => setTariffs(tariffs.filter(x => x.id !== t.id))}>✕</button></span>
              </div>
            ))}
          </div>
        </div>
      )}
      {tab === "orders" && (
        <div className="panel scroll"><table>
          <thead><tr><th>Номер</th><th>Клиент</th><th>Маршрут</th><th>Цена</th><th>Статус</th></tr></thead>
          <tbody>{[...orders].sort((a, b) => b.id - a.id).map(o => (
            <tr key={o.id}>
              <td>{trackNumber(o)}</td><td>{users.find(u => u.id === o.userId)?.name}</td><td>{o.from} → {o.to}</td><td>{rub(o.price)}</td>
              <td><select value={o.status} onChange={e => setOrders(orders.map(x => (x.id === o.id ? { ...x, status: e.target.value } : x)))}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></td>
            </tr>
          ))}</tbody>
        </table>{!orders.length && <p className="muted">Заявок нет.</p>}</div>
      )}
      {tab === "users" && (
        <div className="panel scroll"><table>
          <thead><tr><th>Имя</th><th>Email</th><th>Роль</th><th></th></tr></thead>
          <tbody>{users.map(u => (
            <tr key={u.id}>
              <td><input value={u.name} onChange={e => upd(u.id, { name: e.target.value })} /></td>
              <td><input value={u.email} onChange={e => upd(u.id, { email: e.target.value })} /></td>
              <td><select value={u.role} onChange={e => upd(u.id, { role: e.target.value })}><option value="user">клиент</option><option value="admin">диспетчер</option></select></td>
              <td><button className="danger" onClick={() => delUser(u.id)}>Удалить</button></td>
            </tr>
          ))}</tbody>
        </table></div>
      )}
    </>
  );
}
