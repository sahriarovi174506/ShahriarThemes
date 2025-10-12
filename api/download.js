import { MongoClient } from "mongodb";

const uri = process.env.MONGO_URI; // add this in your Vercel env vars
const client = new MongoClient(uri);

export default async function handler(req, res) {
  try {
    await client.connect();
    const db = client.db("marketplace"); // your database name
    const collection = db.collection("downloads");

    if (req.method === "GET") {
      const { templateKey } = req.query;
      const record = await collection.findOne({ templateKey });
      res.status(200).json({ count: record?.count || 0 });
    }

    else if (req.method === "POST") {
      const { templateKey } = req.body;
      if (!templateKey) return res.status(400).json({ error: "Missing key" });

      const result = await collection.findOneAndUpdate(
        { templateKey },
        { $inc: { count: 1 } },
        { upsert: true, returnDocument: "after" }
      );
      res.status(200).json({ count: result.value?.count || 1 });
    }

    else {
      res.status(405).json({ error: "Method not allowed" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  } finally {
    await client.close();
  }
}
