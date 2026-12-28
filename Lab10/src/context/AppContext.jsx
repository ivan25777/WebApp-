import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { load, save } from "../storage";
import { USERS, TARIFFS, ORDERS } from "../data/seed";
import { trackNumber } from "../logic";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);
export const useGo = () => {
  const navigate = useNavigate();
  return p => { navigate("/" + p); window.scrollTo(0, 0); };
};

export function AppProvider({ children }) {
  const go = useGo();
  const [users, setU] = useState(() => {
    const stored = load("ts_users", USERS);
    const updated = stored.map(user =>
      USERS.find(demo => demo.id === user.id) || user
    );
    save("ts_users", updated);
    return updated;
  });
  const [tariffs, setT] = useState(() => load("ts_tariffs", TARIFFS));
  const [orders, setO] = useState(() => load("ts_orders", ORDERS));
  const [meId, setMeId] = useState(() => load("ts_session", null));
  const [toast, setToast] = useState("");
  const setUsers = v => { setU(v); save("ts_users", v); };
  const setTariffs = v => { setT(v); save("ts_tariffs", v); };
  const setOrders = v => { setO(v); save("ts_orders", v); };
  const me = users.find(u => u.id === meId) || null;
  const notify = m => { setToast(m); setTimeout(() => setToast(""), 2800); };
  const login = u => { setMeId(u.id); save("ts_session", u.id); notify("Здравствуйте, " + u.name.split(" ")[0] + "!"); go("tariffs"); };
  const logout = () => { setMeId(null); save("ts_session", null); go("tariffs"); };
  const createOrder = data => {
    if (!me) { notify("Войдите, чтобы оформить заявку"); go("login"); return false; }
    const order = { id: Date.now(), userId: me.id, status: "Новая", ...data };
    setOrders([...orders, order]);
    notify("Заявка принята. Номер для отслеживания: " + trackNumber(order));
    return true;
  };
  const cancelOrder = id => { setOrders(orders.map(o => (o.id === id ? { ...o, status: "Отменена" } : o))); notify("Заявка отменена"); };
  return (
    <Ctx.Provider value={{ users, setUsers, tariffs, setTariffs, orders, setOrders, me, toast, notify, login, logout, createOrder, cancelOrder }}>
      {children}
    </Ctx.Provider>
  );
}
