// Baza produktów: wartości na 100 g (części jadalnej), orientacyjne, na podstawie tabel składu żywności.
// Kolejność pól: id, nazwa, kategoria, kcal, białko, tłuszcz, węglowodany, błonnik, mikro, [jednostka, gramy], zapas
// Mikro: A µg, C mg, D µg, E mg, B1 mg, B2 mg, B3 mg, B6 mg, B9 µg, B12 µg, Ca mg, Mg mg, K mg, Fe mg, Zn mg, Se µg
const CATS = [
  ['mieso', 'Mięso i ryby'],
  ['nabial', 'Nabiał i jajka'],
  ['warzywa', 'Warzywa i owoce'],
  ['zboza', 'Pieczywo, kasze, makarony'],
  ['puszki', 'Puszki i słoiki'],
  ['mrozonki', 'Mrożonki'],
  ['tluszcze', 'Tłuszcze, orzechy, nasiona'],
  ['dodatki', 'Sosy i dodatki'],
  ['inne', 'Inne'],
];

const MICRO = [
  ['fib', 'Błonnik', 'g', 30, 25],
  ['A', 'Witamina A', 'µg', 900, 700],
  ['C', 'Witamina C', 'mg', 90, 75],
  ['D', 'Witamina D', 'µg', 15, 15],
  ['E', 'Witamina E', 'mg', 10, 8],
  ['B1', 'Witamina B1', 'mg', 1.3, 1.1],
  ['B2', 'Witamina B2', 'mg', 1.3, 1.1],
  ['B3', 'Niacyna (B3)', 'mg', 16, 14],
  ['B6', 'Witamina B6', 'mg', 1.3, 1.3],
  ['B9', 'Foliany (B9)', 'µg', 400, 400],
  ['B12', 'Witamina B12', 'µg', 2.4, 2.4],
  ['Ca', 'Wapń', 'mg', 1000, 1000],
  ['Mg', 'Magnez', 'mg', 420, 320],
  ['K', 'Potas', 'mg', 3500, 3500],
  ['Fe', 'Żelazo', 'mg', 10, 18],
  ['Zn', 'Cynk', 'mg', 11, 8],
  ['Se', 'Selen', 'µg', 55, 55],
];

const PRODUCTS = {};
function P(id, name, cat, kcal, b, t, w, fib, micro, unit, pantry) {
  const m = { fib };
  (micro || '').trim().split(/\s+/).filter(Boolean).forEach((x, i, a) => { if (i % 2 === 0) m[x] = parseFloat(a[i + 1]); });
  PRODUCTS[id] = { id, name, cat, kcal, b, t, w, m, unit: unit || null, pantry: !!pantry };
}

// Mięso i ryby
P('kurczak', 'Filet z piersi kurczaka', 'mieso', 99, 21.5, 1.3, 0, 0, 'A 9 D .1 E .2 B1 .07 B2 .1 B3 10.4 B6 .6 B9 4 B12 .2 Ca 5 Mg 28 K 370 Fe .4 Zn .7 Se 22');
P('udko', 'Udo z kurczaka bez skóry', 'mieso', 120, 19.7, 4.3, 0, 0, 'A 20 D .1 E .2 B1 .1 B2 .2 B3 5.5 B6 .4 B9 8 B12 .5 Ca 9 Mg 23 K 240 Fe .8 Zn 1.8 Se 22');
P('indyk', 'Filet z indyka', 'mieso', 104, 23.7, 1, 0, 0, 'D .1 E .1 B1 .04 B2 .12 B3 9.9 B6 .8 B9 7 B12 .6 Ca 10 Mg 30 K 300 Fe .7 Zn 1.2 Se 30');
P('wolowina', 'Mięso mielone wołowe', 'mieso', 176, 20, 10, 0, 0, 'D .1 E .2 B1 .04 B2 .15 B3 5 B6 .4 B9 6 B12 2.2 Ca 12 Mg 20 K 320 Fe 2.2 Zn 4.8 Se 17');
P('schab', 'Schab wieprzowy', 'mieso', 143, 21, 6.5, 0, 0, 'A 2 D .5 E .2 B1 .9 B2 .2 B3 5.5 B6 .5 B9 1 B12 .6 Ca 6 Mg 24 K 360 Fe .8 Zn 1.9 Se 35');
P('szynka', 'Szynka drobiowa (wędlina)', 'mieso', 105, 17, 3, 2, 0, 'E .1 B1 .1 B2 .15 B3 6 B6 .3 B9 4 B12 .3 Ca 10 Mg 20 K 300 Fe .8 Zn 1 Se 15', ['plaster', 15]);
P('kielbasa', 'Kiełbasa', 'mieso', 300, 14, 26, 1.5, 0, 'D .4 E .3 B1 .3 B2 .15 B3 3.5 B6 .2 B9 2 B12 1 Ca 12 Mg 15 K 250 Fe 1 Zn 2 Se 12');
P('losos', 'Łosoś, filet', 'mieso', 208, 20, 13.4, 0, 0, 'A 58 D 11 E 3.5 B1 .2 B2 .15 B3 8.5 B6 .6 B9 26 B12 3.2 Ca 9 Mg 27 K 360 Fe .3 Zn .4 Se 24');
P('dorsz', 'Dorsz, filet', 'mieso', 82, 17.8, .7, 0, 0, 'A 12 C 1 D 1 E .6 B1 .08 B2 .07 B3 2 B6 .25 B9 7 B12 .9 Ca 16 Mg 32 K 410 Fe .4 Zn .5 Se 33');
P('makrela', 'Makrela wędzona', 'mieso', 300, 21, 24, 0, 0, 'A 40 D 8 E 1 B1 .1 B2 .3 B3 8 B6 .4 B9 2 B12 8 Ca 12 Mg 30 K 300 Fe 1.2 Zn .7 Se 40');

// Nabiał i jajka
P('jajko', 'Jajko', 'nabial', 143, 12.6, 9.5, .7, 0, 'A 160 D 2 E 1 B1 .04 B2 .46 B3 .1 B6 .17 B9 47 B12 .9 Ca 56 Mg 12 K 138 Fe 1.75 Zn 1.3 Se 31', ['szt.', 55]);
P('skyr', 'Skyr naturalny', 'nabial', 63, 11, .2, 4, 0, 'A 5 B1 .03 B2 .2 B3 .1 B6 .05 B9 7 B12 .5 Ca 120 Mg 12 K 150 Zn .5 Se 3', ['kubek', 150]);
P('jogurt', 'Jogurt naturalny 2%', 'nabial', 60, 4.3, 2, 6.2, 0, 'A 20 C .5 B1 .04 B2 .2 B3 .1 B6 .05 B9 10 B12 .4 Ca 150 Mg 15 K 200 Fe .1 Zn .6 Se 3', ['kubek', 180]);
P('grecki', 'Jogurt grecki', 'nabial', 120, 4, 10, 4, 0, 'A 80 B2 .2 B12 .4 Ca 120 Mg 11 K 150 Zn .5 Se 3', ['kubek', 400]);
P('twarog', 'Twaróg chudy', 'nabial', 99, 19.8, .5, 3.5, 0, 'A 3 B1 .03 B2 .25 B3 .1 B6 .05 B9 12 B12 .5 Ca 90 Mg 10 K 120 Fe .2 Zn .5 Se 10', ['kostka', 250]);
P('twarogpt', 'Twaróg półtłusty', 'nabial', 133, 18.7, 4.7, 3.7, 0, 'A 40 B2 .25 B9 12 B12 .5 Ca 95 Mg 10 K 120 Fe .2 Zn .5 Se 10', ['kostka', 250]);
P('wiejski', 'Serek wiejski', 'nabial', 97, 11, 5, 2, 0, 'A 40 B2 .16 B12 .4 Ca 80 Mg 8 K 100 Zn .4 Se 9', ['opak.', 200]);
P('mleko', 'Mleko 2%', 'nabial', 51, 3.4, 2, 4.9, 0, 'A 28 C 1 D .05 B1 .04 B2 .17 B3 .1 B6 .04 B9 5 B12 .4 Ca 120 Mg 11 K 150 Zn .4 Se 2', ['l', 1000]);
P('ser', 'Ser żółty (gouda)', 'nabial', 356, 25, 27, 2, 0, 'A 165 D .5 E .2 B2 .33 B6 .08 B9 21 B12 1.5 Ca 700 Mg 29 K 120 Fe .2 Zn 3.9 Se 14', ['plaster', 20]);
P('mozzarella', 'Mozzarella light', 'nabial', 165, 20, 9, 1.5, 0, 'A 100 B2 .2 B12 .7 Ca 500 Mg 20 K 80 Zn 2.5 Se 15', ['opak.', 125]);
P('feta', 'Ser feta', 'nabial', 264, 14, 21, 4, 0, 'A 125 B2 .8 B6 .4 B9 32 B12 1.7 Ca 490 Mg 19 K 62 Fe .6 Zn 2.9 Se 15', ['opak.', 200]);
P('maslo', 'Masło', 'nabial', 735, .7, 81, .7, 0, 'A 680 D 1.5 E 2.3 Ca 24 K 24', ['kostka', 200], true);
P('smietana', 'Śmietana 18%', 'nabial', 186, 2.5, 18, 3.5, 0, 'A 160 E .5 B2 .15 B12 .3 Ca 100 Mg 10 K 130', ['kubek', 200]);

// Warzywa i owoce
P('ziemniak', 'Ziemniaki', 'warzywa', 77, 2, .1, 17, 2.2, 'C 20 B1 .08 B3 1 B6 .3 B9 15 Ca 12 Mg 23 K 425 Fe .8 Zn .3', ['szt.', 120]);
P('batat', 'Bataty', 'warzywa', 86, 1.6, .1, 20, 3, 'A 709 C 2.4 B6 .2 Ca 30 Mg 25 K 337 Fe .6', ['szt.', 250]);
P('pomidor', 'Pomidor', 'warzywa', 18, .9, .2, 3.9, 1.2, 'A 42 C 14 E .5 B6 .08 B9 15 Ca 10 Mg 11 K 237 Fe .3', ['szt.', 120]);
P('ogorek', 'Ogórek', 'warzywa', 15, .65, .1, 3.6, .5, 'C 2.8 B9 7 Ca 16 Mg 13 K 147', ['szt.', 180]);
P('papryka', 'Papryka czerwona', 'warzywa', 31, 1, .3, 6, 2.1, 'A 157 C 128 E 1.6 B6 .3 B9 46 Ca 7 Mg 12 K 211 Fe .4', ['szt.', 150]);
P('cebula', 'Cebula', 'warzywa', 40, 1.1, .1, 9.3, 1.7, 'C 7 B6 .12 B9 19 Ca 23 Mg 10 K 146', ['szt.', 110]);
P('czosnek', 'Czosnek', 'warzywa', 149, 6.4, .5, 33, 2.1, 'C 31 B6 1.2 Ca 181 Mg 25 K 400 Fe 1.7 Se 14', ['ząbek', 5]);
P('marchew', 'Marchew', 'warzywa', 41, .9, .2, 9.6, 2.8, 'A 835 C 6 E .7 B6 .14 B9 19 Ca 33 Mg 12 K 320', ['szt.', 80]);
P('brokul', 'Brokuł', 'warzywa', 34, 2.8, .4, 6.6, 2.6, 'A 31 C 89 E .8 B6 .18 B9 63 Ca 47 Mg 21 K 316 Fe .7 Zn .4', ['szt.', 400]);
P('kalafior', 'Kalafior', 'warzywa', 25, 1.9, .3, 5, 2, 'C 48 B6 .18 B9 57 Ca 22 Mg 15 K 299 Fe .4', ['szt.', 600]);
P('szpinak', 'Szpinak świeży', 'warzywa', 23, 2.9, .4, 3.6, 2.2, 'A 469 C 28 E 2 B2 .19 B6 .2 B9 194 Ca 99 Mg 79 K 558 Fe 2.7 Zn .5', ['opak.', 150]);
P('salata', 'Mix sałat', 'warzywa', 17, 1.2, .3, 3.3, 2.1, 'A 370 C 9 B9 38 Ca 33 Mg 14 K 250 Fe .9', ['opak.', 150]);
P('kapusta', 'Kapusta biała', 'warzywa', 25, 1.3, .1, 5.8, 2.5, 'C 36 B6 .12 B9 43 Ca 40 Mg 12 K 170 Fe .5');
P('cukinia', 'Cukinia', 'warzywa', 17, 1.2, .3, 3.1, 1, 'A 10 C 18 B6 .16 B9 24 Ca 16 Mg 18 K 261 Fe .4', ['szt.', 300]);
P('pieczarki', 'Pieczarki', 'warzywa', 22, 3.1, .3, 3.3, 1, 'D .2 B2 .4 B3 3.6 B6 .1 B9 17 Mg 9 K 318 Fe .5 Zn .5 Se 9', ['opak.', 250]);
P('seler', 'Seler korzeniowy', 'warzywa', 42, 1.5, .3, 9.2, 1.8, 'C 8 B6 .17 B9 8 Ca 43 Mg 20 K 300 Fe .7', ['szt.', 500]);
P('awokado', 'Awokado', 'warzywa', 160, 2, 14.7, 8.5, 6.7, 'A 7 C 10 E 2 B6 .26 B9 81 Ca 12 Mg 29 K 485 Fe .6 Zn .6', ['szt.', 150]);
P('jablko', 'Jabłko', 'warzywa', 52, .3, .2, 13.8, 2.4, 'A 3 C 4.6 Ca 6 Mg 5 K 107', ['szt.', 180]);
P('banan', 'Banan', 'warzywa', 89, 1.1, .3, 22.8, 2.6, 'C 8.7 B6 .37 B9 20 Ca 5 Mg 27 K 358 Fe .3', ['szt.', 120]);
P('pomarancza', 'Pomarańcza', 'warzywa', 47, .9, .1, 11.8, 2.4, 'A 11 C 53 B1 .09 B9 30 Ca 40 Mg 10 K 181', ['szt.', 200]);
P('cytryna', 'Cytryna', 'warzywa', 29, 1.1, .3, 9.3, 2.8, 'C 53 B9 11 Ca 26 Mg 8 K 138', ['szt.', 100]);
P('truskawki', 'Truskawki', 'warzywa', 32, .7, .3, 7.7, 2, 'C 59 B9 24 Ca 16 Mg 13 K 153 Fe .4');
P('borowki', 'Borówki', 'warzywa', 57, .7, .3, 14.5, 2.4, 'C 9.7 E .6 Ca 6 Mg 6 K 77 Fe .3');

// Pieczywo, kasze, makarony (produkty suche)
P('ryz', 'Ryż biały', 'zboza', 344, 6.7, .7, 78, 1.3, 'B1 .07 B3 1.6 B6 .16 B9 8 Ca 9 Mg 25 K 115 Fe .8 Zn 1.1 Se 15', null, true);
P('ryzbr', 'Ryż brązowy', 'zboza', 350, 7.5, 2.7, 72, 3.5, 'B1 .4 B3 5 B6 .5 B9 20 Ca 23 Mg 143 K 220 Fe 1.5 Zn 2 Se 23', null, true);
P('makaron', 'Makaron pszenny', 'zboza', 357, 12.5, 1.5, 72, 3.2, 'B1 .2 B2 .06 B3 1.7 B6 .14 B9 18 Ca 21 Mg 53 K 223 Fe 1.3 Zn 1.4 Se 63', null, true);
P('makaronpe', 'Makaron pełnoziarnisty', 'zboza', 348, 14, 2.5, 66, 9, 'B1 .5 B3 5 B6 .2 B9 44 Ca 40 Mg 140 K 215 Fe 3.6 Zn 2.4 Se 73', null, true);
P('gryczana', 'Kasza gryczana', 'zboza', 343, 13, 3.4, 71.5, 10, 'B1 .1 B2 .4 B3 7 B6 .2 B9 30 Ca 18 Mg 231 K 460 Fe 2.2 Zn 2.4 Se 8', null, true);
P('bulgur', 'Kasza bulgur', 'zboza', 342, 12.3, 1.3, 76, 12.5, 'B1 .2 B3 5 B6 .3 B9 27 Ca 35 Mg 164 K 410 Fe 2.5 Zn 1.9 Se 2', null, true);
P('jaglana', 'Kasza jaglana', 'zboza', 378, 11, 4.2, 73, 8.5, 'B1 .4 B3 4.7 B6 .4 B9 85 Ca 8 Mg 114 K 195 Fe 3 Zn 1.7 Se 3', null, true);
P('owsiane', 'Płatki owsiane', 'zboza', 379, 13, 6.5, 67.7, 10, 'B1 .46 B2 .16 B3 1.1 B6 .1 B9 32 Ca 52 Mg 138 K 362 Fe 4.3 Zn 3.6 Se 29', null, true);
P('chlebzyt', 'Chleb żytni razowy', 'zboza', 213, 6, 1.7, 45, 7, 'B1 .2 B3 1.5 B6 .1 B9 30 Ca 30 Mg 50 K 250 Fe 2 Zn 1.3 Se 10', ['kromka', 35]);
P('chleb', 'Chleb pszenny', 'zboza', 265, 9, 3.2, 49, 2.7, 'B1 .4 B2 .2 B3 4 B6 .1 B9 40 Ca 140 Mg 25 K 115 Fe 3 Zn .7 Se 17', ['kromka', 30]);
P('graham', 'Bułka grahamka', 'zboza', 250, 9, 3, 47, 6, 'B1 .3 B3 3 B6 .2 B9 30 Ca 40 Mg 60 K 230 Fe 2 Zn 1.5 Se 20', ['szt.', 60]);
P('tortilla', 'Tortilla pszenna', 'zboza', 310, 8, 7, 52, 3, 'B1 .4 B3 3.5 B9 60 Ca 120 Mg 20 K 130 Fe 3 Zn .6 Se 18', ['szt.', 60]);
P('maka', 'Mąka pszenna', 'zboza', 364, 10, 1, 76, 2.7, 'B1 .1 B3 1.3 B9 26 Ca 15 Mg 22 K 107 Fe 1.2 Zn .7 Se 34', null, true);

// Puszki i słoiki
P('tunczyk', 'Tuńczyk w sosie własnym', 'puszki', 116, 25.5, .8, 0, 0, 'A 17 D 1.7 E .3 B2 .1 B3 13 B6 .35 B9 4 B12 2.5 Ca 11 Mg 27 K 240 Fe 1.5 Zn .8 Se 80', ['puszka', 120]);
P('pomidorykr', 'Pomidory krojone', 'puszki', 21, 1, .2, 4, 1, 'A 25 C 10 E .8 B6 .1 B9 8 Ca 30 Mg 12 K 200 Fe .9', ['puszka', 400]);
P('passata', 'Passata pomidorowa', 'puszki', 30, 1.4, .2, 5.5, 1.5, 'A 30 C 10 E 1 B6 .1 Ca 15 Mg 18 K 330 Fe 1', ['butelka', 500]);
P('koncentrat', 'Koncentrat pomidorowy', 'puszki', 82, 4.3, .5, 19, 4, 'A 76 C 22 E 4.3 B6 .2 B9 12 Ca 36 Mg 42 K 1000 Fe 3 Zn .6', ['słoik', 190]);
P('kukurydza', 'Kukurydza konserwowa', 'puszki', 80, 2.5, 1.3, 15, 2.5, 'A 10 C 5 B1 .03 B3 1.2 B9 30 Ca 5 Mg 20 K 180 Fe .5 Zn .5', ['puszka', 220]);
P('groszek', 'Groszek konserwowy', 'puszki', 69, 4.3, .4, 12.5, 4.5, 'A 40 C 10 B1 .1 B9 40 Ca 20 Mg 20 K 170 Fe 1 Zn .7', ['puszka', 260]);
P('fasola', 'Fasola czerwona konserwowa', 'puszki', 100, 7, .5, 17, 6, 'B1 .1 B9 50 Ca 30 Mg 30 K 300 Fe 1.5 Zn .8 Se 1', ['puszka', 240]);
P('ciecierzyca', 'Ciecierzyca konserwowa', 'puszki', 120, 7, 2.6, 18, 6, 'B6 .1 B9 60 Ca 40 Mg 25 K 170 Fe 1.3 Zn 1 Se 3', ['puszka', 240]);
P('ogkiszony', 'Ogórki kiszone', 'puszki', 12, .3, .2, 2.3, 1, 'C 1 Ca 10 Mg 4 K 23', ['szt.', 70]);
P('paprykamar', 'Papryka marynowana', 'puszki', 30, 1, .3, 6, 1.5, 'A 100 C 40 Ca 8 Mg 8 K 150', ['słoik', 300]);
P('kapkiszona', 'Kapusta kiszona', 'puszki', 19, .9, .1, 4.3, 2.9, 'C 15 B6 .13 B9 24 Ca 30 Mg 13 K 170 Fe 1.5');

// Mrożonki
P('wloszczyzna', 'Włoszczyzna mrożona', 'mrozonki', 35, 1.2, .2, 7, 2.5, 'A 400 C 10 B9 20 Ca 30 Mg 12 K 250', ['opak.', 450]);
P('mieszanka', 'Mieszanka warzyw mrożona', 'mrozonki', 50, 2.5, .4, 9, 3, 'A 200 C 15 B9 30 Ca 30 Mg 20 K 200 Fe .7', ['opak.', 450]);
P('brokulmr', 'Brokuł mrożony', 'mrozonki', 28, 3, .3, 5, 3, 'A 40 C 40 E 1.3 B9 56 Ca 33 Mg 13 K 180 Fe .5', ['opak.', 450]);
P('krewetki', 'Krewetki mrożone', 'mrozonki', 85, 20, .5, 0, 0, 'D .1 E 1.3 B3 2.6 B6 .16 B9 19 B12 1.1 Ca 64 Mg 35 K 260 Fe .5 Zn 1.3 Se 38', ['opak.', 400]);
P('owocemr', 'Owoce leśne mrożone', 'mrozonki', 45, .8, .3, 10, 3.5, 'C 20 E 1 B9 20 Ca 20 Mg 15 K 150 Fe .6', ['opak.', 450]);

// Tłuszcze, orzechy, nasiona
P('oliwa', 'Oliwa z oliwek', 'tluszcze', 884, 0, 100, 0, 0, 'E 14', ['łyżka', 10], true);
P('olej', 'Olej rzepakowy', 'tluszcze', 884, 0, 100, 0, 0, 'E 17', ['łyżka', 10], true);
P('mas_orz', 'Masło orzechowe', 'tluszcze', 588, 25, 50, 20, 6, 'E 9 B3 13 B6 .4 B9 87 Ca 43 Mg 154 K 649 Fe 1.9 Zn 2.9 Se 4', ['łyżka', 15]);
P('wloskie', 'Orzechy włoskie', 'tluszcze', 654, 15, 65, 14, 6.7, 'E .7 B1 .3 B6 .5 B9 98 Ca 98 Mg 158 K 441 Fe 2.9 Zn 3 Se 5', ['garść', 30]);
P('migdaly', 'Migdały', 'tluszcze', 579, 21, 50, 21.6, 12.5, 'E 25.6 B2 1.1 B3 3.6 B9 44 Ca 269 Mg 270 K 733 Fe 3.7 Zn 3.1 Se 4', ['garść', 30]);
P('dynia', 'Pestki dyni', 'tluszcze', 559, 30, 49, 10.7, 6, 'E 2.2 B3 5 B9 58 Ca 46 Mg 592 K 809 Fe 8.8 Zn 7.8 Se 9', ['łyżka', 10]);
P('siemie', 'Siemię lniane', 'tluszcze', 534, 18, 42, 29, 27, 'B1 1.6 B6 .5 B9 87 Ca 255 Mg 392 K 813 Fe 5.7 Zn 4.3 Se 25', ['łyżka', 10]);

// Sosy i dodatki
P('miod', 'Miód', 'dodatki', 304, .3, 0, 82, .2, 'C .5 Ca 6 Mg 2 K 52', ['łyżeczka', 12], true);
P('sojowy', 'Sos sojowy', 'dodatki', 53, 8, .6, 5, .8, 'B3 3.4 B6 .2 Ca 33 Mg 40 K 435 Fe 1.5', ['łyżka', 15], true);
P('musztarda', 'Musztarda', 'dodatki', 66, 4, 3.3, 5.8, 3.3, 'E .4 Ca 63 Mg 48 K 152 Fe 1.6 Se 33', ['łyżeczka', 10], true);
P('majonez', 'Majonez', 'dodatki', 680, 1, 75, 1, 0, 'E 5 B12 .2 Ca 8 K 20', ['łyżka', 15], true);
P('ketchup', 'Ketchup', 'dodatki', 101, 1.2, .1, 23, .3, 'A 25 C 4 Ca 15 Mg 13 K 280', ['łyżka', 15], true);
P('hummus', 'Hummus', 'dodatki', 166, 7.9, 9.6, 14, 6, 'B6 .2 B9 83 Ca 38 Mg 71 K 228 Fe 2.4 Zn 1.8', ['opak.', 200]);
P('przyprawy', 'Przyprawy (sól, pieprz, zioła)', 'dodatki', 0, 0, 0, 0, 0, '', null, true);

// Inne
P('bialko', 'Odżywka białkowa', 'inne', 400, 75, 6, 10, 0, 'Ca 400 Mg 60 K 500', ['miarka', 30]);
P('czekolada', 'Gorzka czekolada 70%', 'inne', 598, 7.8, 42.6, 45.9, 10.9, 'Ca 73 Mg 228 K 715 Fe 11.9 Zn 3.3 Se 7', ['kostka', 5]);
P('cukier', 'Cukier', 'inne', 400, 0, 0, 100, 0, '', ['łyżeczka', 5], true);

// ===== Rozszerzenie bazy (v2) =====
// Mięso i ryby
P('kurczakcaly', 'Kurczak, podudzie ze skórą', 'mieso', 172, 18, 11, 0, 0, 'A 30 D .2 E .3 B2 .2 B3 5 B6 .3 B12 .4 Ca 10 Mg 20 K 230 Fe .9 Zn 2 Se 20');
P('watrobka', 'Wątróbka drobiowa', 'mieso', 119, 16.9, 4.8, .7, 0, 'A 3300 C 18 D .2 E .7 B1 .3 B2 1.8 B3 9.7 B6 .85 B9 588 B12 16.6 Ca 8 Mg 19 K 230 Fe 9 Zn 2.7 Se 55');
P('indykmiel', 'Mięso mielone z indyka', 'mieso', 150, 19, 8, 0, 0, 'D .3 E .2 B2 .2 B3 6 B6 .5 B9 7 B12 1.2 Ca 20 Mg 22 K 280 Fe 1.1 Zn 2.5 Se 22');
P('wieprzmiel', 'Mięso mielone wieprzowe', 'mieso', 263, 17, 21, 0, 0, 'D .6 E .2 B1 .7 B2 .2 B3 4 B6 .3 B12 .7 Ca 14 Mg 19 K 290 Fe .9 Zn 2.2 Se 18');
P('poledwica', 'Polędwica wołowa', 'mieso', 143, 21.4, 6.4, 0, 0, 'D .1 E .3 B2 .2 B3 6 B6 .6 B9 7 B12 2.6 Ca 6 Mg 24 K 340 Fe 2.3 Zn 4 Se 25');
P('lopatka', 'Łopatka wieprzowa', 'mieso', 196, 17, 14, 0, 0, 'D .5 B1 .7 B2 .25 B3 4.5 B6 .4 B12 .8 Ca 10 Mg 20 K 310 Fe 1.2 Zn 3.5 Se 30');
P('boczek', 'Boczek wędzony', 'mieso', 420, 13, 41, 0, 0, 'D .4 B1 .4 B3 3.6 B12 .6 Ca 6 Mg 12 K 220 Fe .6 Zn 1.5 Se 14', ['plaster', 15]);
P('parowki', 'Parówki z szynki', 'mieso', 230, 13, 19, 2, 0, 'B1 .2 B3 3 B12 .8 Ca 15 Mg 14 K 200 Fe 1 Zn 1.6 Se 12', ['szt.', 35]);
P('poledwicasop', 'Polędwica sopocka (wędlina)', 'mieso', 120, 19, 4, 1.5, 0, 'B1 .6 B3 5 B6 .3 B12 .5 Ca 8 Mg 20 K 320 Fe .9 Zn 1.8 Se 20', ['plaster', 15]);
P('mintaj', 'Mintaj, filet', 'mieso', 72, 15.5, .9, 0, 0, 'D 1 E .4 B3 1.4 B6 .1 B9 4 B12 3.6 Ca 15 Mg 50 K 300 Fe .2 Zn .5 Se 22');
P('pstrag', 'Pstrąg, filet', 'mieso', 141, 20, 6.2, 0, 0, 'A 50 D 15 E 2.2 B3 5.4 B6 .4 B12 4.5 Ca 40 Mg 30 K 420 Fe .3 Zn .5 Se 13');
P('sledz', 'Śledź w oleju (filety)', 'mieso', 250, 15, 21, 0, 0, 'A 30 D 14 E 1.5 B3 3 B12 8 Ca 60 Mg 30 K 260 Fe 1 Zn .6 Se 35');
P('lososwedz', 'Łosoś wędzony', 'mieso', 117, 18.3, 4.3, 0, 0, 'A 26 D 17 E 1.3 B3 4.7 B6 .3 B12 3.3 Ca 11 Mg 18 K 175 Fe .9 Zn .3 Se 38', ['opak.', 100]);
P('sardynki', 'Sardynki w oleju', 'mieso', 208, 24.6, 11.5, 0, 0, 'A 32 D 4.8 E 2 B3 5.2 B12 8.9 Ca 382 Mg 39 K 397 Fe 2.9 Zn 1.3 Se 53', ['puszka', 90]);

// Nabiał
P('mlekoroslinne', 'Napój owsiany', 'nabial', 45, .5, 1.5, 7, .8, 'D .75 B2 .2 B12 .4 Ca 120 K 40', ['l', 1000]);
P('mleko32', 'Mleko 3,2%', 'nabial', 61, 3.2, 3.2, 4.8, 0, 'A 46 D .1 B2 .17 B12 .45 Ca 113 Mg 10 K 132 Zn .4 Se 2', ['l', 1000]);
P('kefir', 'Kefir', 'nabial', 51, 3.4, 2, 4.7, 0, 'A 20 B2 .17 B12 .3 Ca 120 Mg 12 K 150 Zn .4', ['butelka', 400]);
P('maslanka', 'Maślanka', 'nabial', 40, 3.3, .8, 4.8, 0, 'B2 .15 B12 .2 Ca 116 Mg 11 K 150 Zn .4', ['butelka', 500]);
P('jogurtpitny', 'Jogurt proteinowy pitny', 'nabial', 60, 8, .3, 6.5, 0, 'B2 .2 B12 .4 Ca 150 Mg 12 K 180', ['butelka', 350]);
P('serekhom', 'Serek homogenizowany naturalny', 'nabial', 110, 12, 5, 3.5, 0, 'A 50 B2 .2 B12 .4 Ca 90 K 120', ['kubek', 150]);
P('serekprot', 'Serek proteinowy (pudding)', 'nabial', 75, 10, 1.5, 5, 0, 'B2 .2 B12 .4 Ca 100 K 140', ['kubek', 200]);
P('mozzarellapel', 'Mozzarella', 'nabial', 254, 18, 20, 1, 0, 'A 180 B2 .3 B12 .7 Ca 505 Mg 20 K 76 Zn 2.9 Se 17', ['kulka', 125]);
P('parmezan', 'Parmezan', 'nabial', 392, 35.8, 25.8, 3.2, 0, 'A 207 D .5 B2 .3 B12 1.2 Ca 1184 Mg 44 K 92 Zn 2.8 Se 22', ['łyżka', 5]);
P('twarogtl', 'Twaróg tłusty', 'nabial', 175, 15.7, 10, 3.5, 0, 'A 80 B2 .2 B12 .5 Ca 90 Mg 10 K 120 Se 10', ['kostka', 250]);
P('halloumi', 'Ser halloumi', 'nabial', 321, 21, 26, 2, 0, 'A 200 B12 1 Ca 700 Mg 30 K 80 Zn 3', ['opak.', 200]);
P('ricotta', 'Ricotta', 'nabial', 174, 11, 13, 3, 0, 'A 120 B2 .2 B12 .3 Ca 207 Mg 11 K 105 Zn 1.2 Se 14', ['opak.', 250]);
P('smietanka', 'Śmietanka 30%', 'nabial', 292, 2.2, 30, 3, 0, 'A 350 E .8 B2 .13 Ca 70 K 95', ['karton', 200]);
P('jajkoprzep', 'Białko jaja', 'nabial', 52, 10.9, .2, .7, 0, 'B2 .44 Ca 7 Mg 11 K 163 Se 20', ['szt.', 33]);

// Warzywa
P('kapustapek', 'Kapusta pekińska', 'warzywa', 16, 1.2, .2, 3.2, 1.2, 'A 16 C 27 B9 79 Ca 77 Mg 13 K 238', ['szt.', 800]);
P('rzodkiewka', 'Rzodkiewka', 'warzywa', 16, .7, .1, 3.4, 1.6, 'C 15 B9 25 Ca 25 Mg 10 K 233', ['pęczek', 150]);
P('por', 'Por', 'warzywa', 61, 1.5, .3, 14, 1.8, 'A 83 C 12 E .9 B6 .2 B9 64 Ca 59 Mg 28 K 180 Fe 2.1', ['szt.', 200]);
P('burak', 'Burak', 'warzywa', 43, 1.6, .2, 9.6, 2.8, 'C 5 B9 109 Ca 16 Mg 23 K 325 Fe .8', ['szt.', 150]);
P('dyniapiz', 'Dynia (miąższ)', 'warzywa', 26, 1, .1, 6.5, .5, 'A 426 C 9 E 1.1 B9 16 Ca 21 Mg 12 K 340', ['kg', 1000]);
P('baklazan', 'Bakłażan', 'warzywa', 25, 1, .2, 5.9, 3, 'C 2 B9 22 Ca 9 Mg 14 K 229', ['szt.', 300]);
P('fasolkaszp', 'Fasolka szparagowa', 'warzywa', 31, 1.8, .2, 7, 2.7, 'A 35 C 12 B9 33 Ca 37 Mg 25 K 211 Fe 1', ['opak.', 450]);
P('kalarepa', 'Kalarepa', 'warzywa', 27, 1.7, .1, 6.2, 3.6, 'C 62 B9 16 Ca 24 Mg 19 K 350', ['szt.', 250]);
P('rukola', 'Rukola', 'warzywa', 25, 2.6, .7, 3.7, 1.6, 'A 119 C 15 B9 97 Ca 160 Mg 47 K 369 Fe 1.5', ['opak.', 100]);
P('roszponka', 'Roszponka', 'warzywa', 21, 2, .4, 3.6, 1.5, 'A 355 C 38 B9 14 Ca 38 Mg 13 K 459 Fe 2.2', ['opak.', 100]);
P('salatalod', 'Sałata lodowa', 'warzywa', 14, .9, .1, 3, 1.2, 'A 25 C 3 B9 29 Ca 18 Mg 7 K 141', ['szt.', 500]);
P('pomkoktajl', 'Pomidorki koktajlowe', 'warzywa', 18, .9, .2, 3.9, 1.2, 'A 42 C 14 E .5 B9 15 Ca 10 Mg 11 K 237', ['opak.', 250]);
P('paprykazol', 'Papryka żółta', 'warzywa', 27, 1, .2, 6.3, .9, 'A 10 C 184 B6 .2 B9 26 Ca 11 Mg 12 K 212', ['szt.', 150]);
P('chili', 'Papryczka chili', 'warzywa', 40, 1.9, .4, 8.8, 1.5, 'A 48 C 144 B6 .5 Ca 14 Mg 23 K 322', ['szt.', 15]);
P('imbir', 'Imbir świeży', 'warzywa', 80, 1.8, .8, 17.8, 2, 'C 5 B6 .2 Ca 16 Mg 43 K 415', ['kawałek', 10]);
P('pietruszka', 'Natka pietruszki', 'warzywa', 36, 3, .8, 6.3, 3.3, 'A 421 C 133 B9 152 Ca 138 Mg 50 K 554 Fe 6.2', ['pęczek', 30]);
P('koperek', 'Koperek', 'warzywa', 43, 3.5, 1.1, 7, 2.1, 'A 386 C 85 B9 150 Ca 208 Mg 55 K 738 Fe 6.6', ['pęczek', 30]);
P('szczypior', 'Szczypiorek', 'warzywa', 30, 3.3, .7, 4.4, 2.5, 'A 218 C 58 B9 105 Ca 92 Mg 42 K 296 Fe 1.6', ['pęczek', 30]);
P('kukurydzakol', 'Kukurydza (kolba)', 'warzywa', 86, 3.3, 1.4, 19, 2.7, 'A 9 C 7 B3 1.8 B9 42 Mg 37 K 270 Fe .5 Zn .5', ['szt.', 200]);
P('gruszka', 'Gruszka', 'warzywa', 57, .4, .1, 15, 3.1, 'C 4 Ca 9 Mg 7 K 116', ['szt.', 170]);
P('kiwi', 'Kiwi', 'warzywa', 61, 1.1, .5, 14.7, 3, 'C 93 E 1.5 B9 25 Ca 34 Mg 17 K 312', ['szt.', 75]);
P('mandarynka', 'Mandarynka', 'warzywa', 53, .8, .3, 13.3, 1.8, 'A 34 C 27 B9 16 Ca 37 Mg 12 K 166', ['szt.', 80]);
P('winogrona', 'Winogrona', 'warzywa', 69, .7, .2, 18, .9, 'C 3 B6 .1 Ca 10 Mg 7 K 191', ['kiść', 200]);
P('maliny', 'Maliny', 'warzywa', 52, 1.2, .7, 12, 6.5, 'C 26 E .9 B9 21 Ca 25 Mg 22 K 151 Fe .7', ['opak.', 125]);
P('mango', 'Mango', 'warzywa', 60, .8, .4, 15, 1.6, 'A 54 C 36 E .9 B9 43 Ca 11 Mg 10 K 168', ['szt.', 300]);
P('ananas', 'Ananas', 'warzywa', 50, .5, .1, 13, 1.4, 'C 48 B6 .1 Ca 13 Mg 12 K 109', ['szt.', 900]);
P('arbuz', 'Arbuz', 'warzywa', 30, .6, .2, 7.6, .4, 'A 28 C 8 Ca 7 Mg 10 K 112', ['plaster', 300]);
P('sliwki', 'Śliwki', 'warzywa', 46, .7, .3, 11.4, 1.4, 'A 17 C 9.5 E .3 Ca 6 Mg 7 K 157');
P('grejpfrut', 'Grejpfrut', 'warzywa', 42, .8, .1, 10.7, 1.6, 'A 58 C 31 B9 13 Ca 22 Mg 9 K 135', ['szt.', 300]);
P('limonka', 'Limonka', 'warzywa', 30, .7, .2, 10.5, 2.8, 'C 29 Ca 33 Mg 6 K 102', ['szt.', 70]);

// Pieczywo, kasze, makarony
P('kuskus', 'Kuskus', 'zboza', 376, 12.8, .6, 77, 5, 'B1 .2 B3 3.5 B6 .1 B9 20 Ca 24 Mg 44 K 166 Fe 1.1 Zn .8 Se 60', null, true);
P('komosa', 'Komosa ryżowa (quinoa)', 'zboza', 368, 14, 6, 64, 7, 'E 2.4 B1 .4 B2 .3 B6 .5 B9 184 Ca 47 Mg 197 K 563 Fe 4.6 Zn 3.1 Se 8.5', null, true);
P('jeczmienna', 'Kasza jęczmienna (pęczak)', 'zboza', 352, 9.9, 1.2, 77.7, 15.6, 'B1 .2 B3 4.6 B6 .3 B9 23 Ca 29 Mg 79 K 280 Fe 2.5 Zn 2.1 Se 38', null, true);
P('ryzbasmati', 'Ryż basmati', 'zboza', 350, 7.5, .6, 78, 1.5, 'B1 .1 B3 2 B6 .2 Ca 10 Mg 25 K 100 Fe .8 Zn 1.2 Se 15', null, true);
P('ryzbial', 'Ryż do risotto (arborio)', 'zboza', 350, 7, .6, 79, 1.3, 'B3 1.6 Ca 9 Mg 25 K 90 Fe .8 Zn 1 Se 15', null, true);
P('gnocchi', 'Kopytka / gnocchi', 'zboza', 150, 3.5, .3, 33, 1.8, 'C 3 B6 .1 Ca 10 Mg 15 K 200 Fe .5', ['opak.', 500]);
P('pierogi', 'Pierogi ruskie (mrożone)', 'mrozonki', 210, 6.5, 6, 32, 2, 'B1 .1 B12 .2 Ca 40 Mg 18 K 200 Fe .8', ['opak.', 450]);
P('chlebsw', 'Chleb pełnoziarnisty ze słonecznikiem', 'zboza', 250, 8.5, 6.5, 38, 7.5, 'E 2 B1 .3 B9 40 Ca 40 Mg 70 K 280 Fe 2.5 Zn 1.8 Se 15', ['kromka', 40]);
P('bulka', 'Bułka pszenna', 'zboza', 280, 9, 3, 54, 2.5, 'B1 .3 B3 3 B9 50 Ca 60 Mg 25 K 120 Fe 2.5 Se 20', ['szt.', 60]);
P('wafle', 'Wafle ryżowe', 'zboza', 387, 8, 2.8, 81, 4.2, 'B3 7.8 B6 .2 Ca 11 Mg 131 K 290 Fe .9 Zn 3 Se 22', ['szt.', 9]);
P('musli', 'Musli bez cukru', 'zboza', 360, 10, 7, 61, 8, 'E 2 B1 .4 B9 40 Ca 50 Mg 110 K 400 Fe 3 Zn 2.2', null);
P('platkikuk', 'Płatki kukurydziane', 'zboza', 357, 7.5, .4, 84, 3, 'B1 1.2 B2 1.4 B3 16 B6 1.6 B9 200 B12 2.5 Ca 5 Mg 15 K 100 Fe 8 Zn .3', null);
P('makaronryz', 'Makaron ryżowy', 'zboza', 364, 6, .6, 80, 1.6, 'B3 .2 Ca 18 Mg 12 K 30 Fe .7', null, true);
P('makape', 'Mąka pełnoziarnista', 'zboza', 340, 13, 2.5, 61, 10.7, 'E .7 B1 .5 B3 5 B6 .4 B9 44 Ca 34 Mg 137 K 363 Fe 3.6 Zn 2.6 Se 62', null, true);

// Puszki, słoiki, strączki
P('soczewica', 'Soczewica czerwona (sucha)', 'puszki', 358, 24, 2.2, 59, 11, 'B1 .5 B6 .4 B9 204 Ca 48 Mg 59 K 578 Fe 7.4 Zn 3.6 Se 8', null, true);
P('fasolabiala', 'Fasola biała konserwowa', 'puszki', 95, 6.5, .4, 16, 6.3, 'B9 81 Ca 70 Mg 50 K 380 Fe 2.2 Zn .8', ['puszka', 240]);
P('pomsuszone', 'Pomidory suszone w oleju', 'puszki', 213, 5, 14, 23, 5.8, 'A 63 C 101 E .5 B3 3.6 Ca 47 Mg 81 K 1565 Fe 2.7', ['słoik', 280]);
P('oliwki', 'Oliwki zielone', 'puszki', 145, 1, 15, 3.8, 3.3, 'A 20 E 3.8 Ca 52 Mg 11 K 42 Fe .5', ['słoik', 150]);
P('pieczarkimar', 'Pieczarki marynowane', 'puszki', 25, 1.9, .3, 4, 2.4, 'B2 .2 B3 1.6 K 130 Se 4', ['słoik', 280]);
P('mlkokos', 'Mleczko kokosowe', 'puszki', 197, 2, 21, 2.8, 0, 'C 1 Ca 18 Mg 46 K 220 Fe 3.3 Zn .6', ['puszka', 400]);
P('ananaspusz', 'Ananas z puszki', 'puszki', 60, .4, .1, 15.6, .8, 'C 7 Ca 13 Mg 16 K 104', ['puszka', 340]);
P('dzem', 'Dżem niskosłodzony', 'dodatki', 150, .4, .1, 37, 1, 'C 5 K 70', ['łyżeczka', 12]);

// Mrożonki
P('szpinakmr', 'Szpinak mrożony', 'mrozonki', 29, 3.6, .6, 4.2, 3.7, 'A 600 C 2 E 2 B9 145 Ca 129 Mg 75 K 346 Fe 1.9', ['opak.', 450]);
P('fasolkamr', 'Fasolka szparagowa mrożona', 'mrozonki', 33, 1.8, .2, 7.5, 3, 'A 30 C 9 B9 30 Ca 40 Mg 20 K 160', ['opak.', 450]);
P('groszekmr', 'Groszek zielony mrożony', 'mrozonki', 77, 5.2, .3, 13.6, 4.5, 'A 100 C 18 B1 .3 B9 60 Ca 22 Mg 22 K 110 Fe 1.5 Zn .7', ['opak.', 450]);
P('frytki', 'Frytki do piekarnika', 'mrozonki', 150, 2.5, 4.5, 24, 2.3, 'C 10 B6 .2 K 400 Fe .6', ['opak.', 750]);
P('warzywapat', 'Warzywa na patelnię', 'mrozonki', 55, 2.5, 1.5, 8, 2.5, 'A 150 C 15 B9 30 Ca 30 Mg 15 K 200', ['opak.', 450]);

// Tłuszcze, orzechy, nasiona
P('nerkowce', 'Orzechy nerkowca', 'tluszcze', 553, 18, 44, 30, 3.3, 'E .9 B1 .4 B6 .4 B9 25 Ca 37 Mg 292 K 660 Fe 6.7 Zn 5.8 Se 20', ['garść', 30]);
P('laskowe', 'Orzechy laskowe', 'tluszcze', 628, 15, 61, 17, 9.7, 'E 15 B1 .6 B6 .6 B9 113 Ca 114 Mg 163 K 680 Fe 4.7 Zn 2.5', ['garść', 30]);
P('arachidowe', 'Orzeszki ziemne niesolone', 'tluszcze', 567, 25.8, 49, 16, 8.5, 'E 8.3 B1 .6 B3 12 B6 .3 B9 240 Ca 92 Mg 168 K 705 Fe 4.6 Zn 3.3 Se 7', ['garść', 30]);
P('slonecznik', 'Pestki słonecznika', 'tluszcze', 584, 20.8, 51, 20, 8.6, 'E 35 B1 1.5 B3 8.3 B6 1.3 B9 227 Ca 78 Mg 325 K 645 Fe 5.3 Zn 5 Se 53', ['łyżka', 10]);
P('chia', 'Nasiona chia', 'tluszcze', 486, 16.5, 30.7, 42, 34, 'E .5 B1 .6 B3 8.8 B9 49 Ca 631 Mg 335 K 407 Fe 7.7 Zn 4.6 Se 55', ['łyżka', 12]);
P('sezam', 'Sezam', 'tluszcze', 573, 17.7, 49.7, 23, 11.8, 'B1 .8 B6 .8 B9 97 Ca 975 Mg 351 K 468 Fe 14.6 Zn 7.8 Se 34', ['łyżka', 9]);
P('kokosowe', 'Wiórki kokosowe', 'tluszcze', 660, 6.9, 64.5, 23.7, 16.3, 'Ca 26 Mg 90 K 543 Fe 3.3 Zn 2', ['łyżka', 6]);
P('olejkokos', 'Olej kokosowy', 'tluszcze', 892, 0, 99, 0, 0, 'E .1', ['łyżka', 10], true);
P('ghee', 'Masło klarowane', 'tluszcze', 876, .3, 99.5, 0, 0, 'A 840 D 1.5 E 2.8', ['łyżka', 10], true);

// Sosy i dodatki
P('pesto', 'Pesto bazyliowe', 'dodatki', 450, 5, 45, 5, 2, 'A 100 E 5 Ca 150 Mg 30 K 140 Fe 1', ['słoik', 190]);
P('salsa', 'Sos salsa', 'dodatki', 36, 1.5, .2, 7, 1.9, 'A 20 C 4 Ca 30 Mg 15 K 275', ['słoik', 300]);
P('sriracha', 'Sos chili / sriracha', 'dodatki', 93, 1.9, .9, 19, 2.2, 'A 100 C 27 K 320', ['łyżeczka', 5], true);
P('ocet', 'Ocet balsamiczny', 'dodatki', 88, .5, 0, 17, 0, 'Ca 27 Mg 12 K 112', ['łyżka', 15], true);
P('tahini', 'Pasta tahini', 'dodatki', 595, 17, 54, 21, 9.3, 'B1 1.2 B9 98 Ca 426 Mg 95 K 414 Fe 8.9 Zn 4.6 Se 34', ['łyżka', 15]);
P('syropklon', 'Syrop klonowy', 'dodatki', 260, 0, .1, 67, 0, 'B2 1.3 Ca 102 Mg 21 K 212 Zn 1.5', ['łyżka', 20], true);
P('kakao', 'Kakao naturalne', 'dodatki', 228, 19.6, 13.7, 58, 37, 'Ca 128 Mg 499 K 1524 Fe 13.9 Zn 6.8 Se 14', ['łyżeczka', 5], true);
P('bulion', 'Bulion warzywny (kostka)', 'dodatki', 250, 10, 15, 20, 1, 'K 400', ['kostka', 10], true);
P('chrzan', 'Chrzan tarty', 'dodatki', 48, 1.2, .7, 11, 3.3, 'C 25 Ca 56 Mg 27 K 246', ['łyżeczka', 10], true);

// Inne
P('batonprot', 'Baton proteinowy', 'inne', 360, 33, 12, 35, 8, 'Ca 300 Mg 60 K 200', ['szt.', 55]);
P('tofu', 'Tofu naturalne', 'inne', 144, 15.8, 8.7, 2.8, 2.3, 'B1 .2 B9 29 Ca 683 Mg 58 K 237 Fe 2.7 Zn 1.6 Se 17', ['kostka', 180]);
P('tempeh', 'Tempeh', 'inne', 192, 20, 10.8, 7.6, 5, 'B2 .4 B3 2.6 B6 .2 B9 24 Ca 111 Mg 81 K 412 Fe 2.7 Zn 1.1', ['kostka', 200]);
P('daktyle', 'Daktyle suszone', 'inne', 282, 2.5, .4, 75, 8, 'B6 .2 Ca 39 Mg 43 K 656 Fe 1', ['szt.', 8]);
P('rodzynki', 'Rodzynki', 'inne', 299, 3.1, .5, 79, 3.7, 'B6 .2 Ca 50 Mg 32 K 749 Fe 1.9', ['garść', 30]);
P('morele', 'Morele suszone', 'inne', 241, 3.4, .5, 63, 7.3, 'A 180 E 4.3 Ca 55 Mg 32 K 1162 Fe 2.7', ['szt.', 8]);
P('popcorn', 'Popcorn (ziarno)', 'inne', 387, 13, 4.5, 78, 14.5, 'B3 2.3 Mg 144 K 329 Fe 3.2 Zn 3.1 Se 8', null);
