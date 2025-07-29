export default class Cl_zapateria {
    constructor() {
        this.acMontoVendido = 0;
        this.cntVendedores = 0;
        this.mayVenta = 0;
    }
    procesarVendedor(v) {
        this.acMontoVendido += v.montoVendido;
        this.cntVendedores += 1;
        if (v.montoVendido > this.mayVenta)
            this.mayVenta = v.montoVendido;
    }
    promedioVentas() {
        return this.acMontoVendido / this.cntVendedores;
    }
    mayorVenta() {
        return this.mayVenta;
    }
}
