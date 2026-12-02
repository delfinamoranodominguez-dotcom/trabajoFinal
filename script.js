// CLASE TAREA

class Tarea {

    constructor(id, titulo, descripcion, estado, persona) {
        this.id = id;
        this._titulo = titulo;
        this._descripcion = descripcion;
        this._estado = estado;
        this._persona = persona;
    }

    // GETTERS Y SETTERS

    gettitulo() {
        return this._titulo;
    }

    settitulo(nuevoTitulo) {
        this._titulo = nuevoTitulo;
    }

    getdescripcion() {
        return this._descripcion;
    }

    setdescripcion(nuevaDescripcion) {
        this._descripcion = nuevaDescripcion;
    }

    getestado() {
        return this._estado;
    }

    setestado(nuevoEstado) {
        this._estado = nuevoEstado;
    }
    
    getpersona() {
        return this._persona;
    }

    setpersona(nuevoPersona) {
        this._persona = nuevoPersona;
    }

}


// CLASE GESTOR DE TAREAS

class GestorTareas {

    constructor() {
        this.tareas = [];
        this.contador = 1;
        this.cargarTareas();
    }

    // AGREGAR TAREA

    agregar(titulo, descripcion, persona) {

        let nuevaTarea = new Tarea(
            this.contador,
            titulo,
            descripcion,
            "Pendiente",
            persona
        );

        this.contador++;

        this.tareas.push(nuevaTarea);

        this.guardarTareas();
        this.mostrarTareas();
    }
    
    // EDITAR TAREA

    editar(id, titulo, descripcion, persona) {

        for (let i = 0; i < this.tareas.length; i++) {

            if (this.tareas[i].id == id) {

                this.tareas[i].titulo = titulo;
                this.tareas[i].descripcion = descripcion;
                this.tareas[i].persona = persona;

            }
        }

        this.guardarTareas();
        this.mostrarTareas();
    }

    // ELIMINAR TAREA

    eliminar(id) {

        for (let i = 0; i < this.tareas.length; i++) {

            if (this.tareas[i].id == id) {

                this.tareas.pop(i, 1);

            }
        }

        this.guardarTareas();
        this.mostrarTareas();
    }

    // CAMBIAR ESTADO

    completar(id) {

        for (let i = 0; i < this.tareas.length; i++) {

            if (this.tareas[i].id == id) {

                if (this.tareas[i].estado == "Pendiente") {
                    this.tareas[i].estado = "Completada";
                } else {
                    this.tareas[i].estado = "Pendiente";
                }

            }
        }

        this.guardarTareas();
        this.mostrarTareas();
    }

    // GUARDAR TAREAS

    guardarTareas() {

        localStorage.setItem(
            "tareas",
            JSON.stringify(this.tareas)
        );

    }

    // CARGAR TAREAS

    cargarTareas() {

        let datos = JSON.parse(localStorage.getItem("tareas"));

        if (datos != null) {

            for (let i = 0; i < datos.length; i++) {

                let tarea = new Tarea(
                    datos[i].id,
                    datos[i]._titulo,
                    datos[i]._descripcion,
                    datos[i]._estado,
                    datos[i]._persona
                );

                this.tareas.push(tarea);

                if (tarea.id >= this.contador) {
                    this.contador = tarea.id + 1;
                }

            }
        }

    }

    // MOSTRAR TAREAS

    mostrarTareas() {

        let tabla = document.getElementById("lista");

        tabla.innerHTML = "";

        for (let i = 0; i < this.tareas.length; i++) {

            let tarea = this.tareas[i];

            let fila = `
                <tr>
                    <td>${tarea.gettitulo()}</td>
                    <td>${tarea.getdescripcion()}</td>
                    <td>${tarea.getestado()}</td>
                    <td>${tarea.getpersona()}</td>
                    <td>
                        <button onclick="completarTarea(${tarea.id})">
                            Cambiar estado
                        </button>

                        <button onclick="editarTarea(${tarea.id})">
                            Editar
                        </button>

                        <button onclick="eliminarTarea(${tarea.id})">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;

            tabla.innerHTML += fila;

        }

    }

}


// CREAR EL GESTOR

let gestor = new GestorTareas();

let idEditando = -1;


// GUARDAR O ACTUALIZAR TAREA

function guardarTarea() {

    let titulo = document.getElementById("titulo").value;
    let descripcion = document.getElementById("descripcion").value;
    let persona =  document.getElementById("persona").value;

    if (titulo != "") {

        if (idEditando == -1) {

            gestor.agregar(titulo, descripcion, persona);

        } else {

            gestor.editar(idEditando, titulo, descripcion, persona);

            idEditando = -1;

        }

        document.getElementById("titulo").value = "";
        document.getElementById("descripcion").value = "";
        document.getElementById("persona").value = "";

    } else {

        alert("Ingresá el título de la tarea");

    }

}


// EDITAR TAREA

function editarTarea(id) {

    for (let i = 0; i < gestor.tareas.length; i++) {

        if (gestor.tareas[i].id == id) {

            document.getElementById("titulo").value =
                gestor.tareas[i].titulo;

            document.getElementById("descripcion").value =
                gestor.tareas[i].descripcion;

            document.getElementById("persona").value =
                gestor.tareas[i].persona;

            idEditando = id;

        }
    }

}


// ELIMINAR TAREA

function eliminarTarea(id) {

    gestor.eliminar(id);

}


// COMPLETAR TAREA

function completarTarea(id) {

    gestor.completar(id);

}

// MOSTRAR LAS TAREAS AL INICIAR

gestor.mostrarTareas();
