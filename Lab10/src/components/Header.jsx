import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext";

const ICONS = {"tariffs": "M3 7h11v9H3zM14 10h4l3 3v3h-7zM7 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z", "track": "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3", "orders": "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8", "profile": "M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0", "login": "M10 17l5-5-5-5M15 12H3M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4", "register": "M12 5v14M5 12h14", "admin": "M4 6h16M4 12h16M4 18h16"};
const TABS = {"guest": [["tariffs", "Тарифы"], ["track", "Отследить"], ["login", "Войти"], ["register", "Регистрация"]], "user": [["tariffs", "Тарифы"], ["track", "Отследить"], ["orders", "Мои перевозки"], ["profile", "Профиль"]], "admin": [["admin", "Диспетчерская"]]};
const Icon = ({ name }) => (
  <svg className="ico" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICONS[name] || ICONS.profile} /></svg>
);

export default function Header() {
  const { me, logout, cartCount = 0 } = useApp();
  const tabs = !me ? TABS.guest : me.role === "admin" ? [...TABS.user, ...TABS.admin] : TABS.user;
  const mark = k => (k === "cart" && cartCount > 0 ? <i className="bdg">{cartCount}</i> : null);
  return (
    <>
      <header>
        <div className="bar">
          <div className="logo"><span className="plate" />Трасса</div>
          <nav className="top-nav">
            {tabs.map(([k, t]) => <NavLink key={k} to={"/" + k} className={({ isActive }) => "btn" + (isActive ? " on" : "")}>{t}{mark(k)}</NavLink>)}
            {me && <button onClick={logout}>Выйти</button>}
          </nav>
          {me && <button className="mini logout-m" onClick={logout}>Выйти</button>}
        </div>
      </header>
      <nav className="tabbar" aria-label="Основное меню">
        {tabs.map(([k, t]) => (
          <NavLink key={k} to={"/" + k} className={({ isActive }) => "tab" + (isActive ? " active" : "")}>
            <Icon name={k} /><span>{t === "Регистрация" ? "Создать" : t}</span>{mark(k)}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
