const adoptionService = require('../services/adoption.service');

exports.apply = async (req, res, next) => {
  try {
    const adoption = await adoptionService.applyForAdoption(req.user._id, req.params.petId);
    res.status(201).json({ adoption });
  } catch (error) {
    next(error);
  } 
};
exports.getMyApplications = async (req, res, next) => {
  try {
    const applications = await adoptionService.getUserApplications(
      req.user._id
    );

    res.status(200).json({ applications });
  } catch (error) {
    next(error);
  }
};

exports.getAll = async (req, res, next) => {
  try {
    const applications = await adoptionService.getAllApplications();

    res.status(200).json({ applications });
  } catch (error) {
    next(error);
  }
};

exports.updateStatus = async (req, res, next) => {
  try {
    const adoption = await adoptionService.updateAdoptionStatus(
      req.params.id,
      req.body.status
    );

    res.status(200).json({ adoption });
  } catch (error) {
    next(error);
  }
};