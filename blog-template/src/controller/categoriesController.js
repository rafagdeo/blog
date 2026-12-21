const categoryService = require("../services/categoriesServices");

async function createCategory(req, res) {
  try {
    const categoryValid = await categoryService.createCategories(req.body.name);

    if (!categoryValid) {
      return res.status(400).json({
        status: 400,
        message: categoryValid.error
      })
    }

    res.status(200).json({
      status: 200,
      message: categoryValid
    })
  } catch (error) {
    console.log(error);

    res.status(500).json({
      status: 500,
      message: error.message,
    });
  }
}

async function updateCategory(req, res) {
  try {
    const updated = await categoryService.updateCategory(
      req.params.id,
      req.body.name,
    );

    if (!updated) {
      return res.status(404).json({
        message: "Categoria não encontrada",
      });
    }

    return res.status(200).json({
      message: "Categoria atualizada com sucesso",
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
    });
  }
}

async function getAllCategories(req, res) {
  try {
    const getAllCategories = await categoryService.allCategories(req.body);

    if (!getAllCategories) {
      return res.status(400).json({
        status: 400,
        message: "Error to get all categories",
      });
    }

    res.status(200).json({
      status: 200,
      message: getAllCategories,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: error.message,
    });
  }
}

async function getCategory(req, res) {
  try {
    const getCategoryService = await categoryService.getCategory(
      req.params.id || req.params.name,
    );

    if (!getCategoryService) {
      return res.status(400).json({
        status: 400,
        message: "Error to get category",
      });
    }

    res.status(200).json({
      status: 200,
      message: getCategoryService,
    });
  } catch (error) {
    res.status(400).json({
      status: 400,
      message: error.message,
    });
  }
}

async function deleteCategory(req, res) {
  try {
    const getID = await categoryService.categoryDeleted(req.body.id);

    if (!getID) {
      return res.status(400).json({
        status: 400,
        message: getID,
      });
    }

    res.status(200).json({
      status: 200,
      message: getID
    })

  } catch (error) {
    return res.status(400).json({
      status: 400,
      message: error.message,
    });
  }
}

module.exports = {
  createCategory,
  updateCategory,
  getAllCategories,
  getCategory,
  deleteCategory
};
