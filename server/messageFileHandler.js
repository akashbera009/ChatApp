const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "./messages.json");

function readMessageData() {
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify({ messages: [] }, null, 2));
    }

    const raw = fs.readFileSync(filePath, "utf-8");

    return JSON.parse(raw);
  } catch (error) {
    console.error("Error reading file:", error);
    return { messages: [] };
  }
}

function writeMessageData(data) {
  try {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error("Error writing file:", error);
  }
}

module.exports = { readMessageData, writeMessageData };
