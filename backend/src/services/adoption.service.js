const mongoose = require('mongoose');
const Adoption = require('../models/adoption.model');
const Pet = require('../models/pet.model');

exports.applyForAdoption = async (userId, petId) => {
  const pet = await Pet.findById(petId);

  if (!pet) {
    const error = new Error('Pet not found');
    error.status = 404;
    throw error;
  }

  if (pet.status !== 'available') {
    const error = new Error('Pet is not available');
    error.status = 400;
    throw error;
  }

  const adoption = await Adoption.create({
    user: userId,
    pet: petId
  });

  return adoption;
};

exports.getUserApplications = async (userId) => {
  return await Adoption.find({ user: userId })
    .populate('pet')
    .sort({ createdAt: -1 });
};

exports.getAllApplications = async () => {
  return await Adoption.find()
    .populate('user', 'name email')
    .populate('pet')
    .sort({ createdAt: -1 });
};

exports.updateAdoptionStatus = async (adoptionId, status) => {
  const adoption = await Adoption.findById(adoptionId);

  if (!adoption) {
    const error = new Error('Adoption not found');
    error.status = 404;
    throw error;
  }

  if (status === 'approved') {
    const pet = await Pet.findById(adoption.pet);

    if (pet.status === 'adopted') {
      const error = new Error('Pet already adopted');
      error.status = 400;
      throw error;
    }

    adoption.status = 'approved';
    await adoption.save();

    pet.status = 'adopted';
    await pet.save();

    await Adoption.updateMany(
      {
        pet: adoption.pet,
        _id: { $ne: adoption._id },
        status: 'pending'
      },
      { status: 'rejected' }
    );
  } else {
    adoption.status = 'rejected';
    await adoption.save();
  }

  return adoption;
};