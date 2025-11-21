// Filtro por precio mayor a 35000


db.precios.find({ PrecioDia: { $gt: 35000 } });


// Filtro por producto específico


db.precios.find({ Producto: "ACELGA" });


// Filtro por fecha exacta


db.precios.find({ Fecha: "03/11/2024" });