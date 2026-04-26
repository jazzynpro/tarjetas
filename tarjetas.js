//function crearTarjetas(){
    //para ir acumulando el contenido tiene que ser un string
    
    //let contenido = "";
   // let divTarjetas = document.getElementById("divTarjetas");
    //for(let i=1; i<=5; i++){
   //     contenido = contenido + "<div class= 'item' >" + i + "</div>";
  //      divTarjetas.innerHTML=contenido;
 //   }
//}
function pintarTarjetas(){
    let txtDesde=(document.getElementById("txtDesde")).value;
    let txtHasta=(document.getElementById("txtHasta")).value;
    let txtSalto=(document.getElementById("txtSalto")).value;

    let txtDesdeInt=parseInt(txtDesde);
    let txtHastaInt=parseInt(txtHasta);
    let txtSaltoInt=parseInt(txtSalto);

    let contenido = "";
    let divTarjetas = document.getElementById("divTarjetas");

    for(let i=txtDesdeInt; i<=txtHastaInt; i+=txtSaltoInt){
        contenido = contenido + "<div class= 'item' >" + i + "</div>";  
    }
    divTarjetas.innerHTML=contenido;
}