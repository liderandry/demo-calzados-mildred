export default class Cl_vendedor {
    constructor(c, s, m) {
        this._codigo = "";
        this._montoVendido = 0;
        this._sueldoBase = 0;
        this.codigo = c;
        this.sueldoBase = s;
        this.montoVendido = m;
    }
    set codigo(c) {
        this._codigo = c;
    }
    get codigo() {
        return this._codigo;
    }
    set sueldoBase(s) {
        this._sueldoBase = +s;
    }
    get sueldoBase() {
        return this._sueldoBase;
    }
    set montoVendido(m) {
        this._montoVendido = +m;
    }
    get montoVendido() {
        return this._montoVendido;
    }
    sueldoObtenido() {
        return this.sueldoBase + this.montoVendido * 0.25;
    }
}
