# dEnergy card — Deye Station Card for Home Assistant

Lovelace-картка «Станція» для інверторів Deye, як сторінка станції в
DeyeCloud, у темному оформленні:

- **потік енергії:** сонце з напругою й струмом рядків, мережа з фазами,
  батарея з температурою, дім під інвертором і споживачі від мережі;
- **статус:** зв'язок і відключення мережі за добу;
- **підсумок:** виробництво сьогодні проти прогнозу, комірки батареї з дельтою
  й циклами, погода;
- **кільця самоспоживання** за місяць, рік або весь час;
- **профіль потужності** за добу;
- **історія генерування та використання**;
- **статистика відключень** за тиждень або місяць;
- **вікно попереджень інвертора**.

Залежностей немає: це звичайний JavaScript, без бібліотек і зовнішніх
запитів, з даними лише з Home Assistant через websocket.

![Потік енергії, виробництво з прогнозом, комірки батареї](docs/images/flow-summary.jpg)

![Профіль потужності та історія генерування і використання](docs/images/charts.jpg)

## Встановлення

### Через HACS

1. **HACS → ⋮ → Власні репозиторії**: `https://github.com/Moxnatiy/hass-dEnergy-card`, тип **Dashboard**.
2. Знайдіть **dEnergy card** і встановіть. HACS сам додасть ресурс.
3. Перезавантажте сторінку і додайте картку **Deye Station Card**.

### Вручну

1. Скопіюйте `dist/deye-station-card.js` у `<config>/www/`.
2. Додайте ресурс: **Налаштування → Інформаційні панелі → ⋮ → Ресурси → Додати ресурс**.
   - URL: `/local/deye-station-card.js?v=1.0.0`
   - тип: **JavaScript-модуль**
3. Перезавантажте сторінку і додайте картку **Deye Station Card**.

### Оновлення і кеш браузера

Браузер кешує файл картки, тож після оновлення має завантажитися нова адреса:

- **HACS** робить це сам: при кожному оновленні він дописує до адреси ресурсу
  мітку версії (`?hacstag=…`).
- **Вручну:** замініть файл у `www/` і поставте в URL ресурсу нову версію,
  наприклад `?v=1.0.1`.

Версію, що працює, картка пише в консоль браузера: `deye-station-card 1.0.0`.
Якщо на сторінці вже є інша версія (стара копія з кешу або ресурс доданий двічі),
картка попередить про це в консолі.

## Налаштування

Усе налаштовується у візуальному редакторі картки: кожна сутність вибирається
стандартним пікером Home Assistant (живі значення згруповані: сонце, мережа,
батарея, дім і споживачі, інвертор, виробництво й погода), а лінії профілю і
стовпчики історії можна додавати, переставляти й прибирати.

Для інтеграції Solarman (сутності `sensor.inverter_*`) достатньо:

```yaml
type: custom:deye-station-card
```

Повний вигляд, усі значення за замовчуванням:

```yaml
type: custom:deye-station-card
title: ""                 # назва станції над статусом
capacity: ""              # напр. 6kWp, поруч зі статусом
settings_path: ""         # куди веде клік по інвертору, напр. /energy
invert_battery: false     # true: сенсор батареї показує «+» заряд, «−» розряд
invert_grid: false        # true: сенсор мережі показує «+» віддачу, «−» купівлю

entities:                 # живі значення, Вт; "" вимикає значення
  pv: sensor.inverter_pv_power
  pv1_voltage: sensor.inverter_pv1_voltage    # біля kW сонця: V і A кожного рядка
  pv1_current: sensor.inverter_pv1_current
  pv2_voltage: sensor.inverter_pv2_voltage
  pv2_current: sensor.inverter_pv2_current
  grid: sensor.inverter_grid_power            # + купівля; з фазами — сума L1+L2+L3
  grid_voltage: sensor.inverter_grid_voltage  # біля kW мережі
  grid_l1: sensor.inverter_grid_l1_power      # під мережею: Вт і V по фазах
  grid_l1_voltage: sensor.inverter_grid_l1_voltage
  grid_l2: sensor.inverter_grid_l2_power
  grid_l2_voltage: sensor.inverter_grid_l2_voltage
  grid_l3: sensor.inverter_grid_l3_power
  grid_l3_voltage: sensor.inverter_grid_l3_voltage
  grid_connected: binary_sensor.inverter_grid # on = мережа є; без нього — за напругою фаз
  battery: sensor.inverter_battery_power      # + розряд, − заряд
  battery_soc: sensor.inverter_battery        # % в іконці батареї
  battery_temperature: sensor.inverter_battery_temperature  # над батареєю
  inverter_temperature: sensor.inverter_temperature         # праворуч від інвертора
  inverter_temperature_2: ""                                # друга, над інвертором
  battery_voltage: sensor.inverter_battery_voltage  # біля kW батареї
  battery_current: sensor.inverter_battery_current
  home: sensor.inverter_load_ups_power        # дім під інвертором: вихід Load
  home_voltage: sensor.inverter_load_voltage  # біля kW дому
  home_current: sensor.inverter_load_current
  load: sensor.inverter_load_power            # усе споживання: дім + від мережі
  grid_load: []                               # споживачі від мережі (гілка від мережі):
                                              # одна або кілька сутностей, сума; [] = load − home
  today_production: sensor.inverter_today_production
  production_forecast: ""                     # прогноз на сьогодні; "" = Forecast.Solar
                                              # або Solcast, якщо є
  connection: binary_sensor.inverter_connection  # без нього — чи надходять дані інвертора
  fault: sensor.inverter_device_fault
  alarm: sensor.inverter_device_alarm
  weather: ""                                 # "" = перша сутність weather.*

energy:                   # лічильники кВт·год (total_increasing)
  production: sensor.inverter_total_production
  battery_discharge: sensor.inverter_total_battery_discharge
  grid_import: sensor.inverter_total_energy_import
  consumption: sensor.inverter_total_load_consumption
  battery_charge: sensor.inverter_total_battery_charge
  grid_export: sensor.inverter_total_energy_export

battery_cells:            # блок «Батарея» в підсумку: комірки з BMS
  cells: []               # [] = знайти самій (…cell_voltage_1, …cell_2_voltage тощо)
  delta: ""               # "" = сенсор поруч або max − min комірок
  cycles: ""              # "" = сенсор циклів поруч, якщо є

outage:
  entity: ""              # "" = «Мережа є», а без нього напруга фаз (від 100 V)
  min_minutes: 2          # коротші перерви не рахуються
  button_text: ""         # див. «Кнопка статистики на дашборді»

# Необов'язково. Без списків профіль малює потужності з entities,
# а історія — лічильники з energy.
profile:
  - entity: sensor.inverter_pv_power
    name: Сонце           # без name: назва за замовчуванням або сутності
    color: "#FFC225"
    unit: kW              # kW або % (права вісь)
history:
  - entity: sensor.inverter_total_production
    color: "#3BCE76"
    direction: up         # up: джерело, вгору; down: споживач, вниз
```

### Старий формат

Конфігурація однофайлової картки (`e:` з ключами `gridOn`, `totGen` тощо,
серії масивами `[назва, сутність, колір, одиниця або знак]`) і далі працює:
вона перетворюється під час завантаження. Редактор зберігає її вже в новому
форматі. Що змінилося:

- `tabs` прибрано, вони були вимкнені за замовчуванням;
- `ups` (порт Load) тепер `home`: дім стоїть під інвертором, а справа внизу —
  споживачі від мережі;
- `pv1`, `pv2`, `gen`, `inv` прибрано, бо картка їх не показувала;
- `updated` прибрано разом із рядками «Останнє оновлення» й «Онлайн-інвертор»,
  а також експорт графіків у CSV;
- `outage.days` прибрано, бо не використовувався;
- клік по інвертору вів на сторінку налаштувань одного конкретного дашборда,
  тепер він вимкнений, доки не задано `settings_path`;
- погода за замовчуванням не `weather.dom`, а перша сутність `weather.*`;
- кнопку «Статистика» в Markdown-картці увімкне `outage.button_text: Статистика`.
  Статистику відключень тепер відкриває і клік по рядку «Без мережі» в самій
  картці.

Дати вибираються пікерами Home Assistant за кнопками в стилі картки: день
профілю — календарем HA (діалог `ha-date-input`), місяць і рік у кільцях та
історії — меню HA (`ha-dropdown`). Картка підвантажує їх сама. Якщо їх
немає, лишаються звичайні поля браузера.

## Що потрібно в Home Assistant

- **Recorder і history:** профіль і відключення беруться з історії станів,
  графік історії й кільця — з довгострокової статистики.
- **Лічильники енергії** в кВт·год зі `state_class: total_increasing`.
- **Відсутня сутність** не ламає картку: блок показує `--`, а серія не малюється.
- **Клік по значенню** в потоці чи підсумку відкриває вікно цієї сутності в HA.
- **Розкладка:** на широкому екрані потік енергії (більший) і підсумок в одному
  рядку, далі історія, далі профіль потужності й коефіцієнт самоспоживання;
  у вузькій колонці чи на телефоні блоки йдуть один під одним.
  Напруга й струм рядків PV, фази мережі й напруга батареї з'являються лише
  для сутностей, які є. Без сутності дому (`home: ""` або сенсора немає) дім
  показує все споживання, а плитки «Споживачі від мережі» немає.

## Для інших карток і кнопок

- `openWarnings()` на елементі картки відкриває попередження інвертора.
- `openOutageStats()` відкриває статистику відключень.
- Атрибути `data-warn` (`1` або `0`) і `data-warn-count`.
- Подія `deye-warn-state` на `window` з `detail: { bad, count }`.

### Кнопка статистики на дашборді

Якщо задано `outage.button_text`, `<span>` з цим текстом у Markdown-картці
відкриває статистику відключень і отримує вигляд кнопки.

## Розробка

Код лежить у `src/` у вигляді ES-модулів, розкладених так:

| Тека | Що там |
| --- | --- |
| `card.js` | Елемент картки: конфігурація, живі значення, завантаження даних |
| `config.js` | Значення за замовчуванням і перетворення старого формату |
| `panels/` | Шапка, потік, підсумок, кільця, профіль, історія, перемикач періоду |
| `data/` | Історія станів, статистика, відключення: чисті функції і запити |
| `dialogs/` | Вікна попереджень і статистики відключень |
| `editor/` | Візуальний редактор |
| `translations/` | Тексти українською та англійською, за мовою HA |

`tools/build.mjs` збирає `src/` в один файл `dist/deye-station-card.js` і
мініфікує його: JavaScript через esbuild, стилі — сам. esbuild потрібен лише для
збірки (`npm ci`), картка ні від чого не залежить.

```bash
npm ci
node tools/build.mjs
node --test tests/*.test.mjs
```

### Випуск версії

1. Підніміть версію в `package.json` і `src/version.js` (тест перевіряє, що вони однакові).
2. `node tools/build.mjs`, тести, коміт, push.
3. Створіть реліз з тегом `vX.Y.Z`. GitHub Actions перевірить, що тег збігається
   з версією, і прикріпить `deye-station-card.js` до релізу. HACS запропонує оновлення.

### Демо-інвертор

`tools/dev/deye_demo.yaml` — пакет для тестового Home Assistant з тими самими
`entity_id`, що дає Solarman. Потужності в ньому залежать від часу доби, а
мережу можна «вимкнути» через `input_boolean.deye_demo_grid`.

Щоб графіки показували місяці й роки, `tools/dev/demo-stats.mjs` створює
минулу статистику для імпорту через `recorder/import_statistics`. Підсумки,
які він виводить, — це початкові значення лічильників у пакеті.
