const { connectToDatabase } = require("./db");

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json"
};

function safeError(error) {
  return {
    name: error.name || "Error",
    message: error.message || "Unknown error",
    code: error.code || null
  };
}

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 200,
      headers,
      body: ""
    };
  }

  try {
    if (!process.env.MONGODB_URI) {
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({
          success: false,
          step: "ENV_CHECK",
          message: "MONGODB_URI is missing in Netlify Environment Variables."
        })
      };
    }

    const { db } = await connectToDatabase();

    const ping = await db.command({ ping: 1 });

    const result = await db.collection("connection_tests").insertOne({
      message: "MongoDB connected successfully from Mutahus Global",
      source: "Netlify Functions",
      ping,
      createdAt: new Date()
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        message: "MongoDB connected successfully.",
        database: "mutahus_global",
        collection: "connection_tests",
        insertedId: result.insertedId
      })
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        step: "MONGODB_CONNECTION",
        message: "MongoDB connection failed. Check Network Access, password, or cluster URL.",
        error: safeError(error)
      })
    };
  }
};
