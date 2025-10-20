const { createYoga, createSchema } = require("graphql-yoga");
const { typeDefs } = require("./schema");
const { resolvers } = require("./resolvers");

module.exports.yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
});
