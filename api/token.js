module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    token: `spg_${Date.now().toString(36)}`,
    expiresIn: 60,
  });
};
