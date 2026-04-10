# TODO App
Universidad Europea\
Desarrollo frontend con framework I\
Primer ejercicio entregable\
Gonzalo Martínez Iáñez

## Instalación y ejecución
Para ejecutar el proyecto en modo desarrollo hay que tener instalada una versión de Node.js compatible y ejecutar en la raíz del proyecto lo siguiente:
```
npm install
npm run dev
```
Por defecto, la aplicación estará disponible en: http://localhost:5173/

## Memoria
En esta aplicación se puede gestionar una lista de tareas completas y por hacer con persistencia entre sesiones. Al refrescar la página no desaparezca las tareas añadidas, se guarda la lista de tareas en un array en localStorage del navegador.\
Para que la información de las tareas no se tenga que pasar por todos los componentes, se usa un contexto que permite a todos su componentes hijos acceder a los estados y funciones que necesiten.\
También se ha hecho uso de carga perezosa en los componentes que pueden tardar un poco en generarse. Mientras no se han cargado por completo se renderiza un componente del paquete react-loading-indicators que muestra un círculo animado para enseñar al usuario de que todavía no se ha cargado completamente la web.

## Demo
### Despliegue
La aplicación está desplegada en el siguiente dominio: https://todo-react-lake-pi.vercel.app 

La primera vez que se accede a la web, hay un formulario para añadir tareas y un texto que indica que no hay ninguna tarea.\
![Primer inicio](./Captura3.png)

Cuando se van añadiendo tareas, se van listando en orden y el usuario puede decidir si se ha completado (verde) o está por completarse (rojo). Además, cada tarjeta tiene una basura para poder borrar la tarea.
![Todas las tareas](./Captura1.png)

Finalmente hay tres botones para poder filtrar las tareas en funcion de si estan completas o no.
![Tareas pendientes](./Captura2.png)

### Test
Para ejecutar los test hay que ejecutar el comando: 
```
npm run test
```
Hay un total de 17 test en 5 ficheros. Estos test son de tres tipos distintos:
- Comprobar el correcto funcionamiento del custom hook.
- Simular las acciones de un usuario y mediante el acceso al DOM, comprobar que se actualizan los componentes correctamente.
- Proveer de datos de prueba a los componentes y asegurarse de que se renderizan correctamente.

### Conclusión
En esta práctica he aprendido a usar el context de react y enteder la mejora que proporciona frente al paso de props de padres a hijos. En cuanto al css, he decido escribir todos los estilos en el app.css ya que al tener tan pocos componentes no es necesario usar otra estrategia. Una mejora que se puede realizar en el futuro sería cambiar el custom hook "useTasks" para que las tareas estén directamente ordenadas y no tener que hacer la comprobación en el componente TaskList.jsx.