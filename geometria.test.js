const Geometria = require('./geometria');

describe('Pruebas de Círculo', () => {
    test('Debería calcular el área correctamente', () => {
        expect(Geometria.areaCirculo(5)).toBeCloseTo(78.54, 1);
    });

    test('Debería lanzar error con radio negativo', () => {
        expect(() => Geometria.areaCirculo(-1)).toThrow("El radio no puede ser negativo");
    });
});

describe('Pruebas de Rectángulo', () => {
    test('Debería calcular el área de 5x10 como 50', () => {
        expect(Geometria.areaRectangulo(5, 10)).toBe(50);
    });

    test('Debería calcular el perímetro correctamente', () => {
        expect(Geometria.perimetroRectangulo(5, 10)).toBe(30);
    });
});

describe('Pruebas de Triángulo', () => {
    test('Debería calcular el área correctamente', () => {
        expect(Geometria.areaTriangulo(10, 5)).toBe(25);
    });

    test('Debería calcular el perímetro sumando sus lados', () => {
        expect(Geometria.perimetroTriangulo(3, 4, 5)).toBe(12);
    });
});