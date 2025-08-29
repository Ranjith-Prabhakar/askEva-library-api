const logger = {
  stream: {
    write: (message) => console.log(message.trim()),
  },
};

module.exports = logger;
