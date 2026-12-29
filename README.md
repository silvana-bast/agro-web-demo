# AgroDemo: sitio web para una consultora agronómica

**[Ver la página en vivo](https://silvana-bast.github.io/agro-web-demo/)**

Sitio informativo y adaptable a celulares, basado en un proyecto para una consultora de la Región de Coquimbo, Chile.

> Proyecto de demostración con nombre y datos de contacto ficticios.

## Funcionalidades

- **Panel de convocatorias:** muestra plazos y enlaces a los sitios oficiales.
- **Estado automático:** calcula si una convocatoria está abierta, próxima o cerrada, y cuántos días quedan.
- **Filtros por tema:** riego, suelos, organizaciones, medio ambiente y emprendimiento.
- **Orientador:** sugiere convocatorias según tres respuestas.
- **Contacto por WhatsApp:** prepara el mensaje con los datos del formulario.
- **Diseño adaptable:** menú y tarjetas ajustados a celular, tablet y computador.

## Tecnologías

- HTML5
- CSS3 (Grid, Flexbox y variables)
- JavaScript, sin frameworks
- GitHub Pages y Cloudflare Workers para la publicación

## Estructura

```text
├── index.html
├── css/estilos.css
├── js/
│   ├── convocatorias.js   # Datos del panel
│   └── main.js            # Lógica e interacción
├── img/
└── _headers               # Cabeceras de seguridad (se aplican en Cloudflare)
```

## Cómo ejecutarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/silvana-bast/agro-web-demo.git
   ```
2. Abre la carpeta en VS Code.
3. Ejecuta `index.html` con la extensión Live Server.

## Actualizar las convocatorias

Los datos están en `js/convocatorias.js`. Las fechas usan el formato `AAAA-MM-DD` y el estado se calcula al abrir la página.

## Mi rol

Levantamiento de necesidades, adaptación del diseño, contenidos, pruebas y publicación, con apoyo de herramientas de IA.

## Autora

**Silvana Bastida**, desarrolladora full stack
[GitHub](https://github.com/silvana-bast)
