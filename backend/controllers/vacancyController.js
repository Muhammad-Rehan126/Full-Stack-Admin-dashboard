import LiveVacancy from "../models/LiveVacancy.js";

// @desc    Get all live vacancies
// @route   GET /api/vacancies
export const getVacancies = async (req, res, next) => {
  try {
    const filter = req.query.force ? { forceId: req.query.force } : {};
    const vacancies = await LiveVacancy.find(filter).sort({ createdAt: -1 });
    res.status(200).json(vacancies);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new vacancy
// @route   POST /api/vacancies
export const createVacancy = async (req, res, next) => {
  try {
    const { forceId, forceName, title, qualification, seats, deadline, status } =
      req.body;

    if (!forceId || !forceName || !title || !qualification || !deadline) {
      res.status(400);
      throw new Error("Please provide all required vacancy fields");
    }

    const vacancy = await LiveVacancy.create({
      forceId,
      forceName,
      title,
      qualification,
      seats: seats || "Multiple",
      deadline,
      status: status || "Active",
    });

    res.status(201).json(vacancy);
  } catch (error) {
    next(error);
  }
};