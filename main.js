const productos = [
  {
    id: 1,
    nombre: "celular",
    stock: 4,
    enOferta: false,
    marca: "nokia",
    precio: 500,
  },
  {
    id: 2,
    nombre: "tablet",
    stock: 7,
    enOferta: false,
    marca: "samsung",
    precio: 100,
  },
  {
    id: 3,
    nombre: "telefono",
    stock: 5,
    enOferta: true,
    marca: "motorola",
    precio: 300,
  },
  {
    id: 4,
    nombre: "computadora",
    stock: 9,
    enOferta: false,
    marca: "samsung",
    precio: 700,
  },
  {
    id: 5,
    nombre: "iphone promax",
    stock: 8,
    enOferta: true,
    marca:"samsung",
    precio: 900,
  },
  {
    id: 6,
    nombre: "auriculares",
    stock: 3,
    enOferta: false,
    marca:"redmi",
    precio: 700,
  },

  {
    id: 7,
    nombre: "microfono",
    stock: 3,
    enOferta: false,
    marca:"redmi",
    precio: 700,
  },
  {
    id: 8,
    nombre: "parlate",
    stock: 3,
    enOferta: false,
    marca:"redmi",
    precio: 700,
  },
  {
    id: 9,
    nombre: "teclado",
    stock: 3,
    enOferta: false,
    marca:"redmi",
    precio: 700,
  },
    {id: 10,
    nombre: "pantalla",
    stock: 3,
    enOferta: false,
    marca:"redmi",
    precio: 700,
  },
      



];



const renderizarProductos = () =>{
    let contenedor3 = document.querySelector(".productos");
    let htmlArmamosElString = "";

  
    productos.forEach(  (PRODUCTO )=>{  
        htmlArmamosElString += `
        <div class="productojava">
            <h3>${PRODUCTO.nombre}</h3>
            <p>Precio $${PRODUCTO.precio}</p>
            <button onclick="agregarCarrito( ${PRODUCTO.id} )"> agregar al carrito </button>  

        </div>
        ` ;
    });

    contenedor3.innerHTML = htmlArmamosElString;

};
//llamamos a la funcion
renderizarProductos(); 



let carrito = JSON.parse(localStorage.getItem("carrito")) || []; 

const agregarCarrito = ( idDelProducto )=>{
    
    let productoEncontrado= productos.find( (PRODUCTO) => PRODUCTO.id === idDelProducto); //usamos la funcion find para que me recorrar el array
    console.log(productoEncontrado); //mostramos el producto encontrado 
    carrito.push( productoEncontrado );//mandamos al productoEncontrado a la variable array "carrito"
    localStorage.setItem("carrito", JSON.stringify(carrito) ); //transfromamos al objeto en string y lo guardamos en el localStorage con el nomnre de "carrito"
} 



// Función para buscar productos
function buscarProducto(nombre) {
  const resultados = productos.filter(p =>
    p.nombre.toLowerCase().includes(nombre.toLowerCase())
  );
  mostrarResultadosBusqueda(resultados);
}

// Función para mostrar los resultados en el DOM
function mostrarResultadosBusqueda(resultados) {
  const contenedor = document.getElementById("resultadosBusqueda");
  contenedor.innerHTML = "";

  if (resultados.length === 0) {
    contenedor.innerHTML = "<p>❌ No se encontraron productos.</p>";
    return;
  }

  resultados.forEach((p) => {
    const div = document.createElement("div");
    div.classList.add("producto");
    div.innerHTML = `✅ ${p.nombre} está disponible por $${p.precio}`;;
    contenedor.appendChild(div);
  });
}

// Evento para el formulario de búsqueda
document.getElementById("formBuscar").addEventListener("submit", (e) => {
  e.preventDefault();
  const busqueda = document.getElementById("inputBuscar").value;
  buscarProducto(busqueda);
});

//---------------boton 
let tituloApp = document.getElementById("titulo");
let botonAgregarClaseColor = document.getElementById("boton-agregar-color");
console.log(botonAgregarClaseColor); //siempre mostramos lo que traemos, solo para ver si trajimos el elemento correcto, luego borramos el log



botonAgregarClaseColor.addEventListener("click", ()=>{ //metodo que es para el boton que poner color negro
        tituloApp.classList.add("color"); //le agregamos esta clase(color) a html 
});

//ahora vamos a traer el otro boton "boton-quitar-color", 
let botonQuitarClaseColor = document.getElementById("boton-quitar-color");

botonQuitarClaseColor.addEventListener("click",()=>{ //metodo que es para que el boton que remueve y quita el color oscuro
    tituloApp.classList.remove("color"); //quitamos la clase "color", entonces se quitara el color que le pusimos
})