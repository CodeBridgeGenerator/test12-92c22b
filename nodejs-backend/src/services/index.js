const product = require("./product/product.service.js");
const order = require("./order/order.service.js");
// ~cb-add-require-service-name~

// eslint-disable-next-line no-unused-vars
module.exports = function (app) {
  app.configure(product);
  app.configure(order);
    // ~cb-add-configure-service-name~
};
