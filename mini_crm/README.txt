## Tecnologias usadas
-	Backend: Node.js + Express
-	Base de datos: MySQL
-	Fronted_ HTML + JS
#Requisitos
-	Node.js instalado
-	MySQL instalado y funcionando (puede ser local o en una máquina virtual)
#Configuración de la base de datos
- Abre MySQL y crea la base de datos con el archivo mini_crm.sql
- Configura el archivo db.js con tus credenciales y la IP de tu servidor MySQL

Instalación
1. Abre la terminal en la carpeta del proyecto
2. Inicializa nmp:
npm init -y
3. Instala dependencias:
npm install express mysql2 body-parser cors

Ejecución
1. Ejecutar el servidor
node server.js
2. Abre el navegador y accede al fronted
http://localhost:3000/ 
El fronted se sirve desde Express y se conecta automáticamente al backed.
