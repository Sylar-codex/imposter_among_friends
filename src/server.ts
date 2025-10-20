const { createServer } = require("node:http");
const { yoga } = require("index");

// Create a Yoga instance with a GraphQL schema.

// Pass it into a server to hook into request handlers.
const server = createServer(yoga);

// Start the server and you're done!
server.listen(4000, () => {
  console.info("Server is running on http://localhost:4000/graphql");
});
