import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import productRoutes from "./routes/products.routes.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (req, res) => {
  res.send(`
    <h1>API Backend</h1>
    <iframe src="/api-docs" width="100%" height="800px"></iframe>
  `);
});

app.use("/api", productRoutes);
app.use("/api", authRoutes);

app.get("/secret-login", (req, res) => {
  res.send(`
    <h2>Login oculto</h2>
    <form method="POST" action="/api/login">
      <input name="email" placeholder="Email"/><br/>
      <input name="password" type="password" placeholder="Password"/><br/>
      <input name="token" placeholder="Token"/><br/>
      <button>Login</button>
    </form>
  `);
});

export default app;
