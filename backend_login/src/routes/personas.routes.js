const express = require('express');
const router = express.Router();
const CrudController = require('../controllers/crud.controller');
const { route } = require('./auth.routes');

//Instanciamos el controlador 
const crud = new CrudController();

//Tabla y campo que usaremos para este CRUD
const tabla = 'personas';
const idCampo = 'id_persona';

//Obtener todas lass personas
router.get('/', async ( req, res) => {
    try {
        const personas = await crud.obtenerTodos(tabla);
        res.json(personas);
    } catch (error) {
        res.status(500).json({ error: error.message });   
    }
});

//Obtener una persona por su ID
router.get('/:id', async (req, res) => {
    try {
        const persona = await crud.obtenerUno(tabla, idCampo, req.params.id);
        res.json(persona);
    } catch (error) {
        res.status(500).json({ error : error.message});
    }
});

//Crear una nueva persona
router.post('/', async (re1, res) => {
    try {
        const nuevaPersona = await crud.crear(tabla, req.body);
        res.status(201).json(nuevaPersona);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
});

//Actualizar una persona
router.put('/:id', async (req, res) => {
    try {
        res.json(personaActualizada);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
});

//Eliminar una persona
router.delete('/:id', async (req, res) => {
    try {
        res.json(resultado);
    } catch (error) {
        res.status(500).json({ error: error.message});
    }
});