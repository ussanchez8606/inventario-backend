const Categoria = require('../models/categoria');
const {validarCategoria} = require('../validations/categoriaValidator');
//Obtener Categorías
const getAllCategorias = async ()=>{
    return await Categoria.findAll({where: {activo: true}});
};

//Crear categoría
const createCategoria = async (data) =>{
    validarCategoria(data);
    return await Categoria.create(data);
};

//Actualizar categoria
const updateCategoria = async (id, data) => {
    const categoria = await Categoria.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!categoria) throw new Error('Categoría no encontrada');
    validarCategoria(data);
    await categoria.update(data);
    return categoria;
};

//Eliminar categoría 
const deleteCategoria = async (id) =>{
    const categoria = await Categoria.findOne({
        where: {
            id,
            activo: true
        }
    });
    if(!categoria) throw new Error('Categoría no encontrada');
    await categoria.update({activo: false});
    return categoria;
};

module.exports = {
    getAllCategorias,
    createCategoria,
    updateCategoria,
    deleteCategoria
};




