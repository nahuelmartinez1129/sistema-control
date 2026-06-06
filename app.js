// =====================================
// CONTROL DE MERIENDA
// PARTE 1
// =====================================

// =========================
// NAVEGACION
// =========================

function obtenerFechaArgentina(){

    const fecha = new Date();

    const año =
    fecha.getFullYear();

    const mes =
    String(
        fecha.getMonth() + 1
    ).padStart(2,"0");

    const dia =
    String(
        fecha.getDate()
    ).padStart(2,"0");

    return `${año}-${mes}-${dia}`;
}

const botones = document.querySelectorAll(".tab-btn");
const secciones = document.querySelectorAll(".tab-content");

botones.forEach(btn => {

    btn.addEventListener("click", () => {

        botones.forEach(b =>
            b.classList.remove("active")
        );

        secciones.forEach(sec =>
            sec.classList.remove("active")
        );

        btn.classList.add("active");

        document
            .getElementById(
                btn.dataset.tab
            )
            .classList.add("active");
    });
});

// =========================
// DATOS
// =========================

const precios = {
    Tortita:1000,
    Cookie:2000,
    Budin:3500
};

let stock =
JSON.parse(
localStorage.getItem("stock")
) || {
    Tortita:0,
    Cookie:21,
    Budin:5
};

let ventas =
JSON.parse(
localStorage.getItem("ventas")
) || [];

let gastos =
JSON.parse(
localStorage.getItem("gastos")
) || [];

let reinversiones =
JSON.parse(
localStorage.getItem("reinversiones")
) || [];

let cierres =
JSON.parse(
localStorage.getItem("cierres")
) || [];

let cajaInicial =
Number(
localStorage.getItem(
"cajaInicial"
)
) || 0;

// =========================
// GUARDAR
// =========================

function guardarTodo(){

    localStorage.setItem(
        "stock",
        JSON.stringify(stock)
    );

    localStorage.setItem(
        "ventas",
        JSON.stringify(ventas)
    );

    localStorage.setItem(
        "gastos",
        JSON.stringify(gastos)
    );

    localStorage.setItem(
        "reinversiones",
        JSON.stringify(reinversiones)
    );

    localStorage.setItem(
        "cierres",
        JSON.stringify(cierres)
    );

    localStorage.setItem(
        "cajaInicial",
        cajaInicial
    );
}

// =========================
// CAJA INICIAL
// =========================

const formCaja =
document.getElementById(
"formCaja"
);

formCaja?.addEventListener(
"submit",
e => {

    e.preventDefault();

    cajaInicial =
    Number(
        document.getElementById(
            "cajaInicial"
        ).value
    );

    guardarTodo();

    alert(
        "Caja inicial guardada"
    );
});

// =========================
// STOCK
// =========================

const formStock =
document.getElementById(
"formStock"
);

formStock?.addEventListener(
"submit",
e => {

    e.preventDefault();

    const producto =
    document.getElementById(
        "productoStock"
    ).value;

    const cantidad =
    Number(
        document.getElementById(
            "cantidadStock"
        ).value
    );

    stock[producto] += cantidad;

    guardarTodo();

    renderStock();

    if(typeof actualizarDashboard === "function"){
        actualizarDashboard();
    }

    formStock.reset();
});

function renderStock(){

    const tabla =
    document.getElementById(
        "tablaStock"
    );

    if(!tabla) return;

    tabla.innerHTML = "";

    for(let producto in stock){

        tabla.innerHTML += `
        <tr>
            <td>${producto}</td>
            <td>${stock[producto]}</td>
        </tr>
        `;
    }
}

// =========================
// VENTAS
// =========================

const formVenta =
document.getElementById(
"formVenta"
);

formVenta?.addEventListener(
"submit",
e => {

    e.preventDefault();

    const producto =
    document.getElementById(
        "productoVenta"
    ).value;

    const cantidad =
    Number(
        document.getElementById(
            "cantidadVenta"
        ).value
    );

    const total =
    Number(
        document.getElementById(
            "totalVenta"
        ).value
    );

    const metodoPago =
    document.getElementById(
        "metodoPago"
    ).value;

    const envio =
    document.getElementById(
        "envio"
    ).checked;

    const observacion =
    document.getElementById(
        "observacionVenta"
    ).value;

    if(
        cantidad >
        stock[producto]
    ){
        alert(
            "No hay stock suficiente"
        );
        return;
    }

    stock[producto] -= cantidad;

    ventas.push({

        producto,
        cantidad,
        total,
        metodoPago,
        envio,
        observacion,

        fecha:
        obtenerFechaArgentina()

    });

    guardarTodo();

    renderStock();
    renderVentas();

    if(typeof actualizarDashboard === "function"){
        actualizarDashboard();
    }

    formVenta.reset();
});

function renderVentas(){

    const contenedor =
    document.getElementById(
        "historialVentas"
    );

    if(!contenedor) return;

    contenedor.innerHTML = "";

    ventas
    .slice()
    .reverse()
    .forEach(v => {

        contenedor.innerHTML += `
        <div class="item">

            <strong>
            ${v.producto}
            </strong>

            <br>

            Cantidad:
            ${v.cantidad}

            <br>

            Cobrado:
            $${v.total}

            <br>

            Pago:
            ${v.metodoPago}

            <br>

            Envío:
            ${v.envio ? "Sí" : "No"}

            <br>

            ${v.observacion || ""}

            <br>

            ${v.fecha}

        </div>
        `;
    });
}


// =====================================
// PARTE 2
// GASTOS - REINVERSION
// DASHBOARD
// =====================================

// =========================
// GASTOS
// =========================

const formGasto =
document.getElementById(
"formGasto"
);

formGasto?.addEventListener(
"submit",
e => {

    e.preventDefault();

    gastos.push({

        concepto:
        document.getElementById(
            "concepto"
        ).value,

        monto:
        Number(
            document.getElementById(
                "montoGasto"
            ).value
        ),

        fecha:
       obtenerFechaArgentina()

    });

    guardarTodo();

    renderGastos();

    actualizarDashboard();

    formGasto.reset();
});

function renderGastos(){

    const contenedor =
    document.getElementById(
        "historialGastos"
    );

    if(!contenedor) return;

    contenedor.innerHTML = "";

    gastos
    .slice()
    .reverse()
    .forEach(g => {

        contenedor.innerHTML += `
        <div class="item">

            <strong>
            ${g.concepto}
            </strong>

            <br>

            $${g.monto}

            <br>

            ${g.fecha}

        </div>
        `;
    });
}

// =========================
// REINVERSION
// =========================

const formReinversion =
document.getElementById(
"formReinversion"
);

formReinversion?.addEventListener(
"submit",
e => {

    e.preventDefault();

    reinversiones.push({

        monto:
        Number(
            document.getElementById(
                "montoReinversion"
            ).value
        ),

        fecha:
        obtenerFechaArgentina()

    });

    guardarTodo();

    renderReinversion();

    actualizarDashboard();

    formReinversion.reset();
});

function renderReinversion(){

    const contenedor =
    document.getElementById(
        "historialReinversion"
    );

    if(!contenedor) return;

    contenedor.innerHTML = "";

    reinversiones
    .slice()
    .reverse()
    .forEach(r => {

        contenedor.innerHTML += `
        <div class="item">

            Reinversión:

            <strong>
            $${r.monto}
            </strong>

            <br>

            ${r.fecha}

        </div>
        `;
    });
}

// =========================
// DASHBOARD
// =========================

function actualizarDashboard(){

    const ventasTotales =
    ventas.reduce(
        (acc,v)=>
        acc+v.total,
        0
    );

    const gastosTotales =
    gastos.reduce(
        (acc,g)=>
        acc+g.monto,
        0
    );

    const reinversionTotal =
    reinversiones.reduce(
        (acc,r)=>
        acc+r.monto,
        0
    );

    const efectivoTotal =
    ventas
    .filter(
        v =>
        v.metodoPago ===
        "efectivo"
    )
    .reduce(
        (acc,v)=>
        acc+v.total,
        0
    );

    const transferenciaTotal =
    ventas
    .filter(
        v =>
        v.metodoPago ===
        "transferencia"
    )
    .reduce(
        (acc,v)=>
        acc+v.total,
        0
    );

    const enviosTotal =
    ventas.filter(
        v=>v.envio
    ).length * 1500;

    const gananciaBruta =
    ventasTotales -
    gastosTotales;

    const comision =
    gananciaBruta > 0
    ? gananciaBruta * 0.15
    : 0;

    const gananciaFinal =
    gananciaBruta -
    comision -
    reinversionTotal;

    const reparto =
    gananciaFinal > 0
    ? gananciaFinal / 2
    : 0;

    // STOCK

    const stockResumen =
    `T:${stock.Tortita}
    C:${stock.Cookie}
    B:${stock.Budin}`;

    // RESUMEN GENERAL

    const invertidoTotal =
    reinversionTotal;

    const vendidoTotal =
    ventasTotales;

    const gananciaReal =
    ventasTotales -
    gastosTotales -
    reinversionTotal;

    // FUNCION AUXILIAR

    const set = (
        id,
        valor
    ) => {

        const elemento =
        document.getElementById(
            id
        );

        if(elemento){

            elemento.textContent =
            valor;
        }
    };

    // DASHBOARD

    set(
        "ventasTotales",
        `$${ventasTotales}`
    );

    set(
        "gastosTotales",
        `$${gastosTotales}`
    );

    set(
        "gananciaBruta",
        `$${gananciaBruta}`
    );

    set(
        "comision",
        `$${Math.round(comision)}`
    );

    set(
        "reinversionTotal",
        `$${reinversionTotal}`
    );

    set(
        "gananciaFinal",
        `$${Math.round(
            gananciaFinal
        )}`
    );

    set(
        "parteNosotros",
        `$${Math.round(
            reparto
        )}`
    );

    set(
        "parteAmiga",
        `$${Math.round(
            reparto
        )}`
    );

    set(
        "enviosTotal",
        `$${enviosTotal}`
    );

    set(
        "efectivoTotal",
        `$${efectivoTotal}`
    );

    set(
        "transferenciaTotal",
        `$${transferenciaTotal}`
    );

    set(
        "stockResumen",
        stockResumen
    );

    // RESUMEN GENERAL

    set(
        "invertidoTotal",
        `$${invertidoTotal}`
    );

    set(
        "vendidoTotal",
        `$${vendidoTotal}`
    );

    set(
        "gananciaReal",
        `$${gananciaReal}`
    );
}

// =====================================
// PARTE 3
// HISTORIAL - CIERRES
// GRAFICOS
// =====================================

// =========================
// HISTORIAL CIERRES
// =========================

function renderCierres(lista = cierres){

    const contenedor =
    document.getElementById(
        "historialCierres"
    );

    if(!contenedor) return;

    contenedor.innerHTML = "";

    lista
    .slice()
    .reverse()
    .forEach(c => {

        contenedor.innerHTML += `
        <div class="item">

            <strong>
            ${c.fecha}
            </strong>

            <br>

            Caja Inicial:
            $${c.cajaInicial}

            <br>

            Ventas:
            $${c.ventas}

            <br>

            Gastos:
            $${c.gastos}

            <br>

            Reinversión:
            $${c.reinversion}

            <br>

            Comisión:
            $${c.comision}

            <br>

            Ganancia:
            $${c.ganancia}

        </div>
        `;
    });
}

// =========================
// FILTRO FECHA
// =========================

const filtroFecha =
document.getElementById(
"filtroFecha"
);

filtroFecha?.addEventListener(
"change",
e => {

    const fecha =
    e.target.value;

    if(!fecha){

        renderCierres();

        return;
    }

    const resultado =
    cierres.filter(
        c =>
        c.fecha === fecha
    );

    renderCierres(
        resultado
    );
});

document
.getElementById(
"resetFiltro"
)
?.addEventListener(
"click",
() => {

    if(filtroFecha){

        filtroFecha.value =
        "";
    }

    renderCierres();
});

// =========================
// CIERRE DIARIO
// =========================

document
.getElementById(
"cerrarDia"
)
?.addEventListener(
"click",
() => {

    const hoy =
    obtenerFechaArgentina();

    const ventasDelDia =
    ventas
    .filter(
        v => v.fecha === hoy
    )
    .reduce(
        (acc,v)=>acc+v.total,
        0
    );

    const gastosDelDia =
    gastos
    .filter(
        g => g.fecha === hoy
    )
    .reduce(
        (acc,g)=>acc+g.monto,
        0
    );

    const reinversionDelDia =
    reinversiones
    .filter(
        r => r.fecha === hoy
    )
    .reduce(
        (acc,r)=>acc+r.monto,
        0
    );

    const gananciaBruta =
    ventasDelDia -
    gastosDelDia;

    const comision =
    gananciaBruta > 0
    ? gananciaBruta * 0.15
    : 0;

    const ganancia =
    gananciaBruta -
    comision -
    reinversionDelDia;

    const confirmar =
    confirm(

`CIERRE DEL DÍA

Ventas: $${ventasDelDia}

Gastos: $${gastosDelDia}

Reinversión: $${reinversionDelDia}

Comisión: $${Math.round(comision)}

Ganancia: $${Math.round(ganancia)}

¿Deseas cerrar el día?`

    );

    if(confirmar){

        cerrarDia();
    }

});

function cerrarDia(){

    const hoy =
   obtenerFechaArgentina();

   const existeCierre =
cierres.some(
    c => c.fecha === hoy
);

if(existeCierre){

    alert(
        "Ya existe un cierre para esta fecha."
    );

    return;
}

    const ventasDelDia =
    ventas
    .filter(
        v =>
        v.fecha === hoy
    )
    .reduce(
        (acc,v)=>
        acc+v.total,
        0
    );

    const gastosDelDia =
    gastos
    .filter(
        g =>
        g.fecha === hoy
    )
    .reduce(
        (acc,g)=>
        acc+g.monto,
        0
    );

    const reinversionDelDia =
    reinversiones
    .filter(
        r =>
        r.fecha === hoy
    )
    .reduce(
        (acc,r)=>
        acc+r.monto,
        0
    );

    const gananciaBruta =
    ventasDelDia -
    gastosDelDia;

    const comision =
    gananciaBruta > 0
    ? gananciaBruta * 0.15
    : 0;

    const ganancia =
    gananciaBruta -
    comision -
    reinversionDelDia;

    cierres.push({

        fecha:hoy,

        cajaInicial,

        ventas:
        ventasDelDia,

        gastos:
        gastosDelDia,

        reinversion:
        reinversionDelDia,

        comision:
        Math.round(
            comision
        ),

        ganancia:
        Math.round(
            ganancia
        )

    });

    guardarTodo();

    renderCierres();

    crearGrafico();

    alert(
        "Día cerrado correctamente"
    );
}

// =========================
// GRAFICO
// =========================

let graficoVentas;

function crearGrafico(){

    const canvas =
    document.getElementById(
        "graficoVentas"
    );

    if(
        !canvas ||
        typeof Chart ===
        "undefined"
    ){
        return;
    }

    if(graficoVentas){

        graficoVentas.destroy();
    }

    graficoVentas =
    new Chart(
        canvas,
        {

            type:"bar",

            data:{

                labels:
                cierres.map(
                    c =>
                    c.fecha
                ),

                datasets:[{

                    label:
                    "Ventas por día",

                    data:
                    cierres.map(
                        c =>
                        c.ventas
                    )

                }]
            },

            options:{

                responsive:true,

                maintainAspectRatio:
                false

            }

        }
    );
}

// =========================
// DATOS HISTORICOS
// =========================

if(
    localStorage.getItem(
        "historialCargado"
    ) !== "true"
){

    cierres.push(

        {
            fecha:"2026-06-02",
            cajaInicial:0,
            ventas:21500,
            gastos:0,
            reinversion:40000,
            comision:0,
            ganancia:-18500
        },

        {
            fecha:"2026-06-03",
            cajaInicial:0,
            ventas:29500,
            gastos:5600,
            reinversion:20700,
            comision:480,
            ganancia:2720
        },

        {
            fecha:"2026-06-04",
            cajaInicial:0,
            ventas:17000,
            gastos:0,
            reinversion:0,
            comision:2550,
            ganancia:14450
        }

    );

    localStorage.setItem(
        "historialCargado",
        "true"
    );

    guardarTodo();
}

document
.getElementById(
    "eliminarUltimoCierre"
)
?.addEventListener(
    "click",
    eliminarUltimoCierre
);

function eliminarUltimoCierre(){

    if(cierres.length === 0){

        alert(
            "No hay cierres para eliminar."
        );

        return;
    }

    const ultimoCierre =
    cierres[cierres.length - 1];

    const confirmar =
    confirm(

`¿Eliminar este cierre?

Fecha: ${ultimoCierre.fecha}

Ventas: $${ultimoCierre.ventas}

Ganancia: $${ultimoCierre.ganancia}

Esta acción no se puede deshacer.`

    );

    if(!confirmar) return;

    cierres.pop();

    guardarTodo();

    renderCierres();

    crearGrafico();

    alert(
        "Último cierre eliminado."
    );
}
// =========================
// INICIO
// =========================

renderStock();

renderVentas();

renderGastos();

renderReinversion();

renderCierres();

actualizarDashboard();

crearGrafico();