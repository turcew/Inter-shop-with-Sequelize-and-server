const yup = require("yup");

const TITLE_SCHEMA = yup.string().trim().min(2).max(255);

const DESC_SCHEMA = yup.string().trim().min(5);

const BRAND_VALIDATION_SCHEMA = yup.object().shape({
  title: TITLE_SCHEMA.required("Title is required"),
  description: DESC_SCHEMA.required("Description is required"),
});

const CUSTOMER_VALIDATION_SCHEMA = yup.object().shape({
  name: TITLE_SCHEMA.required("Title is required"),
  email: yup
    .string()
    .trim()
    .email("Invalid email")
    .required("Email is required"),
  password: yup.string().min(6).optional(),
});

const ITEM_CATEGORY_VALIDATION_SCHEMA = yup.object().shape({
  title: TITLE_SCHEMA.required("Title is required"),
  description: DESC_SCHEMA.required("Description is required"),
});

const ITEM_TYPE_VALIDATION_SCHEMA = yup.object().shape({
  title: TITLE_SCHEMA.required("Title is required"),
  description: DESC_SCHEMA.required("Description is required"),
});

const STORE_VALIDATION_SCHEMA = yup.object().shape({
  title: TITLE_SCHEMA.required("Title is required"),
  description: DESC_SCHEMA.required("Description is required"),
});

const MODEL_VALIDATION_SCHEMA = yup.object().shape({
  title: TITLE_SCHEMA.required("Title is required"),
  brand_id: yup.number().integer().positive().required("Brand is required"),
  description: DESC_SCHEMA.required("Description is required"),
});

const ITEM_VALIDATION_SCHEMA = yup.object().shape({
  categ_id: yup.number().integer().positive().required("Category is required"),
  type_id: yup.number().integer().positive().required("Type is required"),
  model_id: yup.number().integer().positive().required("Model is required"),
  price: yup.number().positive().min(0.01).required("Price is required"),
  store_id: yup.number().integer().positive().required("Store is required"),
  amount: yup.number().integer().min(0).required("Amount is required"),
});

const ORDER_VALIDATION_SCHEMA = yup.object().shape({
  code: yup.number().integer().positive().required("Order code is required"),
  date: yup.date().required("Date is required"),
  customer_id: yup
    .number()
    .integer()
    .positive()
    .required("Customer is required"),
  amount: yup.number().integer().min(0).required("Amount is required"),
  paid: yup.boolean().required("Paid status is required"),
});

const ITEM_ORDER_VALIDATION_SCHEMA = yup.object().shape({
  item_id: yup.number().integer().positive().required("Item is required"),
  order_id: yup.number().integer().positive().required("Order is required"),
});

const PAGINATION_SCHEMA = yup.object().shape({
  limit: yup.number().min(0).max(100).required(),
  offset: yup.number().min(0).required(),
});

module.exports = {
  BRAND_VALIDATION_SCHEMA,
  CUSTOMER_VALIDATION_SCHEMA,
  ITEM_CATEGORY_VALIDATION_SCHEMA,
  ITEM_TYPE_VALIDATION_SCHEMA,
  MODEL_VALIDATION_SCHEMA,
  STORE_VALIDATION_SCHEMA,
  ITEM_VALIDATION_SCHEMA,
  ORDER_VALIDATION_SCHEMA,
  ITEM_ORDER_VALIDATION_SCHEMA,
  PAGINATION_SCHEMA,
};
