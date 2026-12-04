
import Nabvar from './components/Navbar';
import AlumnoCard from './components/AlumnoCard'

function App() {
  return (
    <>
      {/*1. Insertamos el Nabvar en la parte superior */}
      <Nabvar />

      {/*2. Contenedor principal de la pagina */}
      <div className="container">
        <h2 className="mb-4">Directorio de Alumnos</h2>
        <div className="row">
          {/* 3. Reutilizamos el componente AlumnoCard pasándole Props diferentes */}
          <AlumnoCard
            nombre="Daniel Puccio"
            carrera="Desarrollo de Software"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Maria Perez"
            carrera="Diseño Grafico"
            estado="Inactivo"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />

          <AlumnoCard
            nombre="Carlos Mendoza"
            carrera="Administracion Industrial"
            estado="Matriculado"
          />
        </div>
      </div>
    </>
  );
}
export default App;

