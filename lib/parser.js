exports.generateCommand = function (input) {
  // Later you'll hook this to GPT
  return {
    command: "find . -type f -mtime -3",
    explanation: "Search for all files modified in the last 3 days"
  };
};