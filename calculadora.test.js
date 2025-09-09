const calcularTotalConIVA = require('./calculadora');

test('calcularTotalConIVA debe devolver 116 cuando el subtotal es 100', () => {
  expect(calcularTotalConIVA(100)).toBeCloseTo(116, 2); 
});
