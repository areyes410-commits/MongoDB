// Promedio de precios por producto
db.precios.aggregate([
{ $group: { _id: "$Producto", promedio: { $avg: "$PrecioDia" } } }
]);


// Máximo y mínimo


db.precios.aggregate([
{ $group: { _id: "$Producto", maximo: { $max: "$PrecioDia" }, minimo: { $min: "$PrecioDia" } } }
]);


// Conteo de registros por presentación


db.precios.aggregate([
{ $group: { _id: "$Presentacion", cantidad: { $count: {} } } }
]);