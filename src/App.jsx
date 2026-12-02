// src/App.jsx
import Navbar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard';

function App() {
  return (
    <>
      {/* 1. Insertamos el Navbar en la parte superior */}
      <Navbar />

      {/* 2. Contenedor principal de la página */}
      <div className="container">
        <h2 className="mb-4">Directorio de Alumnos</h2>
        <div className="row">
          {/* 3. Reutilizamos el componente AlumnoCard pasándole Props
           diferentes */}
          <AlumnoCard
          nombre="Daniel Puccio"
          carrera="Desarrollo de Software"
          estado="Matriculado"
          />
        <AlumnoCard
          nombre="Maria Perez"
          carrera="Diseño Gráfico"
          estado="Inactivo"
        />
          <AlumnoCard
          nombre="Carlos Mendoza"
          carrera="Administración Industrial"
          estado="Matriculado"
        />
        <AlumnoCard
          nombre="Daniel Espinoza"
          carrera="Astronauta"
          estado="Matriculado"
        />
        <AlumnoCard
          nombre="Jorge Calero"
          carrera="Ciencias de la computacion"
          estado="Matriculado"
        />
        <AlumnoCard
          nombre="Javier Perez"
          carrera="Ingenieria aeroespacial"
          estado="Matriculado"
        />
        <AlumnoCard
        nombre="Camila Mendoza"
        carrera="Ingeniería de Software con Inteligencia Artificial"
        estado="Matriculado"
        />

        <AlumnoCard
        nombre="Mateo Quispe"
        carrera="Mecatrónica Automotriz"
        estado="Inactivo"
        />

        <AlumnoCard
        nombre="Valeria Huamán"
        carrera="Diseño Gráfico Digital"
        estado="Matriculado"
        />

        <AlumnoCard
        nombre="Sebastián Rojas"
        carrera="Administración de Empresas"
        estado="Matriculado"
        />

        <AlumnoCard
        nombre="Lucía Paredes"
        carrera="Seguridad Industrial y Prevención de Riesgos"
        estado="Inactivo"
        />

        <AlumnoCard
        nombre="Diego Vargas"
        carrera="Redes y Seguridad Informática"
        estado="Matriculado"
        />

        <AlumnoCard
        nombre="Sofía Castillo"
        carrera="Electrotecnia Industrial"
        estado="Inactivo"
        />

        <AlumnoCard
        nombre="Andrés Salazar"
        carrera="Mecánica de Mantenimiento"
        estado="Matriculado"
        />

        <AlumnoCard
        nombre="Fernanda Torres"
        carrera="Administración Logística"
        estado="Inactivo"
        />
      </div>
    </div>
  </>
  );
}

export default App;