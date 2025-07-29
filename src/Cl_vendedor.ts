export default class Cl_vendedor {
  private _codigo: string = "";
  private _montoVendido: number = 0;
  private _sueldoBase: number = 0;
  constructor(c: string, s: number, m: number) {
    this.codigo = c;
    this.sueldoBase = s;
    this.montoVendido = m;
  }
  set codigo(c: string) {
    this._codigo = c;
  }
  get codigo(): string {
    return this._codigo;
  }
  set sueldoBase(s: number) {
    this._sueldoBase = +s;
  }
  get sueldoBase(): number {
    return this._sueldoBase;
  }
  set montoVendido(m: number) {
    this._montoVendido = +m;
  }
  get montoVendido(): number {
    return this._montoVendido;
  }
  sueldoObtenido(): number {
    return this.sueldoBase + this.montoVendido * 0.25;
  }
}
