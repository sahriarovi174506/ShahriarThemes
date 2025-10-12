import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI;
let cachedClient = null;

async function connectToDatabase() {
  if (cachedClient) {
    return cachedClient;
  }

  const client = new MongoClient(uri);
  await client.connect();
  cachedClient = client;
  return client;
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  let client;

  try {
    console.log("API called with method:", req.method);

    if (!uri) {
      return res.status(500).json({
        error: "MONGO_URI environment variable is not set"
      });
    }

    client = await connectToDatabase();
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
      return res.status(200).json({ count });
    }

    else if (req.method === "POST") {
      const { templateKey } = req.body;
      console.log("POST request for templateKey:", templateKey);

      if (!templateKey) {
        return res.status(400).json({ error: "templateKey is required" });
      }

      const result = await collection.findOneAndUpdate(
        { templateKey },
        { $inc: { count: 1 } },
        { 
          upsert: true, 
          returnDocument: 'after' 
        }
      );

      const newCount = result.value?.count || 1;
      console.log("Updated count:", newCount);
      
      return res.status(200).json({ count: newCount });
    }

    else {
      return res.status(405).json({ error: "Method not allowed" });
    }

  } catch (err) {
    console.error("API Error:", err);
    return res.status(500).json({
      error: "Internal Server Error",
      message: err.message
    });
  }
}
// Note: We don't close the connection when using caching