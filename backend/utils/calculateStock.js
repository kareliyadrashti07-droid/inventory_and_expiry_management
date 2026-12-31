
const calculateStock = (batches) => {
  const today = new Date();

  const totalStock = batches.reduce((total, batch) => {
    if (
      batch.status === "active" &&
      batch.expiryDate > today &&
      batch.quantity > 0
    ) {
      return total + batch.quantity;
    }

    return total;
  }, 0);

  return totalStock;
};

module.exports = calculateStock;
