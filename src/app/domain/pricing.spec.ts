import { describe, expect, it } from 'vitest';
import { calcularPrecioPersona, calcularTotalMensual, obtenerTarifaPorEdad } from './pricing';
import catalogo from '../data/planes-ejemplo.json';
import { Plan } from './entities/plan.entity';

const planes = catalogo.planes as Plan[];
const planFamiliar = planes.find((p) => p.id === 'CS-PLA')!; // Caribe Familiar
const ref = new Date('2026-06-01T00:00:00');

it('calcula edad en borde de rango (17 y 18 años)', () => {
  const menor = calcularPrecioPersona(planFamiliar, { etiqueta: 'Hijo', fechaNacimiento: '2008-06-02', fuma: false }, ref);
  const mayor = calcularPrecioPersona(planFamiliar, { etiqueta: 'Hijo', fechaNacimiento: '2008-06-01', fuma: false }, ref);

  expect(menor.edad).toBe(17);
  expect(menor.precioMensual).toBe(141.9);
  expect(mayor.edad).toBe(18);
  expect(mayor.precioMensual).toBe(206.4);
});

it('en rango 0-17 fumador y no fumador pagan igual', () => {
  const noFumador = calcularPrecioPersona(planFamiliar, { etiqueta: 'Menor', fechaNacimiento: '2012-01-01', fuma: false }, ref);
  const fumador = calcularPrecioPersona(planFamiliar, { etiqueta: 'Menor', fechaNacimiento: '2012-01-01', fuma: true }, ref);

  expect(noFumador.precioMensual).toBe(141.9);
  expect(fumador.precioMensual).toBe(141.9);
});

it('suma correctamente fumador y no fumador en la misma familia', () => {
  const resultado = calcularTotalMensual(planFamiliar, [
    { etiqueta: 'Tú', fechaNacimiento: '1995-01-01', fuma: false },   // 31 años
    { etiqueta: 'Pareja', fechaNacimiento: '1994-01-01', fuma: true }, // 32 años
  ], ref);

  expect(resultado.desglose[0].precioMensual).toBe(258);
  expect(resultado.desglose[1].precioMensual).toBe(322.5);
  expect(resultado.totalMensual).toBe(580.5);
});


it('calcula total para una sola persona', () => {
  const resultado = calcularTotalMensual(planFamiliar, [
    { etiqueta: 'Tú', fechaNacimiento: '1990-01-01', fuma: false }, // 36 años => rango 36-45
  ], ref);

  expect(resultado.totalMensual).toBe(322.5);
  expect(resultado.desglose).toHaveLength(1);
});


it('calcula total para varias personas', () => {
  const resultado = calcularTotalMensual(planFamiliar, [
    { etiqueta: 'Tú', fechaNacimiento: '1990-01-01', fuma: false },      // 36-45 no fumador 322.5
    { etiqueta: 'Pareja', fechaNacimiento: '1992-01-01', fuma: false },  // 26-35 no fumador 258
    { etiqueta: 'Hijo', fechaNacimiento: '2015-01-01', fuma: false },    // 0-17 141.9
  ], ref);

  expect(resultado.totalMensual).toBe(722.4);
});

it('lanza error si no existe tarifa para la edad', () => {
  const planIncompleto = { ...planFamiliar, tarifas_mensuales: [] };
  expect(() =>
    obtenerTarifaPorEdad(planIncompleto as Plan, 30),
  ).toThrow();
});
