module.exports.typeDefs = `#graphql
  type User {
  id:ID!
  username:String!
  }
  type Chat {
    id:ID!
    user:User!
    message:[String!]!
  }
`;

// Types that exist are Int, Float, String, Boolean, ID
