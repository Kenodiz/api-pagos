# Imagen base
FROM node:18

# Carpeta dentro del contenedor
WORKDIR /app

# Copiar archivos
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo
COPY . .

# Exponer puerto
EXPOSE 4000

# Comando de inicio
CMD ["node", "index.js"]