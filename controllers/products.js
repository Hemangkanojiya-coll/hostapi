const Product = require("../models/product");   // Model का नाम capital letter से रखना अच्छा रहता है

// ✅ All Products Controller
const getallProducts = async (req, res) => {
  const { company, name, featured, sort, select } = req.query;
  const queryObject = {};

  // Filters
  if (company) {
    queryObject.company = company;
  }
  if (name) {
    // regex search (optional)
    queryObject.name = { $regex: name, $options: "i" };
  }
  if (featured) {
    queryObject.featured = featured === "true"; // boolean convert
  }

  // Start Query
  let query = Product.find(queryObject);

  // Select Fields
  if (select) {
    let selectFix = select.split(",").join(" ");
    query = query.select(selectFix);
  }

  // Sorting
  if (sort) {
    let sortFix = sort.split(",").join(" ");
    query = query.sort(sortFix);
  } else {
    query = query.sort("createdAt"); // default sort
  }

  // Pagination
  let page = Number(req.query.page) || 1;
  let limit = Number(req.query.limit) || 3;
  let skip = (page - 1) * limit;

  query = query.skip(skip).limit(limit);

  // Run Query
  const myproduct = await query;
  res.status(200).json({ myproduct, nbHits: myproduct.length });
};


// ✅ Testing Controller
const getallProductstesting = async (req, res) => {
  const myproduct = await Product.find(req.query).select("name company");
  res.status(200).json({ myproduct });
};

module.exports = { getallProducts, getallProductstesting };
