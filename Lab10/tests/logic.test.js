import { distanceKm, calcPrice, canCarry, estimateDays, trackNumber, findByTrack, statusStep, filterTariffs, stats } from "../src/logic";

const tariffs = [
  { id: 1, name: "Газель", type: "Малотоннажный", capacity: 1.5, volume: 9, base: 1500, perKm: 28, description: "город" },
  { id: 2, name: "Фура", type: "Магистральный", capacity: 20, volume: 82, base: 9000, perKm: 55, description: "межгород" },
];
const orders = [
  { id: 100001, userId: 2, tariffId: 1, status: "Доставлена", price: 5000 },
  { id: 100002, userId: 2, tariffId: 1, status: "В пути", price: 7000 },
  { id: 100003, userId: 3, tariffId: 2, status: "Отменена", price: 9000 },
];

test("расстояние между городами", () => {
  expect(distanceKm("Красноярск", "Красноярск")).toBe(0);
  const km = distanceKm("Красноярск", "Новосибирск");
  expect(km).toBeGreaterThan(700); expect(km).toBeLessThan(900);
});
test("цена при полной загрузке", () => expect(calcPrice(tariffs[0], 100, 1.5)).toBe(1500 + 100 * 28));
test("цена при неполной загрузке ниже", () => expect(calcPrice(tariffs[0], 100, 0.3)).toBeLessThan(calcPrice(tariffs[0], 100, 1.5)));
test("ограничение по грузоподъёмности", () => { expect(canCarry(tariffs[0], 1.5)).toBe(true); expect(canCarry(tariffs[0], 2)).toBe(false); expect(canCarry(tariffs[0], 0)).toBe(false); });
test("срок перевозки в днях", () => { expect(estimateDays(100)).toBe(1); expect(estimateDays(1400)).toBe(2); expect(estimateDays(1401)).toBe(3); });
test("номер отправления", () => expect(trackNumber({ id: 42 })).toBe("TR-000042"));
test("поиск заявки по номеру без учёта регистра", () => expect(findByTrack(orders, " tr-100002 ").id).toBe(100002));
test("шаг статуса", () => { expect(statusStep("Новая")).toBe(0); expect(statusStep("Доставлена")).toBe(3); expect(statusStep("Отменена")).toBe(-1); });
test("фильтр и сортировка тарифов", () => {
  expect(filterTariffs(tariffs, { type: "Магистральный" })).toHaveLength(1);
  expect(filterTariffs(tariffs, { q: "ГОРОД" })[0].id).toBe(1);
  expect(filterTariffs(tariffs, { sort: "capacity" })[0].id).toBe(2);
});
test("статистика без отменённых заявок", () => {
  const s = stats([{}, {}], tariffs, orders);
  expect(s).toMatchObject({ users: 2, tariffs: 2, orders: 3, inTransit: 1, revenue: 5000 });
  expect(s.top[0]).toEqual({ name: "Газель", count: 2 });
});
