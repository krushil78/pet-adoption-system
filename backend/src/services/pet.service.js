const Pet = require('../models/pet.model');
const cloudinary = require("../config/cloudinary");

exports.createPet = async (data, file) => {
  let imageUrl = '';

  if (file) {
    const uploadResult = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: 'pet-adoption' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(file.buffer);
    });

    imageUrl = uploadResult.secure_url;
  }

  const pet = await Pet.create({
    ...data,
    imageUrl
  });

  return pet;
};

exports.updatePet = async(id ,data) => {
   const pet =  await Pet.findByIdAndUpdate(id, data, {
         new: true, runValidators: true 
        });
      if (!pet) {
        const error = new Error('Pet not found');
        error.status = 404;
        throw error;
    }   

    return pet;
}

exports.deletePet = async (id) => {
    const pet = await Pet.findByIdAndDelete(id);
    if (!pet) {
        const error = new Error('Pet not found');
        error.status = 404;
        throw error;
    }
    return pet;
};

exports.getPetById = async (id) => {
    const pet = await Pet.findById(id);
    if (!pet) {             
        const error = new Error('Pet not found');   
        error.status = 404;
        throw error;
    }

    return pet;
};

exports.getAllPets = async (queryParams) => {
    const {search , species , breed , age , page = 1 , limit = 10} = queryParams;

    const query  = {status: 'available'};

    if(search){
      query.$or =[
        {name: {$regex: search, $options: 'i'}},
        {description: {$regex: search, $options: 'i'}},
        {breed: {$regex: search, $options: 'i'}},
        {species: {$regex: search, $options: 'i'}}

      ];
    }
   if (species) {
     query.species = { $regex: `^${species}$`, $options: 'i' };
    }
  
   if (breed) {
     query.breed = { $regex: `^${breed}$`, $options: 'i' };
    }
    
    if(age)  query.age = age;
    

    const skip = (page - 1) * limit;

    const pets = await Pet.find(query).skip(skip).limit(Number(limit)).sort({createdAt: -1});

    const total = await Pet.countDocuments(query);
    return {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
        pets    
    };
};