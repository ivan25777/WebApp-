import { useApp, useGo } from "../context/AppContext";
import Timeline from "../components/Timeline";
import { trackNumber, rub } from "../logic";

export default function OrdersPage() {
  const { me, orders, tariffs, cancelOrder } = useApp();
  const go = useGo();
  const mine = orders.filter(o => o.userId === me.id).sort((a, b) => b.id - a.id);
  return (
    <>
      <div className="row between"><h1>Мои перевозки</h1><button className="p" onClick={() => go("tariffs")}>Новая заявка</button></div>
      {!mine.length && <p className="muted">Заявок пока нет. Выберите тариф и рассчитайте первую перевозку.</p>}
      <div className="grid">
        {mine.map(o => (
          <div className="card" key={o.id}>
            <div className="row between"><b>{trackNumber(o)}</b><span className={"st st-" + o.status.split(" ")[0]}>{o.status}</span></div>
            <h3>{o.from} → {o.to}</h3>
            <p className="muted">{tariffs.find(t => t.id === o.tariffId)?.name} · {o.weight} т · {o.km} км · {o.date}</p>
            <Timeline status={o.status} />
            <div className="row between"><span className="price">{rub(o.price)}</span>{o.status === "Новая" && <button className="danger" onClick={() => cancelOrder(o.id)}>Отменить</button>}</div>
          </div>
        ))}
      </div>
    </>
  );
}
