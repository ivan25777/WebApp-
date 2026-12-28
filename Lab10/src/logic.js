export const CITIES = [
  { name: "Красноярск", lat: 56.01, lon: 92.85 }, { name: "Новосибирск", lat: 55.03, lon: 82.92 }, { name: "Москва", lat: 55.75, lon: 37.62 },
  { name: "Санкт-Петербург", lat: 59.93, lon: 30.34 }, { name: "Екатеринбург", lat: 56.84, lon: 60.61 }, { name: "Казань", lat: 55.79, lon: 49.12 },
  { name: "Иркутск", lat: 52.29, lon: 104.28 }, { name: "Омск", lat: 54.99, lon: 73.37 }, { name: "Томск", lat: 56.48, lon: 84.95 },
  { name: "Кемерово", lat: 55.35, lon: 86.09 }, { name: "Владивосток", lat: 43.12, lon: 131.89 }, { name: "Челябинск", lat: 55.16, lon: 61.4 },
];
export const TYPES = ["Малотоннажный", "Среднетоннажный", "Магистральный", "Температурный", "Сборные грузы"];
export const STATUSES = ["Новая", "Подтверждена", "В пути", "Доставлена", "Отменена"];
export const FLOW = STATUSES.slice(0, 4);
export const today = () => new Date().toISOString().slice(0, 10);

const rad = d => (d * Math.PI) / 180;
export const distanceKm = (from, to) => {
  const A = CITIES.find(c => c.name === from), B = CITIES.find(c => c.name === to);
  if (!A || !B || from === to) return 0;
  const dLat = rad(B.lat - A.lat), dLon = rad(B.lon - A.lon);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(A.lat)) * Math.cos(rad(B.lat)) * Math.sin(dLon / 2) ** 2;
  return Math.round((2 * 6371 * Math.asin(Math.sqrt(h)) * 1.25) / 10) * 10;
};
export const canCarry = (t, weight) => weight > 0 && weight <= t.capacity;
export const calcPrice = (t, km, weight) => Math.round(t.base + km * t.perKm * (0.8 + 0.2 * Math.min(1, weight / t.capacity)));
export const estimateDays = km => Math.max(1, Math.ceil(km / 700));
export const trackNumber = o => "TR-" + String(o.id).padStart(6, "0").slice(-6);
export const findByTrack = (orders, code) => orders.find(o => trackNumber(o) === code.trim().toUpperCase());
export const statusStep = s => FLOW.indexOf(s);
export const rub = n => Number(n).toLocaleString("ru-RU") + " ₽";

export const filterTariffs = (list, { q = "", type = "Все", sort = "" } = {}) => {
  const s = q.trim().toLowerCase();
  const r = list.filter(t => (type === "Все" || t.type === type) && (t.name + " " + t.description).toLowerCase().includes(s));
  const by = { base: (a, b) => a.base - b.base, perKm: (a, b) => a.perKm - b.perKm, capacity: (a, b) => b.capacity - a.capacity };
  return by[sort] ? [...r].sort(by[sort]) : r;
};

export const stats = (users, tariffs, orders) => {
  const count = {};
  orders.filter(o => o.status !== "Отменена").forEach(o => { count[o.tariffId] = (count[o.tariffId] || 0) + 1; });
  const top = Object.entries(count).map(([id, n]) => ({ name: tariffs.find(t => t.id === Number(id))?.name, count: n })).filter(x => x.name).sort((a, b) => b.count - a.count).slice(0, 3);
  return {
    users: users.length, tariffs: tariffs.length, orders: orders.length,
    inTransit: orders.filter(o => o.status === "В пути").length,
    revenue: orders.filter(o => o.status === "Доставлена").reduce((s, o) => s + o.price, 0), top,
  };
};
