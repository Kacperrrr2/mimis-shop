import "dotenv/config";
import { app } from "./app.js";
import { connectDb } from "./config/db.js";
import { env } from "./config/env.js";

await connectDb();
app.listen(env.PORT, () =>
  console.log(`MIMI API listening on http://localhost:${env.PORT}`)
);
