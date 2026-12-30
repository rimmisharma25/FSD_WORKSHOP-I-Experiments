# Experiment 04: Building a Basic GraphQL API

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
To build a basic GraphQL API integrated with Express.js using `graphql` and `express-graphql`, define a `Student` schema and query resolvers, and test queries via GraphiQL / HTTP POST.

## Files
- `server.js` — Express + GraphQL server running on port `4000` at `/graphql`.
- `package.json` — ES module config and dependencies (`express@4`, `graphql`, `express-graphql`).

## Steps to Run
```cmd
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute:
```graphql
query {
  students { id name age branch }
}
```
and
```graphql
query {
  student(id: "1") { name branch }
}
```

## Output
See [`../output/Experiment-04.png`](../output/Experiment-04.png).

## Result
The GraphQL server ran at `http://localhost:4000/graphql` and accurately returned only the requested fields for both the `students` list query and the single `student(id: "1")` query.
