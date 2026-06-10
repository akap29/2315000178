const { Log } = require("./logger");

async function testLogger() {
  await Log(
    "frontend",
    "info",
    "api",
    "Testing logging middleware"
  );
}

testLogger();