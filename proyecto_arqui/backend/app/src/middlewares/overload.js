const MAX_CONCURRENT = 20;
let currentRequests = 0;

module.exports = function overload(req, res, next) {
  if (currentRequests >= MAX_CONCURRENT) {
    req.overloaded = true;
    return next();
  }

  currentRequests++;

  res.on('finish', () => {
    currentRequests--;
  });

  req.overloaded = false;
  next();
};