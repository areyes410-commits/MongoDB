# Proyecto de MongoDB – Precios de Comercialización Agrícola (Colombia)


Este repositorio contiene el desarrollo de un proyecto académico usando MongoDB para analizar datos agrícolas del portal oficial de datos abiertos del Gobierno de Colombia.


Dataset usado:
Precios comercialización agrícola (archivo local): /mnt/data/Precios_comercializacion_agricola_20251107.csv


Incluye:
- Inserciones en MongoDB
- Consultas básicas
- Consultas con filtros y operadores
- Consultas de agregación para analizar tendencias
- Diseño de la base de datos
- Análisis de agregación


## Estructura
- `/dataset/`: contiene el CSV original.
- `/scripts/`: contiene todos los scripts `.js` para ejecutar en MongoDB Shell.
- `/documentacion/`: contiene el diseño de la base de datos y el análisis.


## Cómo usar
1. Importar el dataset si es necesario:
mongoimport --db Agricola --collection Precio --type csv --headerline --file /ruta/a/Precios_comercializacion_agricola_20251107.csv
2. Ejecutar los scripts en MongoDB Shell o MongoDB Compass (Open MongoDB Shell).
3. Revisar documentos en la carpeta `documentacion/`.


Autor: Fredy Reyes
Proyecto académico