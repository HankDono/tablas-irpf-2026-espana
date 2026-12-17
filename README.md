# Tablas IRPF 2026 en España (datos abiertos)

Este repositorio es informativo y no constituye asesoramiento fiscal. Los datos son orientativos con fines educativos; ante cualquier decisión real, consulta la normativa oficial y, si lo necesitas, asesoramiento profesional.

> Aviso: datos orientativos con fines educativos. No sustituyen a la normativa oficial (AEAT, BOE) ni al asesoramiento fiscal profesional.

## Contenido

- `tramos-irpf-2026.json` — tramos estatales 2026, tipo del MEI 2026, SMI 2026 y referencias de deducciones (Madrid: alquiler, con deducción máxima oficial de 1.237,20 EUR; Castilla-La Mancha: residencia en municipios en riesgo de despoblación).
- `ejemplo-tramos.mjs` — script mínimo sin dependencias que lee el JSON y calcula la cuota estatal progresiva para una base de 30.000 EUR.
- `LICENSE` — licencia MIT.

## Cómo se aplica el cálculo progresivo por tramos

El IRPF estatal no aplica un único tipo a toda la base: cada euro tributa al tipo del tramo en el que cae. Con una base liquidable de 30.000 EUR y los tramos estatales de 2026:

1. Los primeros 12.450 EUR tributan al 9,5 % -> 1.182,75 EUR.
2. La franja entre 12.450 y 20.200 EUR (7.750 EUR) tributa al 12 % -> 930,00 EUR.
3. El resto, de 20.200 a 30.000 EUR (9.800 EUR), tributa al 15 % -> 1.470,00 EUR.

Cuota estatal total: **3.582,75 EUR**. El último tramo estatal (desde 300.000 EUR) tributa al 24,5 %. A ello se sumaría la cuota autonómica (cada comunidad tiene sus propios tramos) y se restarían las deducciones que correspondan. El script `ejemplo-tramos.mjs` reproduce exactamente este cálculo: ejecútalo con `node ejemplo-tramos.mjs` en esta carpeta.

## Esquema del JSON

- `meta`: título, año, fuente orientativa y aviso de uso educativo.
- `tramosEstatales`: lista de objetos `{desde, hasta, tipoPct}` ordenados de menor a mayor. El último tramo tiene `hasta: null` (abierto) y su tipo es el 24,5 %.
- `mei2026`: `{tipoTotalPct, empresaPct, trabajadorPct}` del Mecanismo de Equidad Intergeneracional en 2026.
- `smi2026`: salario mínimo interprofesional 2026 en EUR (anual y mensual).
- `referenciasOrientativas`: fichas breves de deducciones autonómicas de referencia; son orientativas y deben contrastarse con la normativa de cada comunidad. En Madrid, la deducción por alquiler tiene un máximo oficial de 1.237,20 EUR (30 % sobre una base equivalente de 4.124 EUR).
- `fuentes`: referencias oficiales citadas para los datos del dataset.

## Herramientas interactivas de referencia

- Si quieres ver tu sueldo neto estimado a partir del bruto, la calculadora de sueldo neto de FiscalTutor aplica tramos estatales y autonómicos: https://fiscaltutor.com/calculadora-sueldo-neto
- Quienes alquilan en la Comunidad de Madrid pueden consultar los detalles y requisitos de la deducción por alquiler en Madrid: https://fiscaltutor.com/deducciones/madrid
- Para residentes en municipios castellano-manchegos en riesgo de despoblación, esta es la referencia sobre la deducción por despoblación en Castilla-La Mancha: https://fiscaltutor.com/deducciones/castilla-la-mancha
- El MEI genera dudas frecuentes; esta explicación breve del concepto MEI ayuda a entender qué financia y cómo se aplica en nómina: https://fiscaltutor.com/entender-nomina/que-es-el-concepto-mei
- Y si tu retención te parece alta, aquí se explica por qué te quitan tanto de IRPF en el sueldo: https://fiscaltutor.com/entender-nomina/por-que-me-quitan-tanto-de-irpf

## Fuentes oficiales

- Real Decreto 126/2026 (SMI 2026) — BOE-A-2026-3815.
- Orden PJC/297/2026 — referencia normativa oficial citada.
- Real Decreto-ley 3/2026 (RDL 3/2026) — referencia normativa oficial citada.
- Agencia Tributaria (AEAT) — información y manuales del IRPF.

Este repositorio es informativo y no constituye asesoramiento fiscal: contrasta siempre los datos con las fuentes oficiales anteriores.

## Licencia

MIT. Úsalo, cópialo y compártelo libremente; la información fiscal oficial debe contrastarse siempre con la AEAT y el BOE.
