const path = require("path");

const multer = require("multer");

const { staticPath } = require("../config/staticConfig");

const storageBrandsImage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(staticPath, "images", "brands"));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const filterBrandsImage = (req, file, cb) => {
  const MIME_TYPE_REGEXP = /^image\/(jpeg|png|gif)$/;
  if (MIME_TYPE_REGEXP.test(file.mimetype)) {
    return cb(null, true);
  }
  cb(null, false);
};

module.exports.uploadImages = multer({
  storage: storageBrandsImage,
  fileFilter: filterBrandsImage,
});
