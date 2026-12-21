const categoriesModal = require("../models/categoriesModel");

async function allCategories() {
  const getCategories = await categoriesModal.getAllCategories();

  return getCategories;
}

async function createCategories(data) {
  const nameCategory = data;

  if (
    typeof nameCategory !== "string" ||
    nameCategory === null ||
    nameCategory === undefined
  ) {
    throw new Error("Name of category need to be valid");
  }

  const insertCategory = await categoriesModal.createCategory(nameCategory);

  return insertCategory;
}

async function getCategory(undefined) {
  const nameCategory = undefined;

  const getInModel = await categoriesModal.searchCategory(nameCategory);

  return getInModel;
}

async function updateCategory(id, name) {
  if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
    throw new Error("ID da categoria inválido");
  }

  if (typeof name !== "string" || name.trim() === "") {
    throw new Error("O novo nome da categoria é obrigatório");
  }

  return categoriesModal.updateCategory(Number(id), name.trim());
}

async function categoryDeleted(id) {
  const idCategory = id;

  const runDelete = await categoriesModal.deleteCategory(idCategory);

  return runDelete;

}

module.exports = {
  createCategories,
  updateCategory,
  allCategories,
  getCategory,
  categoryDeleted
};
