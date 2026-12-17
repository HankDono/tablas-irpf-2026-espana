// Ejemplo educativo: cuota estatal progresiva con los tramos de tramos-irpf-2026.json
import { readFileSync } from 'node:fs';

const datos = JSON.parse(readFileSync(new URL('./tramos-irpf-2026.json', import.meta.url), 'utf8'));
const base = 30000; // base liquidable en EUR (ejemplo)

let cuota = 0;
for (const t of datos.tramosEstatales) {
  const hasta = t.hasta ?? Infinity;
  if (base <= t.desde) break;
  const enTramo = Math.min(base, hasta) - t.desde;
  const importe = enTramo * (t.tipoPct / 100);
  cuota += importe;
  console.log(t.desde + ' - ' + (t.hasta ?? 'en adelante') + ' EUR al ' + t.tipoPct + '% : ' + importe.toFixed(2) + ' EUR');
}
console.log('Cuota estatal para ' + base + ' EUR: ' + cuota.toFixed(2) + ' EUR');
console.log('Nota: falta la cuota autonomica y las deducciones; esto es solo la parte estatal.');
