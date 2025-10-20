interface User {
  name: string;
  email: string;
}

let users: User[] = [];

module.exports.resolvers = {
  Query: {
    users: () => {
      return users;
    },
  },
};
