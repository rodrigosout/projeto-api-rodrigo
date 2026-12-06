import dns from "node:dns";
import mongoose from "mongoose";

export async function conectarBanco() {
  if (process.platform === "win32") {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("Defina MONGODB_URI no arquivo .env.");
  }
  await mongoose.connect(uri);
  console.log("MongoDB conectado.");
}
