
const generateOrderNumber = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  const uniqueNumber = `${Date.now()}-${Math.floor(
    Math.random() * 1000
  )}`;

  return `PO-${year}${month}${day}-${uniqueNumber}`;
};

module.exports = generateOrderNumber;
