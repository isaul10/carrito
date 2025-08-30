

let productosDelCarrito = JSON.parse(localStorage.getItem("carrito")  || "[]" );//pusimos una condicion de que si no encuentra el elemento entonces me inicializa como un array vacio, entonces el array es un truty para que no me devuleva un undefine
console.log(productosDelCarrito);

const renderizarProductos = () =>{
    
    let contenedor = document.querySelector(".productos-carrito");
    let htmlArmamosElString = ""; 

    productosDelCarrito.forEach(  (PRODUCTO )=>{  
        htmlArmamosElString += `
        <div class="productojava">
            <h3>${PRODUCTO.nombre}</h3> 
            <h5>${PRODUCTO.precio}</h5>
            <button onclick="eliminarPorId(${PRODUCTO.id})"> eliminar del carrito </button>  

        </div>
        ` ;
    });

    contenedor.innerHTML = htmlArmamosElString;

};
//llamamos a la funcion creada anteriormente
renderizarProductos(); 

//funcion limpiar carrito

let botonLimpiar = document.getElementById("limpiar-carrito");
botonLimpiar.addEventListener( "click" , ()=>{
    localStorage.removeItem("carrito");//limpiamos el carrito de el localStorage
    productosDelCarrito = []; //para limpiar el carrito de la paguina, porque ya borramos del localStorage pero no de la paguina
    //llamamos a la funcion renderizar, tambien para limpiar
    renderizarProductos();
});




//------------------AHORA LE VAMOS A DAR FUNCION AL BOTON DE ELIMINAR DEL CARRITO,
const eliminarPorId = ( id )=>{
    console.log(id);
    let arraySinElDelId = productosDelCarrito.filter( (PRODUCTO) => PRODUCTO.id !==id);

    productosDelCarrito = arraySinElDelId;
    localStorage.setItem( "carrito", JSON.stringify(productosDelCarrito));
    renderizarProductos(); //refrescamos el DOM
};





