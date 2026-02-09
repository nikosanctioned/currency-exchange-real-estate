export type Property = {
  id: string;
  name: string;
  location: string;
  areaSqm: number;
  priceThb: number;
  tag: string;
};

export const properties: Property[] = [
  {
    id: "phu-1",
    name: "Вилла «Солнечный Берег»",
    location: "Пхукет, Бангтао",
    areaSqm: 240,
    priceThb: 18500000,
    tag: "Панорамный вид на океан",
  },
  {
    id: "sam-2",
    name: "Резиденция «Тропический Сад»",
    location: "Самуи, Чавенг Ной",
    areaSqm: 180,
    priceThb: 12400000,
    tag: "Закрытый комплекс",
  },
  {
    id: "bkk-3",
    name: "Апартаменты «Скайлайн 29»",
    location: "Бангкок, Сатхорн",
    areaSqm: 95,
    priceThb: 6900000,
    tag: "До BTS — 6 минут",
  },
  {
    id: "phu-4",
    name: "Таунхаус «Лазурный Ветер»",
    location: "Пхукет, Ката",
    areaSqm: 120,
    priceThb: 8400000,
    tag: "Собственная терраса",
  },
  {
    id: "hua-5",
    name: "Дом «Морская Лагуна»",
    location: "Хуа Хин, Као Такиаб",
    areaSqm: 210,
    priceThb: 15200000,
    tag: "Пляж в 400 метрах",
  },
  {
    id: "chi-6",
    name: "Лофт «Северная Тишина»",
    location: "Чиангмай, Нимман",
    areaSqm: 78,
    priceThb: 5100000,
    tag: "Стильный квартал",
  },
  {
    id: "pat-7",
    name: "Пентхаус «Сиамский Рассвет»",
    location: "Паттайя, Пратамнак",
    areaSqm: 160,
    priceThb: 13200000,
    tag: "Вид на залив",
  },
  {
    id: "krb-8",
    name: "Вилла «Скалы Краби»",
    location: "Краби, Ао Нанг",
    areaSqm: 260,
    priceThb: 21400000,
    tag: "Инфинити-бассейн",
  },
];
