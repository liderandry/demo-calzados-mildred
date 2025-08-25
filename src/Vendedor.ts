export default class Vendedor {
  constructor(
    private _codigo: string,
    private _sueldoBase: number,
    private _montoVendido: number
  ) {}

  get codigo(): string {
    return this._codigo;
  }

  get sueldoBase(): number {
    return this._sueldoBase;
  }

  get montoVendido(): number {
    return this._montoVendido;
  }

  calcularSueldo(): number {
    return this._sueldoBase + (this._montoVendido * 0.25);
  }
}
