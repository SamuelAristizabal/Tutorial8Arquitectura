# RANDOM QUOTES API

Este proyecto implementa un servicio REST en Node.js con Express que permite obtener frases aleatorias y agregar nuevas frases almacenadas en un archivo JSON.
Además, incluye testing con Jest, contenerización con Docker y un flujo CI/CD con GitHub Actions para construir y publicar la imagen automáticamente en Docker Hub.

## TECNOLOGÍAS PRINCIPALES
* Node.js y Express: Backend REST API
* Jest y Supertest: Pruebas automáticas
* Docker y Docker Swarm: Contenerización y despliegue
* Morgan: Middleware de logging
* GitHub Actions: Integración y despliegue continuo

## ESTRUCTURA DEL PROYECTO

random-quotes/
│
├── src/
│ ├── app.js
│ ├── quotes.js
│ └── quotes.json
│ └── server.json
│
├── test/
│ └── quotes.test.js
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .github/
│ └── workflows/
│ └── docker-build.yml
└── README.md

## INSTALACIÓN Y EJECUCIÓN LOCAL

Instalar dependencias:
npm install

Ejecutar el servidor:
node src/server.js

Por defecto el servidor corre en http://localhost:3000

## TESTING

El proyecto usa Jest y Supertest.

Para ejecutar las pruebas:
npx jest

Ejemplo de salida:
PASS test/quotes.test.js
Quotes API
✓ GET /quotes debe devolver un array
✓ POST /quotes debe agregar una cita nueva

## DOCKER

Construir la imagen:
docker build -t random-quotes:latest .

Crear y ejecutar el servicio:
docker service create --name random-quotes-service -p 3001:3000 random-quotes:latest

Ver logs del servicio:
docker service logs random-quotes-service --tail 50

Probar el endpoint:
Invoke-WebRequest -Uri "http://localhost:3001/quotes
" -Method GET

## PERSISTENCIA DE DATOS

El archivo quotes.json se guarda en:
data/quotes.json

Si usas Docker, asegúrate de crear el volumen correctamente:
docker service create --name random-quotes-service -p 3001:3000 ^
--mount type=bind,source="$(pwd)/src/data",target=/usr/src/app/data ^
random-quotes:latest


## CI/CD CON GITHUB ACTIONS
Cada vez que hagas push al branch main, GitHub construirá la imagen Docker y la publicará en Docker Hub automáticamente.
Contenido del archivo .github/workflows/docker-build.yml:

name: Build and Push Docker Image
on:
push:
branches: [ "main" ]
workflow_dispatch:

jobs:
build:
runs-on: ubuntu-latest
steps:
- name: Checkout code
uses: actions/checkout@v3
- name: Log in to Docker Hub
    uses: docker/login-action@v3
    with:
      username: ${{ secrets.DOCKERHUB_USERNAME }}
      password: ${{ secrets.DOCKERHUB_TOKEN }}

  - name: Build and push Docker image
    uses: docker/build-push-action@v5
    with:
      push: true
      tags: ${{ secrets.DOCKERHUB_USERNAME }}/random-quotes:latest


## ENDPOINTS PRINCIPALES

Método | Endpoint | Descripción
GET | / | Información del servicio
GET | /quotes | Devuelve todas las frases
GET | /quotes/random | Devuelve una frase aleatoria
GET | /quotes/:id | Devuelve una frase específica
POST | /quotes | Agrega una nueva frase (requiere text y author)