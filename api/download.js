import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;

export default async function handler(req, res) {
  // Set JSON content type immediately
  res.setHeader('Content-Type', 'application/json');

  let client;

  try {
    console.log("API called with query:", req.query);

    if (!uri) {
      return res.status(500).json({
        error: "MONGO_URI environment variable is not set"
      });
    }

    client = new MongoClient(uri);
    await client.connect();
    console.log("Connected to MongoDB successfully");

    const db = client.db("marketplace");
    const collection = db.collection("downloads");

    if (req.method === "GET") {
      const { templateKey } = req.query;
      console.log("GET request for templateKey:", templateKey);

      if (!templateKey) {
        return res.status(400).json({ error: "templateKey is required" });
      }

      const record = await collection.findOne({ templateKey });
      const count = record?.count || 0;

      console.log("Found count:", count);
      res.status(200).json({ count });
    }

  } catch (err) {
    console.error("API Error:", err);
    res.status(500).json({
      error: "Internal Server Error",
      message: err.message
    });
  } finally {
    if (client) {
      await client.close();
    }
  }
}