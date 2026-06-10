const axios = require("axios");

async function Log(stack, level, packageName, message) {
  try {
    console.log({
      stack,
      level,
      package: packageName,
      message
    });
  } catch (error) {
    console.error("Logging failed:", error.message);
  }
}

module.exports = { Log };