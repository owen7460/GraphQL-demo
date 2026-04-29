const { graphql, buildSchema } = require("graphql");

const schema = buildSchema(`
  type Query {
    foo: String
  `);
