import { useState } from "react";
import { useApp } from "../context/AppContext";
import { rub } from "../logic";

export default function ProfilePage() {
  const { me, users, setUsers, orders, notify } = useApp();
  const [f, setF] = useState({ name: me.name, email: me.email, company: me.company || "", phone: me.phone || "", about: me.about || "", password: "" });
  const [err, setErr] = useState("");
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const mine = orders.filter(o => o.userId === me.id);
  const done = mine.filter(o => o.status === "Доставлена");
  const submit = e => {
    e.preventDefault();
    const email = f.email.trim().toLowerCase();
    if (users.some(u => u.email === email && u.id !== me.id)) return setErr("Этот email уже занят");
    if (f.password && f.password.length < 6) return setErr("Пароль — минимум 6 символов");
    setUsers(users.map(u => (u.id === me.id ? { ...u, name: f.name.trim(), email, company: f.company, phone: f.phone, about: f.about, password: f.password || u.password } : u)));
    setErr(""); setF({ ...f, password: "" }); notify("Профиль сохранён");
  };
  return (
    <div className="two">
      <div className="panel">
        <h1>{me.name}</h1>
        <p className="muted">{me.company || "Частное лицо"} · {me.email}</p>
        <div className="stats">
          <div className="stat"><span className="muted">Заявок</span><b>{mine.length}</b></div>
          <div className="stat"><span className="muted">Доставлено</span><b>{done.length}</b></div>
          <div className="stat"><span className="muted">Оплачено</span><b>{rub(done.reduce((s, o) => s + o.price, 0))}</b></div>
        </div>
      </div>
      <form onSubmit={submit}>
        <h3>Мои данные</h3>
        <label>Имя<input value={f.name} onChange={set("name")} required /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} required /></label>
        <div className="field-row"><label>Компания<input value={f.company} onChange={set("company")} /></label><label>Телефон<input value={f.phone} onChange={set("phone")} /></label></div>
        <label>О себе<textarea rows="2" value={f.about} onChange={set("about")} /></label>
        <label>Новый пароль (если хотите сменить)<input type="password" value={f.password} onChange={set("password")} /></label>
        {err && <div className="err">{err}</div>}
        <button className="p">Сохранить</button>
      </form>
    </div>
  );
}
