const petService = require('../services/pet.service');

exports.createPet = async (req, res, next) => {
  try {
    const pet = await petService.createPet(req.body ,  req.file);
    res.status(201).json({  pet });
  } catch (error) {
    next(error);
  }
};

exports.updatePet = async (req, res, next) => {
  try {
    const pet = await petService.updatePet(req.params.id, req.body);
    res.status(200).json({  pet });
  } catch (error) {
    next(error);
  }
};

exports.deletePet = async (req, res, next) => {
  try {
     const result = await petService.deletePet(req.params.id);
    res.status(200).json({ result});
  } catch (error) {
    next(error);
  }
};

exports.getPetById = async (req, res, next) => {
  try {
    const pet = await petService.getPetById(req.params.id);
    res.status(200).json({ pet });
  } catch (error) {
    next(error);
  }
};

exports.getAllPets = async (req, res, next) => {
  try {
    const result = await petService.getAllPets(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
};