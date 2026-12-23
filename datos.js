// Catálogo y reglas del prototipo. Precios, referencias y stock son de ejemplo.
const MARCA = 'Timbre'; // nombre provisional: cámbialo aquí

const GB = { 128: 0, 256: 50, 512: 120, 1024: 210 }; // lo que suma cada memoria en segunda mano
// pvp: precio de salida en España para cada memoria. nu: precio nuevo con la memoria base (sin nu, solo hay de segunda mano). p: segunda mano en «muy bueno».
// col: id, nombre, muestra, fondo. x: foto real de más, con su nombre
const MOVILES = [
  { id: 'iphone-17-pro-max', n: 'iPhone 17 Pro Max', marca: 'Apple', gb: [256, 512, 1024], pvp: [1469, 1719, 1969], nu: 1289, p: 1079, anio: 2025, pant: '6,9″', chip: 'A19 Pro', cam: 'Triple, 48 MP', peso: '231 g', x: ['encendido', 'Encendido'], col: [['naranja', 'Naranja cósmico', '#e07a35', '#ffd2b0'], ['azul', 'Azul profundo', '#3b4560', '#c3cde4'], ['plata', 'Plata', '#e4e4e2', '#dcdfe3']] },
  { id: 'iphone-17', n: 'iPhone 17', marca: 'Apple', gb: [256, 512], pvp: [959, 1209], nu: 849, p: 729, anio: 2025, pant: '6,3″', chip: 'A19', cam: 'Doble, 48 MP', peso: '177 g', col: [['azul', 'Azul neblina', '#9db5d6', '#cfe0f5'], ['lavanda', 'Lavanda', '#d6c8e0', '#e6d8f4'], ['salvia', 'Salvia', '#a8bb9f', '#d6e6cd'], ['blanco', 'Blanco', '#f1f1ef', '#dfe1e4'], ['negro', 'Negro', '#3a3c3f', '#d3d5d9']] },
  { id: 'galaxy-s25-ultra', n: 'Galaxy S25 Ultra', marca: 'Samsung', gb: [256, 512, 1024], pvp: [1459, 1579, 1819], nu: 929, p: 719, anio: 2025, pant: '6,9″', chip: 'Snapdragon 8 Elite', cam: 'Cuádruple, 200 MP', peso: '218 g', x: ['mano', 'En la mano'], col: [['plata', 'Titanio plata', '#d9d9de', '#cddcd4']] },
  { id: 'iphone-16', n: 'iPhone 16', marca: 'Apple', gb: [128, 256, 512], pvp: [959, 1089, 1339], nu: 669, p: 529, anio: 2024, pant: '6,1″', chip: 'A18', cam: 'Doble, 48 MP', peso: '170 g', col: [['ultramar', 'Azul ultramar', '#8c9fe8', '#c9d3ff']] },
  { id: 'iphone-15-pro', n: 'iPhone 15 Pro', marca: 'Apple', gb: [128, 256, 512], pvp: [1219, 1349, 1599], p: 529, anio: 2023, pant: '6,1″', chip: 'A17 Pro', cam: 'Triple, 48 MP', peso: '187 g', col: [['azul', 'Titanio azul', '#333f4e', '#c2cddc']] },
  { id: 'iphone-15', n: 'iPhone 15', marca: 'Apple', gb: [128, 256, 512], pvp: [959, 1089, 1339], p: 419, anio: 2023, pant: '6,1″', chip: 'A16 Bionic', cam: 'Doble, 48 MP', peso: '171 g', col: [['rosa', 'Rosa', '#e8cccb', '#f8d9d9'], ['negro', 'Negro', '#38393b', '#d6d2c8']] },
  { id: 'iphone-14-pro', n: 'iPhone 14 Pro', marca: 'Apple', gb: [128], pvp: [1319], p: 409, anio: 2022, pant: '6,1″', chip: 'A16 Bionic', cam: 'Triple, 48 MP', peso: '206 g', col: [['negro', 'Negro espacial', '#48474b', '#d5d5d9']] },
  { id: 'pixel-8', n: 'Pixel 8', marca: 'Google', gb: [128], pvp: [799], p: 249, anio: 2023, pant: '6,2″', chip: 'Tensor G3', cam: 'Doble, 50 MP', peso: '187 g', col: [['rosa', 'Rosa', '#e6d2c5', '#f3dfd2']] },
];
const PRECINTO = { id: 'precinto', n: 'Nuevo', d: 'Precintado, en su caja original y sin activar.' };
const ESTADOS = [
  { id: 'nuevo', n: 'Como nuevo', f: 1.08, d: 'Sin marcas a la vista. Ni en la pantalla ni en la carcasa.' },
  { id: 'muy', n: 'Muy bueno', f: 1, d: 'Micromarcas en la carcasa que solo ves a contraluz. Pantalla limpia.' },
  { id: 'bueno', n: 'Bueno', f: 0.91, d: 'Marcas visibles en la carcasa. En la pantalla, ninguna que notes encendida.' },
];
const estado = g => (g === 'precinto' ? PRECINTO : ESTADOS.find(e => e.id === g));
const BATERIA_NUEVA = 49;

const movil = id => MOVILES.find(m => m.id === id);
const a9 = n => Math.round(n / 10) * 10 - 1; // los precios acaban en 9
const difGB = (m, gb) => GB[gb] - GB[m.gb[0]];
const pvp = (m, s) => m.pvp[Math.max(0, m.gb.indexOf(s))];
const precio = ({ m, s, g = 'muy', b }) => { const x = movil(m); return g === 'precinto' ? a9((x.nu * pvp(x, s)) / x.pvp[0]) : a9((x.p + 1 + difGB(x, s || x.gb[0])) * estado(g).f) + (b ? BATERIA_NUEVA : 0); };
const desde = m => precio({ m: m.id, g: 'bueno' });
const gbTxt = g => (g === 1024 ? '1 TB' : g + ' GB');

// Recompra: parte del precio de venta y baja con cada respuesta
const RECOMPRA = {
  pantalla: [['Perfecta', 1, 'Sin arañazos visibles'], ['Con marcas', 0.86, 'Arañazos que se ven apagada'], ['Rota o con manchas', 0.45, 'Cristal roto, líneas o zonas negras']],
  carcasa: [['Perfecta', 1, 'Parece recién sacado de la caja'], ['Con uso', 0.93, 'Marcas pequeñas en bordes o trasera'], ['Golpeada', 0.74, 'Golpes, abolladuras o trasera rota']],
  funciona: [['Todo funciona', 1, 'Enciende, carga, llama y hace fotos'], ['Algo falla', 0.55, 'Cámara, altavoz, botones o batería'], ['No enciende', 0.22, 'Aun así te lo compramos']],
};
const tasar = ({ m, s, pantalla = 0, carcasa = 0, funciona = 0 }) => {
  const x = movil(m), base = (x.p + difGB(x, s || x.gb[0])) * 0.62;
  return Math.max(10, Math.round((base * RECOMPRA.pantalla[pantalla][1] * RECOMPRA.carcasa[carcasa][1] * RECOMPRA.funciona[funciona][1]) / 5) * 5);
};

// ---------- reglas españolas ----------
const PROVINCIAS = 'Álava,Albacete,Alicante,Almería,Ávila,Badajoz,Illes Balears,Barcelona,Burgos,Cáceres,Cádiz,Castellón,Ciudad Real,Córdoba,A Coruña,Cuenca,Girona,Granada,Guadalajara,Gipuzkoa,Huelva,Huesca,Jaén,León,Lleida,La Rioja,Lugo,Madrid,Málaga,Murcia,Navarra,Ourense,Asturias,Palencia,Las Palmas,Pontevedra,Salamanca,Santa Cruz de Tenerife,Cantabria,Segovia,Sevilla,Soria,Tarragona,Teruel,Toledo,Valencia,Valladolid,Bizkaia,Zamora,Zaragoza,Ceuta,Melilla'.split(',');
const provincia = cp => (/^\d{5}$/.test(cp) && PROVINCIAS[+cp.slice(0, 2) - 1]) || null;
const lejos = cp => ['35', '38', '51', '52'].includes(String(cp).slice(0, 2)); // Canarias, Ceuta y Melilla
// Solo festivos nacionales de fecha fija. Faltan Viernes Santo y los autonómicos: añadir con el transportista.
const FESTIVOS = ['1-1', '6-1', '1-5', '15-8', '12-10', '1-11', '6-12', '8-12', '25-12'];
const laborable = d => d.getDay() % 6 !== 0 && !FESTIVOS.includes(d.getDate() + '-' + (d.getMonth() + 1));
const enMadrid = (d = new Date()) => new Date(d.toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
const siguiente = (d, n = 1) => { d = new Date(d); while (n > 0) { d.setDate(d.getDate() + 1); if (laborable(d)) n--; } return d; };
function entrega(ahora = enMadrid(), cp = '28001', extra = 0) { // sale hoy si es laborable y antes de las 16 h
  const sale = laborable(ahora) && ahora.getHours() < 16 ? ahora : siguiente(ahora);
  return siguiente(sale, (lejos(cp) ? 4 : 1) + extra);
}
let LOC = 'es-ES'; // lo cambia el selector de idioma
const fecha = (d, corta) => d.toLocaleDateString(LOC, corta ? { weekday: 'short', day: 'numeric', month: 'short' } : { weekday: 'long', day: 'numeric', month: 'long' });

const movilOk = t => /^(\+34|0034)?[67]\d{8}$/.test(t.replace(/[\s.-]/g, ''));
const correoOk = t => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t.trim());
function nifOk(t) { // CIF, NIF y NIE con su dígito de control
  t = t.toUpperCase().replace(/[\s.-]/g, '');
  if (/^[XYZ\d]\d{7}[A-Z]$/.test(t)) return 'TRWAGMYFPDXBNJZSQVHLCKE'[+t.slice(0, 8).replace(/^[XYZ]/, l => 'XYZ'.indexOf(l)) % 23] === t[8];
  if (!/^[ABCDEFGHJNPQRSUVW]\d{7}[\dA-J]$/.test(t)) return false;
  let s = 0; for (let i = 1; i < 8; i++) { let n = +t[i]; if (i % 2) { n *= 2; n = n > 9 ? n - 9 : n; } s += n; }
  const c = (10 - (s % 10)) % 10, letra = 'JABCDEFGHI'[c], u = t[8];
  return 'PQRSNW'.includes(t[0]) ? u === letra : 'ABEH'.includes(t[0]) ? u === String(c) : u === letra || u === String(c);
}
// tres plazos en céntimos: la suma es siempre el total exacto
const plazos = t => { const c = Math.round(t * 100), n = Math.floor(c / 3); return [c - 2 * n, n, n]; };

// Fotografías reales de Wikimedia Commons: título, autor, licencia, enlace a la licencia, página de la foto
const CREDITOS = [
  ["Cosmic Orange iPhone 17 Pro Max", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Cosmic_Orange_iPhone_17_Pro_Max.jpg"],
  ["Deep Blue iPhone 17 Pro Max", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Deep_Blue_iPhone_17_Pro_Max.jpg"],
  ["Silver iPhone 17 Pro Max", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Silver_iPhone_17_Pro_Max.jpg"],
  ["Black iPhone 17", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Black_iPhone_17.jpg"],
  ["Lavender iPhone 17", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Lavender_iPhone_17.jpg"],
  ["Mist Blue iPhone 17", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Mist_Blue_iPhone_17.jpg"],
  ["Sage iPhone 17", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Sage_iPhone_17.jpg"],
  ["White iPhone 17", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:White_iPhone_17.jpg"],
  ["IPhone 16 Ultramarine Rear", "Padgriffin", "CC BY 4.0", "https://creativecommons.org/licenses/by/4.0", "https://commons.wikimedia.org/wiki/File:IPhone_16_Ultramarine_Rear.png"],
  ["Rear view of the Samsung Galaxy S25 Ultra smartphone", "HuangWending18072009", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:Rear_view_of_the_Samsung_Galaxy_S25_Ultra_smartphone.jpg"],
  ["IPhone 15 6.1\"", "IPHONE 15", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:IPhone_15_6.1%22.jpg"],
  ["Back of iPhone 15", "ThePhotoGraphIc", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Back_of_iPhone_15.jpg"],
  ["IPhone 14 Pro - black", "Ssu", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:IPhone_14_Pro_-_black.jpg"],
  ["Google Pixel 8 Rose rear", "IXTA9839", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0", "https://commons.wikimedia.org/wiki/File:Google_Pixel_8_Rose_rear.jpg"],
  ["IPhone 16 packaging (2025-12-01)", "Olgierd Rudak", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:IPhone_16_packaging_(2025-12-01).jpg"],
  ["IPhone 17 launch at Apple TRX Malaysia 77", "Ahmad Ali Karim", "CC0", "https://creativecommons.org/publicdomain/zero/1.0/deed.en", "https://commons.wikimedia.org/wiki/File:IPhone_17_launch_at_Apple_TRX_Malaysia_77.jpg"]
];
