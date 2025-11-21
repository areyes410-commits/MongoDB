// Selección (find)
db.precios.find({});


// Actualización (update)
db.precios.updateOne(
{ Producto: "ACELGA" },
{ $set: { PrecioDia: 40000 } }
);


// Eliminación
db.precios.deleteOne({ Presentacion: "DOCENA" });