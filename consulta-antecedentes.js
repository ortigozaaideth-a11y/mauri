// Base de datos simulada de antecedentes policiales
const baseDatosAntecedentes = {
  // Ejemplos de personas con antecedentes
  "1234567": {
    apellidos: "GARCÍA",
    nombres: "JUAN CARLOS",
    fechaNacimiento: "1985-03-15",
    lugarNacimiento: "ASUNCIÓN",
    sexo: "Masculino",
    antecedentes: [
      {
        id: 1,
        expediente: "2023-001234",
        fecha: "2023-06-15",
        juzgado: "Juzgado de Garantías Nº 1",
        estado: "Condenado",
        delito: "Hurto simple",
        descripcion: "Hurto de mercadería en comercio local. Condenado a 2 años de prisión con suspensión condicional."
      },
      {
        id: 2,
        expediente: "2024-005678",
        fecha: "2024-02-20",
        juzgado: "Juzgado Penal de Adolescentes",
        estado: "Sobreseído",
        delito: "Daños",
        descripcion: "Daños a propiedad ajena. Causa sobreseída por falta de pruebas."
      }
    ]
  },
  "2345678": {
    apellidos: "MARTÍNEZ",
    nombres: "MARÍA ELENA",
    fechaNacimiento: "1990-08-22",
    lugarNacimiento: "LUQUE",
    sexo: "Femenino",
    antecedentes: [
      {
        id: 1,
        expediente: "2022-009876",
        fecha: "2022-11-10",
        juzgado: "Juzgado de Paz",
        estado: "Clausurado",
        delito: "Infracción de tránsito",
        descripcion: "Conducir bajo efectos del alcohol. Multa pagada y causa clausurada."
      }
    ]
  },
  "3456789": {
    apellidos: "RODRÍGUEZ",
    nombres: "CARLOS ALBERTO",
    fechaNacimiento: "1978-12-05",
    lugarNacimiento: "ENCARNACIÓN",
    sexo: "Masculino",
    antecedentes: [
      {
        id: 1,
        expediente: "2021-004321",
        fecha: "2021-09-18",
        juzgado: "Juzgado Penal Nº 2",
        estado: "En juicio",
        delito: "Estafa",
        descripcion: "Estafa mediante engaño. Causa en proceso judicial."
      },
      {
        id: 2,
        expediente: "2023-007654",
        fecha: "2023-12-01",
        juzgado: "Juzgado de Garantías Nº 3",
        estado: "En investigación",
        delito: "Lesiones",
        descripcion: "Lesiones en riña callejera. Investigación preliminar en curso."
      }
    ]
  },
  "4567890": {
    apellidos: "LÓPEZ",
    nombres: "ANA MARÍA",
    fechaNacimiento: "1995-05-30",
    lugarNacimiento: "CIUDAD DEL ESTE",
    sexo: "Femenino",
    antecedentes: [] // Sin antecedentes
  }
};

// Variables globales
let personaConsultada = null;

// Elementos del DOM
const consultaForm = document.getElementById('consultaForm');
const resultadosSection = document.getElementById('resultadosSection');
const certificadoSection = document.getElementById('certificadoSection');
const imprimirBtn = document.getElementById('imprimirBtn');
const resultadosDiv = document.getElementById('resultados');

// Campos del formulario
const campos = {
  apellidos: 'apellidos',
  nombres: 'nombres',
  cedula: 'cedula',
  fechaNacimiento: 'fecha-nacimiento',
  lugarNacimiento: 'lugar-nacimiento',
  sexo: 'sexo',
  direccion: 'direccion'
};

// Funciones auxiliares
function generarNumeroConsulta() {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
  return `CONS-${timestamp}-${random}`;
}

function formatearFecha(fecha) {
  if (!fecha) return '';
  const date = new Date(fecha);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function obtenerFechaHora() {
  const date = new Date();
  const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  
  const diaSemana = dias[date.getDay()];
  const dia = date.getDate();
  const mes = meses[date.getMonth()];
  const año = date.getFullYear();
  const horas = String(date.getHours()).padStart(2, '0');
  const minutos = String(date.getMinutes()).padStart(2, '0');
  
  return `${diaSemana}, ${dia} de ${mes} de ${año} a las ${horas}:${minutos}`;
}

function validarFormulario() {
  let esValido = true;

  document.querySelectorAll('.error-message').forEach(el => el.remove());

  // Validaciones específicas
  const cedula = document.getElementById(campos.cedula).value;
  if (cedula && !/^\d{1,8}$/.test(cedula)) {
    mostrarError(campos.cedula, 'La cédula debe contener solo números');
    esValido = false;
  }

  return esValido;
}

function mostrarError(idCampo, mensaje) {
  const campo = document.getElementById(idCampo);
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = mensaje;
  campo.parentElement.appendChild(errorDiv);
  campo.style.borderColor = '#dc3545';
}

function limpiarErrores() {
  document.querySelectorAll('.error-message').forEach(el => el.remove());
  document.querySelectorAll('input, textarea, select').forEach(el => {
    el.style.borderColor = '#cccccc';
  });
}

function consultarAntecedentes(cedula, datosPersonales) {
  // Buscar en la base de datos
  const registro = baseDatosAntecedentes[cedula];

  if (!registro) {
    // Si no existe registro, crear uno vacío
    return {
      encontrado: false,
      datos: datosPersonales,
      antecedentes: [],
      mensaje: "No se encontraron antecedentes registrados para esta persona."
    };
  }

  // Verificar que los datos coincidan
  const datosCoinciden = (
    registro.apellidos.toLowerCase() === datosPersonales.apellidos.toLowerCase() &&
    registro.nombres.toLowerCase() === datosPersonales.nombres.toLowerCase() &&
    registro.fechaNacimiento === datosPersonales.fechaNacimiento &&
    registro.sexo === datosPersonales.sexo
  );

  if (!datosCoinciden) {
    return {
      encontrado: false,
      datos: datosPersonales,
      antecedentes: [],
      mensaje: "Los datos personales no coinciden con los registros. Verifique la información ingresada."
    };
  }

  return {
    encontrado: true,
    datos: { ...registro, ...datosPersonales },
    antecedentes: registro.antecedentes,
    mensaje: registro.antecedentes.length === 0 ? "Esta persona no registra antecedentes penales." : `Se encontraron ${registro.antecedentes.length} antecedente(s) penal(es).`
  };
}

function mostrarResultados(resultado) {
  resultadosDiv.innerHTML = '';

  // Crear resumen
  const resumenDiv = document.createElement('div');
  resumenDiv.className = 'resultado-resumen';
  resumenDiv.innerHTML = `
    <p><strong>Resultado de la consulta:</strong> ${resultado.mensaje}</p>
    <p><strong>Total de antecedentes:</strong> ${resultado.antecedentes.length}</p>
    <p><strong>Estado:</strong> ${resultado.antecedentes.length === 0 ? 'Sin antecedentes' : 'Con antecedentes'}</p>
  `;
  resultadosDiv.appendChild(resumenDiv);

  // Mostrar cada antecedente
  resultado.antecedentes.forEach((antecedente, index) => {
    const antecedenteDiv = document.createElement('div');
    antecedenteDiv.className = `resultado-item ${getEstadoClass(antecedente.estado)}`;

    antecedenteDiv.innerHTML = `
      <div class="resultado-titulo">Antecedente Nº ${index + 1}</div>
      <div class="resultado-contenido">
        <div class="resultado-campo">
          <span class="resultado-etiqueta">Expediente:</span>
          <span class="resultado-valor">${antecedente.expediente}</span>
        </div>
        <div class="resultado-campo">
          <span class="resultado-etiqueta">Fecha:</span>
          <span class="resultado-valor">${formatearFecha(antecedente.fecha)}</span>
        </div>
        <div class="resultado-campo">
          <span class="resultado-etiqueta">Juzgado:</span>
          <span class="resultado-valor">${antecedente.juzgado}</span>
        </div>
        <div class="resultado-campo">
          <span class="resultado-etiqueta">Estado:</span>
          <span class="resultado-valor">${antecedente.estado}</span>
        </div>
        <div class="resultado-campo">
          <span class="resultado-etiqueta">Delito:</span>
          <span class="resultado-valor">${antecedente.delito}</span>
        </div>
        ${antecedente.descripcion ? `
          <div class="resultado-campo">
            <span class="resultado-etiqueta">Descripción:</span>
            <span class="resultado-valor">${antecedente.descripcion}</span>
          </div>
        ` : ''}
      </div>
    `;

    resultadosDiv.appendChild(antecedenteDiv);
  });

  resultadosSection.classList.add('visible');
  resultadosSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getEstadoClass(estado) {
  switch (estado.toLowerCase()) {
    case 'condenado':
      return 'danger';
    case 'en juicio':
    case 'en investigación':
      return 'warning';
    case 'sobreseído':
    case 'clausurado':
      return 'success';
    default:
      return 'warning';
  }
}

function llenarCertificado(resultado) {
  // Llenar datos personales
  Object.keys(campos).forEach(campoKey => {
    const idCampo = campos[campoKey];
    const valor = resultado.datos[idCampo] || '';
    const elementoMostrar = document.getElementById(`mostrar-${idCampo}`);
    if (elementoMostrar) {
      if (idCampo === 'fecha-nacimiento') {
        elementoMostrar.textContent = formatearFecha(valor);
      } else {
        elementoMostrar.textContent = valor || 'No proporcionado';
      }
    }
  });

  // Llenar antecedentes en certificado
  const antecedentesContainer = document.getElementById('antecedentesEnCertificado');
  antecedentesContainer.innerHTML = '';

  if (resultado.antecedentes.length === 0) {
    antecedentesContainer.innerHTML = '<p class="no-causas">Esta persona no registra antecedentes penales en el sistema.</p>';
  } else {
    resultado.antecedentes.forEach((antecedente, index) => {
      const antecedenteDiv = document.createElement('div');
      antecedenteDiv.className = 'antecedente-certificado';
      antecedenteDiv.innerHTML = `
        <strong>Antecedente Penal Nº ${index + 1}</strong>
        <div class="campo">
          <span class="etiqueta-antecedente">Número de Expediente:</span> ${antecedente.expediente}
        </div>
        <div class="campo">
          <span class="etiqueta-antecedente">Juzgado/Tribunal:</span> ${antecedente.juzgado}
        </div>
        <div class="campo">
          <span class="etiqueta-antecedente">Fecha de Causa:</span> ${formatearFecha(antecedente.fecha)}
        </div>
        <div class="campo">
          <span class="etiqueta-antecedente">Estado Actual:</span> ${antecedente.estado}
        </div>
        <div class="campo">
          <span class="etiqueta-antecedente">Delito/Imputación:</span> ${antecedente.delito}
        </div>
        ${antecedente.descripcion ? `<div class="campo"><span class="etiqueta-antecedente">Descripción:</span> ${antecedente.descripcion}</div>` : ''}
      `;
      antecedentesContainer.appendChild(antecedenteDiv);
    });
  }

  // Generar número de consulta
  const numeroConsulta = generarNumeroConsulta();
  document.getElementById('numeroConsulta').textContent = numeroConsulta;

  // Llenar fechas
  document.getElementById('fechaEmision').textContent = obtenerFechaHora();

  // Actualizar total de antecedentes
  document.getElementById('totalAntecedentes').textContent = resultado.antecedentes.length;

  // Estado de antecedentes
  const estadoAntecedentes = resultado.antecedentes.length === 0 ? 'Sin antecedentes penales' : 'Con antecedentes penales registrados';
  document.getElementById('estadoAntecedentes').textContent = estadoAntecedentes;
}

function mostrarCertificado() {
  certificadoSection.classList.add('visible');
  certificadoSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Event listeners
consultaForm.addEventListener('submit', function(e) {
  e.preventDefault();

  limpiarErrores();

  if (!validarFormulario()) {
    return;
  }

  // Recopilar datos del formulario
  const datosPersonales = {};
  Object.values(campos).forEach(campoId => {
    const elemento = document.getElementById(campoId);
    datosPersonales[campoId] = elemento.value;
  });

  // Consultar antecedentes
  const resultado = consultarAntecedentes(datosPersonales.cedula, datosPersonales);

  // Guardar resultado global
  personaConsultada = resultado;

  // Mostrar resultados
  mostrarResultados(resultado);

  // Llenar certificado
  llenarCertificado(resultado);
});

imprimirBtn.addEventListener('click', function() {
  mostrarCertificado();
  setTimeout(() => {
    window.print();
  }, 500);
});

// Validación de cédula
document.getElementById(campos.cedula).addEventListener('input', function() {
  this.value = this.value.replace(/[^0-9]/g, '');
});

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
  // Cargar datos guardados si existen
  const datosGuardados = localStorage.getItem('consultaAntecedentes');
  if (datosGuardados) {
    try {
      const datos = JSON.parse(datosGuardados);
      Object.keys(datos).forEach(campoId => {
        const elemento = document.getElementById(campoId);
        if (elemento) {
          elemento.value = datos[campoId];
        }
      });
    } catch (error) {
      console.log('Error al cargar datos guardados:', error);
    }
  }
});

// Guardar datos del formulario
consultaForm.addEventListener('input', function() {
  const datos = {};
  Object.values(campos).forEach(campoId => {
    const elemento = document.getElementById(campoId);
    datos[campoId] = elemento.value;
  });
  localStorage.setItem('consultaAntecedentes', JSON.stringify(datos));
});
