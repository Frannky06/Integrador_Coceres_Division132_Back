import ProductModels from "../models/product.models.js"

export const getAllproducts = async (req, res) => { //Definimos la función controladora como asíncrona para poder usar await dentro de ella

    try { //Manejo de errores con try-catch

        const [rows] = await ProductModels.selectAllProducts();//
        res.status(200).json({
            payload: rows,
            message: rows.length === 0 ? 'No hay productos disponibles' : 'Productos obtenidos exitosamente'
        })
    } catch (error) {
        console.error("ERROR AL OBTENER LOS PRODUCTOS", error);
        res.status(500).json({
            message: 'Error al obtener los productos'
        });
    };
}

export const getProductsById = async (req, res) => {
    try {
        let { id } = req.params;
        const [rows] = await ProductModels.selectProductWhereId(id);
        if (rows.length === 0) {
            console.log(`Error!! No existe producto con el id ${id}`);
            return res.status(404).json({
                message: `No se encontro producto con id ${id}`
            });
        }
        res.status(200).json({
            payload: rows
        });
    } catch (error) {
        console.error("ERROR INTERNO --AL INTENTAR OBTENER PRODUCTO POR ID", error);
        res.status(500).json({
            message: 'Error al obtener el producto por id'
        });
    }

}

export const postProduct = async (req, res) => {
    try {
        const { nombre, precio, categoria, img } = req.body; // ← acá se usa el body del frontend
        console.log(req.body);
        let [rows] = await ProductModels.insertProduct(nombre, precio, categoria, img);

        res.status(201).json({
            message: "Producto creado con exito",
            productId : rows.insertId
        });

    } catch (error) {
        console.error("ERROR INTERNO AL INTENTAR CREAR UN NUEVO PRODUCTO");
        res.status(500).json({
            message: "Error interno del servidor",
            error: error.message
        });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const id = req.params?.id ?? req.id;
        console.log(`INTENTO DE ELIMINAR PRODUCTO id=${id}`);
        const [result] = await ProductModels.deleteProductById(id);
        console.log('Resultado deleteProduct:', result);

        if (!result || typeof result.affectedRows === 'undefined') {
            console.error('Resultado de la query inesperado', result);
            return res.status(500).json({ message: 'Error al eliminar producto' });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: `No existe producto con id: ${id}` });
        }

        res.status(200).json({ message: `Producto con id: ${id} eliminado correctamente` });

    } catch (error) {
        console.error(`Error interno al intentar eliminar un producto con id ${id}`, error);
        res.status(500).json({
            message: "Error interno del servidor",
            error: error.message
        });
    }
}

export const modifyProduct = async (req, res) => {
    try {
        let { id, nombre, img, precio, categoria, activo } = req.body;
        let [result] = await ProductModels.updateProduct(nombre, img, precio, categoria, activo, id);
        console.log(result);

        res.status(200).json({
            message: "Producto actualizado correctamente"

        })
    } catch (error) {
        console.error("Error interno al intentar modificar el producto!", error);
        res.status(500).json({
            message: "Error interno del servido al intentar modificar el producto",
            error: error.message
        })
    }
}
