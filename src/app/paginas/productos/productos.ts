import { Component } from '@angular/core';
import { Producto } from '../../../models/productos';
import { CommonModule } from '@angular/common';
import { Carrito } from '../../servicios/carrito';

@Component({
  selector: 'app-productos',
  imports: [CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  constructor(
    private carritoService: Carrito
  ){}

  Productos: Producto[] = [

    {
      id: 1,
      nombre: "fideos",
      marca: "marolio",
      descripcion: "pastas finas don vicente",
      precio: 2300,
      stock: 9,
      imagen:"https://cordoba.dipa.ar/39060-large_default/fideos-don-vicente-caserito-500gr.jpg",
      categoria: "almacen",
      disponibilidad: true,
  },
   {
      id: 2,
      nombre: "arroz",
      marca: "marolio",
      descripcion: "arroz blanco gallo oro",
      precio: 1500,
      stock: 10,
      imagen:"https://th.bing.com/th/id/R.53b3006d9ea9203451d80c58304331fc?rik=nPMvgnk8nAMdfA&pid=ImgRaw&r=0",
      categoria: "almacen",
      disponibilidad: true,
  },
   {
      id: 3,
      nombre: "alfajor rasta",
      marca: "marolio",
      descripcion: "alfajor ",
      precio: 1300,
      stock: 9,
      imagen:"https://catalog.alimentosaustrales.com/wp-content/uploads/2025/07/DRTALF070_2.jpg",
      categoria: "almacen",
      disponibilidad: true,
  },
   {
      id: 4,
      nombre: "lucchettinis",
      marca: "marolio",
      descripcion: "luchetti de jamon y queso",
      precio: 1800,
      stock: 9,
      imagen:"https://www.almacendelsol.com.ar/wp-content/uploads/2021/09/7790070317452.jpg",
      categoria: "almacen",
      disponibilidad: true,
  },
   {
      id: 5,
      nombre: "dulce de leche",
      marca: "La serenisima",
      descripcion: "dulce de leche clasico",
      precio: 2000,
      stock: 5,
      imagen:"https://www.supereldesafio.com.ar/wp-content/uploads/2020/10/1713-LA-SERENISIMA-DULCE-DE-LECHE-CLASICO-400-GR-2048x2048.png",
      categoria: "almacen",
      disponibilidad: true,
  },
   {
      id: 6,
      nombre: "saladix de pizza",
      marca: "marolio",
      descripcion: "snack salado de varios sabores",
      precio: 1400,
      stock: 9,
      imagen:"https://elnenearg.vtexassets.com/arquivos/ids/157591-800-auto?v=637948245678530000&width=800&height=auto&aspect=true",
      categoria: "almacen",
      disponibilidad: true,
  },
  {
     id: 7,
      nombre: "Mayonesa",
      marca: "Natura",
      descripcion: "Mayonesa clasica 250g",
      precio: 1600,
      stock: 12,
      imagen:"https://carrefourar.vtexassets.com/arquivos/ids/359574/7791866001364_E02.jpg?v=638258195873930000",
      categoria: "almacen",
      disponibilidad:true,
  },
{
     id: 8,
      nombre: "mayonesa Hellmann's",
      marca: "Hellmann's ",
      descripcion: "Mayonesa clasica de 250g",
      precio: 1600,
      stock:20,
      imagen:"https://tse3.mm.bing.net/th/id/OIP.7gq2dQp2qOxf4QJRGaaVUgHaHa?r=0&cb=thfvnext&rs=1&pid=ImgDetMain&o=7&rm=3",
      categoria: "almacen",
      disponibilidad:true,
  },
{
     id: 9,
      nombre: "Ketchup",
      marca: "Natura",
      descripcion: "ketchup clasica de 250g",
      precio: 1600,
      stock: 23,
      imagen:"https://carrefourar.vtexassets.com/arquivos/ids/359562/7791866000381_E02.jpg?v=638258190859200000",
      categoria: "almacen",
      disponibilidad:true,
  },
  
  {
     id: 10,
      nombre: "Bizcochos",
      marca: "Don satur",
      descripcion: "bizcochos salados",
      precio: 1600,
      stock: 19,
      imagen:"https://m.media-amazon.com/images/I/51XHv1cU4fL._SL1000_.jpg",
      categoria: "almacen",
      disponibilidad:true,
  },
  

  ]

   agregarcarrito(p:Producto){
    this.carritoService.agregaralcarro(p);
   }
   
}
