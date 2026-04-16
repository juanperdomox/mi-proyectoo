export const login = (req, res) => {
  const { email, password } = req.body;

  if (email === "admin@test.com" && password === "123456") {
    return res.json({ token: "123456789" });
  }

  res.status(401).json({ message: "Error" });
};
