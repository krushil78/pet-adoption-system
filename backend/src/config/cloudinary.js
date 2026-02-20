const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dmbfgvfho',
  api_key: process.env.CLOUDINARY_API_KEY ||"111943422516957",
  api_secret: process.env.CLOUDINARY_API_SECRET || 'Kj0Q-eygYDJW6uoXHjliYMxv1zs'
});

module.exports = cloudinary;