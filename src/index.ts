/** CALZADOS MILDRED
 * Calzados “Mildred” establece las siguientes políticas para sus vendedores:
 * un sueldo base y cada vendedor tendrá una comisión del 25% sobre el monto
 * vendido. De cada empleado se sabe: su código y monto vendido. Se requiere
 * un programa que muestre por Vendedor: Sueldo Obtenido y por la Zapatería:
 * b) Promedio de Ventas y la mayor venta realizada.
 * Ejemplo:
 * Sean los siguientes datos del vendedor (código del vendedor, sueldo base y monto vendido)
 * (V001,150, 4000) (V002,130,2000) (V003,140,4750) (V004,155,3850)
 * Sueldo obtenido por el V001 es 1150
 * Sueldo obtenido por el V002 es 630
 * Sueldo obtenido por el V003 es 1327.50
 * Sueldo obtenido por el V003 es 1117.50
 * Promedio de ventas 3650
 * Mayor venta realizada 4750
 */

import Cl_vendedor from "./Cl_vendedor.js";
import Cl_zapateria from "./Cl_zapateria.js";

let vendedor1: Cl_vendedor = new Cl_vendedor("V001", 150, 4000);
let vendedor2: Cl_vendedor = new Cl_vendedor("V002", 130, 2000);
let vendedor3: Cl_vendedor = new Cl_vendedor("V003", 140, 4750);
let vendedor4: Cl_vendedor = new Cl_vendedor("V004", 155, 3850);

let zapateria: Cl_zapateria = new Cl_zapateria();

zapateria.procesarVendedor(vendedor1);
zapateria.procesarVendedor(vendedor2);
zapateria.procesarVendedor(vendedor3);
zapateria.procesarVendedor(vendedor4);

let salida: HTMLElement | null = document.getElementById("salida");

if (salida) {
  salida.innerHTML += `<p>Sueldo obtenido por el ${
    vendedor1.codigo
  } es ${vendedor1.sueldoObtenido()}</p>`;
  salida.innerHTML += `<p>Sueldo obtenido por el ${
    vendedor2.codigo
  } es ${vendedor2.sueldoObtenido()}</p>`;
  salida.innerHTML += `<p>Sueldo obtenido por el ${
    vendedor3.codigo
  } es ${vendedor3.sueldoObtenido()}</p>`;
  salida.innerHTML += `<p>Sueldo obtenido por el ${
    vendedor4.codigo
  } es ${vendedor4.sueldoObtenido()}</p>`;
  salida.innerHTML += `<p>Promedio de ventas ${zapateria.promedioVentas()}</p>`;
  salida.innerHTML += `<p>Mayor venta realizada ${zapateria.mayorVenta()}</p>`;
} else {
  console.log("No se encontró el elemento con el id 'salida'");
}
