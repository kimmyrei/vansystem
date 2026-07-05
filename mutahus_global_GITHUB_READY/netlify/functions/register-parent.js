const bcrypt = require("bcryptjs");
const { connectToDatabase } = require("./db");

const headers = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

function response(statusCode, body) {
  return {
    statusCode,
    headers,
    body: JSON.stringify(body)
  };
}

exports.handler = async function (event) {
  if (event.httpMethod === "OPTIONS") {
    return response(200, {});
  }

  if (event.httpMethod !== "POST") {
    return response(405, {
      success: false,
      message: "Method not allowed. Use POST only."
    });
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const name = (data.name || "").trim();
    const phone = (data.phone || "").trim();
    const email = (data.email || "").trim().toLowerCase();
    const password = data.password || "";

    if (!name || !phone || !email || !password) {
      return response(400, {
        success: false,
        message: "Please fill in all required fields."
      });
    }

    if (password.length < 6) {
      return response(400, {
        success: false,
        message: "Password must be at least 6 characters."
      });
    }

    const { db } = await connectToDatabase();
    const parents = db.collection("parents");

    const existingParent = await parents.findOne({ email });

    if (existingParent) {
      return response(409, {
        success: false,
        message: "This email is already registered."
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newParent = {
      name,
      phone,
      email,
      passwordHash,
      status: "Active",
      role: "parent",
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await parents.insertOne(newParent);

    return response(200, {
      success: true,
      message: "Parent registered successfully.",
      parentId: result.insertedId
    });
  } catch (error) {
    return response(500, {
      success: false,
      message: "Parent registration failed.",
      error: {
        name: error.name,
        message: error.message
      }
    });
  }
};
