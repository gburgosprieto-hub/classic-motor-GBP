
# Rally Classic Motor

Proyecto de la asignatura de Desarrollo de Interfaces Web (DIW) de 2º DAW.

Autor: Gonzalo Burgos Prieto.

## Descripcion del proyecto

Este proyecto consiste en una pagina web para un evento de coches clasicos llamado I Rally & Concentracion Historica Classic Motor.

La web permite consultar los vehiculos participantes, sus fichas tecnicas, el itinerario del rally y realizar una inscripcion mediante un formulario.

El diseño esta inspirado en los coches clasicos, utilizando colores como el verde carreras, burdeos, crema, cuero y cromo.

## Enlaces

- Repositorio: https://github.com/gburgosprieto-hub/classic-motor-GBP
- Aplicacion desplegada: https://classic-motor-gbp.vercel.app

## Tecnologias utilizadas

- Angular 22
- TypeScript
- HTML5
- SCSS
- CSS Grid
- Flexbox
- Metodologia BEM
- JSON
- Git y GitHub
- Vercel

## Apartados de la web

### Inicio

Presentacion del evento, informacion general, vehiculos destacados y mapa del punto de encuentro.

### Catalogo

Listado de 12 vehiculos clasicos con filtros por marca o modelo, categoria y decada.

Cada vehiculo tiene su propia ficha tecnica con una fotografia, año, categoria, potencia, descripcion e historial.

### Itinerario

Programa del rally con los horarios, las etapas, las distancias y un mapa del recorrido.

### Inscripcion

Formulario con los datos del participante y del vehiculo, utilizando formularios reactivos de Angular y validaciones.

El formulario funciona de manera local, sin backend ni almacenamiento de los datos.

### Guia de estilo

Muestra los colores, la tipografia, los botones con sus diferentes estados y los componentes principales utilizados en la web.

## Funcionamiento del proyecto

El proyecto utiliza componentes standalone de Angular y un sistema de rutas para navegar entre las diferentes paginas.

Los datos de los vehiculos y las etapas se obtienen desde archivos JSON locales.

Se utilizan signals y computed para actualizar los filtros del catalogo, los vehiculos destacados y los datos del itinerario.

Los estilos estan organizados mediante SCSS y metodologia BEM, con las variables principales centralizadas en el archivo _variables.scss.

## Diseño responsive y accesibilidad

La pagina esta diseñada siguiendo una estructura Mobile-First y se ha comprobado su funcionamiento en los siguientes tamaños:

- Movil: 375 px.
- Tablet: 768 px.
- Escritorio: 1440 px.

Se han utilizado etiquetas HTML semanticas, textos alternativos en las imagenes, etiquetas en los formularios e indicadores de foco para la navegacion mediante teclado.

Tambien se han realizado pruebas de accesibilidad con Lighthouse, obteniendo una puntuacion de 100 en todas las paginas.

## Instalacion y ejecucion

Instalar las dependencias:

    npm ci

Arrancar el proyecto:

    npm start

Abrir en el navegador:

    http://localhost:4200

Compilar el proyecto:

    npm run build

## Uso de herramientas de apoyo e Inteligencia Artificial

Durante el desarrollo del proyecto he utilizado ChatGPT como herramienta de apoyo para resolver dudas, organizar el proyecto, revisar el codigo, mejorar el diseño de las paginas y corregir errores.

Tambien me ha ayudado con las validaciones del formulario, los estilos SCSS, la accesibilidad, Git y la documentacion del proyecto.

He comprobado los cambios mediante la ejecucion local del proyecto, pruebas de funcionamiento de los filtros y formularios, compilaciones, pruebas responsive y analisis de accesibilidad con Lighthouse con el menu de F12 de Chrome.

## Creditos de imagenes

Las fotografias de los vehiculos proceden de Wikimedia Commons y se han reducido a un ancho maximo de 800 px.

- Bentley 4½ Litre: [Hugh Llewelyn, CC BY-SA 2.0](https://commons.wikimedia.org/wiki/File:1928_Bentley_Saloon_at_Toddington_Railway_Gala,_0513_8979023957.jpg).
- Bugatti Type 35: [Lothar Spurzem, CC BY-SA 2.0 DE](https://commons.wikimedia.org/wiki/File:Bugatti_35,_Bj_1924,_M_Nicolosi_-_1976.jpg).
- BMW 328: [Mr.choppers, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1937_BMW_328_in_Green,_front_left_(Greenwich_2025).jpg).
- Citroën DS 19: [Mussa Adamu, CC0](https://commons.wikimedia.org/wiki/File:Citroen_DS_1955_au_Mus%C3%A9e_du_cheval.jpg).
- Fiat Nuova 500: [Böhringer Friedrich, CC BY-SA 2.5](https://commons.wikimedia.org/wiki/File:Fiat_Nuova_500_20.JPG).
- Mini Cooper S: [DeFacto, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Mini_Cooper_S_1964_(AJB_44B)_-_2016.jpg).
- Ferrari 250 GTO: [MrWalkr, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1962_Ferrari_250_GTO_SP25.jpg).
- Porsche 911: [Handelsgeselschaft, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1965_Porsche_911,_Tour_Auto_2015,_Toulouse.jpg).
- Jaguar E-Type: [DeFacto, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:Jaguar_E-Type_Series_1_3.8_Litre_1961.jpg).
- Mercedes-Benz 190 SL: [Calreyn88, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1957_Mercedes_190SL.jpg).
- MG MGB Roadster: [Calreyn88, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1967_MG_B_Roadster_1.jpg).
- Porsche 356 Speedster: [Calreyn88, CC BY-SA 4.0](https://commons.wikimedia.org/wiki/File:1957_Porsche_356_Speedster.jpg).

El mapa del punto de encuentro utiliza OpenStreetMap.

La imagen del recorrido del itinerario procede de Google Maps.

## Declaracion de autoria

«El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
