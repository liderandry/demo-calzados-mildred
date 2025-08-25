import Vendedor from "./Vendedor";

export default class Zapateria {
  private vendedores: Vendedor[] = [];
  private totalVentas: number = 0;
  private mayorVenta: number = 0;

  agregarVendedor(vendedor: Vendedor): void {
    this.vendedores.push(vendedor);
    this.totalVentas += vendedor.montoVendido;
    if (vendedor.montoVendido > this.mayorVenta) {
      this.mayorVenta = vendedor.montoVendido;
    }
  }

  calcularPromedioVentas(): number {
    return this.vendedores.length > 0 
      ? this.totalVentas / this.vendedores.length 
      : 0;
  }

  obtenerMayorVenta(): number {
    return this.mayorVenta;
  }

  generarReporte(): string[] {
    const reporte: string[] = [];
    
    // Sueldos de cada vendedor
    this.vendedores.forEach(vendedor => {
      const sueldo = vendedor.calcularSueldo();
      reporte.push(`Sueldo obtenido por el ${vendedor.codigo} es ${sueldo.toFixed(2)}`);
    });

    // Datos de la zapatería
    reporte.push(`\nPromedio de ventas: ${this.calcularPromedioVentas().toFixed(2)}`);
    reporte.push(`Mayor venta realizada: ${this.obtenerMayorVenta().toFixed(2)}`);

    return reporte;
  }
}
