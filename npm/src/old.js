const crypto = require("crypto");
module.exports = crypto.createDecipher("aes-192-cbc", "proof");
