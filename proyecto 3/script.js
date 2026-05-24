// =========================
// inici
// =========================

const claseA = document.getElementById("claseA");
const claseB = document.getElementById("claseB");
const claseC = document.getElementById("claseC");

const rangoInicio = document.getElementById("rangoInicio");
const rangoFin = document.getElementById("rangoFin");

const ip1 = document.getElementById("ip1");
const ip2 = document.getElementById("ip2");
const ip3 = document.getElementById("ip3");
const ip4 = document.getElementById("ip4");

const cantidad = document.getElementById("cantidad");

const btnVerificar = document.getElementById("btnVerificar");
const btnGenerar = document.getElementById("btnGenerar");
const btnEliminar = document.getElementById("btnEliminar");

const tabla = document.getElementById("tablaResultado");

ip1.disabled = true;
ip2.disabled = true;
ip3.disabled = true;
ip4.disabled = true;

btnVerificar.disabled = true;

cantidad.disabled = true;

btnGenerar.disabled = true;


function habilitarIP(){

    ip1.disabled = false;
    ip2.disabled = false;
    ip3.disabled = false;
    ip4.disabled = false;

    btnVerificar.disabled = false;

}


claseA.addEventListener("click", () => {

    rangoInicio.value = "1.0.0.0";
    rangoFin.value = "126.255.255.255";

    habilitarIP();

});


claseB.addEventListener("click", () => {

    rangoInicio.value = "128.0.0.0";
    rangoFin.value = "191.255.255.255";

    habilitarIP();

});

claseC.addEventListener("click", () => {

    rangoInicio.value = "192.0.0.0";
    rangoFin.value = "223.255.255.255";

    habilitarIP();

});

btnVerificar.addEventListener("click", () => {

    let n1 = Number(ip1.value);
    let n2 = Number(ip2.value);
    let n3 = Number(ip3.value);
    let n4 = Number(ip4.value);

    // OCTETO 1

    if(n1 < 0 || n1 > 255 || ip1.value === ""){
        alert("Error en el octeto 1");
        return;
    }

    // OCTETO 2

    if(n2 < 0 || n2 > 255 || ip2.value === ""){
        alert("Error en el octeto 2");
        return;
    }

    // OCTETO 3

    if(n3 < 0 || n3 > 255 || ip3.value === ""){
        alert("Error en el octeto 3");
        return;
    }

    // OCTETO 4

    if(n4 < 0 || n4 > 255 || ip4.value === ""){
        alert("Error en el octeto 4");
        return;
    }


    if(claseA.checked){

        if(n1 >= 1 && n1 <= 126){

            alert("IP correcta Clase A");

        }else{

            alert("La IP no pertenece a la Clase A");
            return;

        }

    }

    if(claseB.checked){

        if(n1 >= 128 && n1 <= 191){

            alert("IP correcta Clase B");

        }else{

            alert("La IP no pertenece a la Clase B");
            return;

        }

    }

    if(claseC.checked){

        if(n1 >= 192 && n1 <= 223){

            alert("IP correcta Clase C");

        }else{

            alert("La IP no pertenece a la Clase C");
            return;

        }

    }

    cantidad.disabled = false;

    btnGenerar.disabled = false;

});


btnGenerar.addEventListener("click", () => {

    tabla.innerHTML = "";

    let subredes = Number(cantidad.value);

    if(subredes <= 0){

        alert("Ingrese cantidad válida");
        return;

    }

    let n = 0;
    let potencia = 1;

    while(potencia < subredes){

        n++;
        potencia = 2 ** n;

    }

    let mascara = 256 - (2 ** (8 - n));

    let salto = 256 - mascara;

    let red = 0;

    for(let i = 1; i <= subredes; i++){

        let direccion = "";
        let mask = "";
        let primera = "";
        let ultima = "";
        let broadcast = "";


        if(claseC.checked){

            direccion = `${ip1.value}.${ip2.value}.${ip3.value}.${red}`;

            mask = `255.255.255.${mascara}`;

            primera = `${ip1.value}.${ip2.value}.${ip3.value}.${red + 1}`;

            ultima = `${ip1.value}.${ip2.value}.${ip3.value}.${red + salto - 2}`;

            broadcast = `${ip1.value}.${ip2.value}.${ip3.value}.${red + salto - 1}`;

        }

        if(claseB.checked){

            direccion = `${ip1.value}.${ip2.value}.${red}.0`;

            mask = `255.255.${mascara}.0`;

            primera = `${ip1.value}.${ip2.value}.${red}.1`;

            ultima = `${ip1.value}.${ip2.value}.${red + salto - 1}.254`;

            broadcast = `${ip1.value}.${ip2.value}.${red + salto - 1}.255`;

        }

        if(claseA.checked){

            direccion = `${ip1.value}.${red}.0.0`;

            mask = `255.${mascara}.0.0`;

            primera = `${ip1.value}.${red}.0.1`;

            ultima = `${ip1.value}.${red + salto - 1}.255.254`;

            broadcast = `${ip1.value}.${red + salto - 1}.255.255`;

        }

        tabla.innerHTML += `

            <tr>

                <td>${i}</td>
                <td>${direccion}</td>
                <td>${mask}</td>
                <td>${primera}</td>
                <td>${ultima}</td>
                <td>${broadcast}</td>

            </tr>

        `;

        red += salto;

    }

});

btnEliminar.addEventListener("click", () => {

    ip1.value = "";
    ip2.value = "";
    ip3.value = "";
    ip4.value = "";

    cantidad.value = "";

    tabla.innerHTML = "";

    rangoInicio.value = "";
    rangoFin.value = "";

    claseA.checked = false;
    claseB.checked = false;
    claseC.checked = false;

    ip1.disabled = true;
    ip2.disabled = true;
    ip3.disabled = true;
    ip4.disabled = true;

    btnVerificar.disabled = true;

    cantidad.disabled = true;

    btnGenerar.disabled = true;

});