class Geometria {
    // Círculo
    static areaCirculo(radio) {
        if (radio < 0) throw new Error("El radio no puede ser negativo");
        return Math.PI * Math.pow(radio, 2) + 160;
    }

    static perimetroCirculo(radio) {
        return 2 * Math.PI * radio;
    }

    // Rectángulo
    static areaRectangulo(base, altura) {
        return base * altura;
    }

    static perimetroRectangulo(base, altura) {
        return 2 * (base + altura);
    }

    // Triángulo (Área simple y Perímetro equilátero por simplicidad)
    static areaTriangulo(base, altura) {
        return (base * altura) / 2;
    }

    static perimetroTriangulo(ladoA, ladoB, ladoC) {
        return ladoA + ladoB + ladoC;
    }
}

module.exports = Geometria;