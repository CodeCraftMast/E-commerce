const parseJsonFields = (req, res, next) => {
    //console.log(req.body.subcategories);
    
  if (req.body.subcategories) {
    req.body.subcategories = JSON.parse(req.body.subcategories);
    //console.log(req.body.subcategories);
  }

  if (req.body.colors) {
    req.body.colors = JSON.parse(req.body.colors);
  }

  next();
};

module.exports = parseJsonFields;