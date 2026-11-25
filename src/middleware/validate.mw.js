const {
  BRAND_VALIDATION_SCHEMA,
  CUSTOMER_VALIDATION_SCHEMA,
  ITEM_CATEGORY_VALIDATION_SCHEMA,
  ITEM_TYPE_VALIDATION_SCHEMA,
  MODEL_VALIDATION_SCHEMA,
  STORE_VALIDATION_SCHEMA,
  ITEM_VALIDATION_SCHEMA,
  ORDER_VALIDATION_SCHEMA,
  ITEM_ORDER_VALIDATION_SCHEMA,
} = require("../utils/validationSchemas");

const makeValidator = (schema) => async (req, res, next) => {
  try {
    const validated = await schema.validate(req.body, { abortEarly: false });
    req.body = validated;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  validateBrand: makeValidator(BRAND_VALIDATION_SCHEMA),
  validateCustomer: makeValidator(CUSTOMER_VALIDATION_SCHEMA),
  validateItemCategory: makeValidator(ITEM_CATEGORY_VALIDATION_SCHEMA),
  validateItemType: makeValidator(ITEM_TYPE_VALIDATION_SCHEMA),
  validateModel: makeValidator(MODEL_VALIDATION_SCHEMA),
  validateStore: makeValidator(STORE_VALIDATION_SCHEMA),
  validateItem: makeValidator(ITEM_VALIDATION_SCHEMA),
  validateOrder: makeValidator(ORDER_VALIDATION_SCHEMA),
  validateItemOrder: makeValidator(ITEM_ORDER_VALIDATION_SCHEMA),
};
