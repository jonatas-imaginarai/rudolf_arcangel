import mielPhoto from '../../assets/img/products/miel-removebg.png'
import mermeladaPhoto from '../../assets/img/products/mermelada.webp'
import aceitunasPhoto from '../../assets/img/products/aceitunas-removebg.webp'
import panPhoto from '../../assets/img/products/pan-removebg.webp'
import yerbaPhoto from '../../assets/img/products/yerba-mate-removebg.webp'
import polentaPhoto from '../../assets/img/products/polenta-removebg.webp'
import aceitePhoto from '../../assets/img/products/aceite-removebg.webp'


type Producto = {
    id: number,
    nombre: string,
    category: string,
    precio: number,
    imagen: string
}

export const productObject: Producto[] = [
    {
    id: 1,
    nombre: "Miel",
    precio: 6000,
    category: "Conservas",
    imagen: mielPhoto,
  },
  {
    id: 2,
    nombre: "Mermelada",
    precio: 5000,
    category: "Conservas",
    imagen: mermeladaPhoto,
  },
   {
    id: 3,
    nombre: "Aceitunas",
    precio: 7000,
    category: "Miel",
    imagen: aceitunasPhoto,
  },
  {
    id: 4,
    nombre: 'Pan',
    precio: 7000,
    category: "Granos y Harinas",
    imagen: panPhoto,
  },
  {
    id: 5,
    nombre: "Yerba Mate",
    precio: 6000,
    category: "Bebidas",
    imagen: yerbaPhoto,
  },
  {
    id: 6,
    nombre: "Polenta",
    precio: 4000,
    category: "Huevos y Lácteos",
    imagen: polentaPhoto,
  },
  {
    id: 7,
    nombre: 'au au',
    precio: 30000,
    category: "Conservas",
    imagen: aceitePhoto,
  },
  /*{
    id: 8,
    nombre: "Queso Minas Artesanal",
    precio: 38.0,
    category: "Huevos y Lácteos",
    imagen: "/images/queso-minas-artesanal.jpg",
  },
  {
    id: 9,
    nombre: "Chocolate 70% Cacao Nativo",
    precio: 34.9,
    category: "Dulces",
    imagen: "/images/chocolate-cacao-nativo.jpg",
  } */
]