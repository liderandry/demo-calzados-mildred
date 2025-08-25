import Vendedor from "./Vendedor";
import Zapateria from "./Zapateria";

// Crear instancia de la zapatería
const zapateria = new Zapateria();

// Datos de los vendedores: [código, sueldo base, monto vendido]
const datosVendedores: [string, number, number][] = [
  ["V001", 150, 4000],
  ["V002", 130, 2000],
  ["V003", 140, 4750],
  ["V004", 155, 3850]
];

// Agregar vendedores a la zapatería
datosVendedores.forEach(([codigo, sueldoBase, montoVendido]) => {
  const vendedor = new Vendedor(codigo, sueldoBase, montoVendido);
  zapateria.agregarVendedor(vendedor);
});

// Generar y mostrar el reporte
const reporte = zapateria.generarReporte();
const salida = document.getElementById('salida');

if (salida) {
  reporte.forEach(linea => {
    const elemento = document.createElement('p');
    elemento.textContent = linea;
    salida.appendChild(elemento);
  });
}

// Mostrar datos de entrada
const datosEntrada = document.createElement('div');
datosEntrada.innerHTML = '<h3>Datos de entrada:</h3>';
datosVendedores.forEach(([codigo, sueldoBase, montoVendido]) => {
  datosEntrada.innerHTML += `(${codigo}, ${sueldoBase}, ${montoVendido}) `;
});
salida?.appendChild(datosEntrada);
