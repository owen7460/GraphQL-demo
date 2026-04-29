const { graphql, buildSchema } = require("graphql");

// buildSchema is a function that builds a schema for the graphql server
const schema = buildSchema(`
  type Query {
    foo: String
    count: Int
    }
  `);

// resolver
const root = {
  foo() {
    return "bar";
  },
  count() {
    return 123;
  },
};

// execute the query
graphql({
  schema,
  source: `
  query {
    foo
    count
  }
  `,
  rootValue: root,
}).then((res) => {
  console.log(res);
});
