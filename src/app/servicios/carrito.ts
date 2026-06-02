import { Injectable } from "@angular/core";
import { Producto } from "../../models/productos";
import { producerUpdatesAllowed } from "@angular/core/primitives/signals";

@Injectable({
  providedIn: "root",
})
export class Carrito {
  carrito: Producto[] = [];

  agregaralcarro(p: Producto) {
    this.carrito.push(p); //push() agrega al final del arreglo
  }

  obtenerProducto() {
    return this.carrito; //return devuelve el arreglo completo
  }

  
  
}
