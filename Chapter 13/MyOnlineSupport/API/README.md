# MyOnlineSupport API

API backend para la aplicación MyOnlineSupport construida con Node.js y Express.

## Instalación

```bash
npm install
```

## Ejecutar el servidor

```bash
npm start
```

El servidor se ejecutará en `http://localhost:8080`

## Endpoints disponibles

### Tickets

- `GET /tickets` - Obtener todos los tickets
- `GET /tickets/:id` - Obtener un ticket específico
- `POST /tickets` - Crear un nuevo ticket
- `PUT /tickets/:id` - Actualizar un ticket
- `POST /tickets/upload/:id` - Subir archivo para un ticket

### Replies (Respuestas)

- `GET /tickets/replies/:id` - Obtener respuestas de un ticket
- `POST /tickets/replies/:id` - Crear una respuesta para un ticket

### Representatives (Representantes)

- `GET /representative-information/:id` - Obtener información de un representante

## Notas

- Los datos se almacenan en memoria (se pierden al reiniciar el servidor)
- Los archivos subidos se guardan en la carpeta `uploads/`
- El servidor está configurado con CORS habilitado para permitir peticiones desde el frontend

