import Cl_vendedor from "./Cl_vendedor";

export default class Cl_zapateria {
  private acMontoVendido: number = 0;
  private cntVendedores: number = 0;
  private mayVenta: number = 0;
  constructor() {}
  procesarVendedor(v: Cl_vendedor) {
    this.acMontoVendido += v.montoVendido;
    this.cntVendedores += 1;
    if (v.montoVendido > this.mayVenta) 
      this.mayVenta = v.montoVendido;
  }
  promedioVentas(): number {
    return this.acMontoVendido / this.cntVendedores;
  }
  mayorVenta(): number {
    return this.mayVenta;
  }
}
