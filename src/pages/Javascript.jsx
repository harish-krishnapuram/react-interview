// import {React} from "react";

import { Link } from "react-router-dom";

const topics = [
  {
    id: 1,
    title: "Variables",
    description: "Learn var, let, const and scope.",
    slug:"variables",
  },
  {
    id: 2,
    title: "Data Types",
    description: "Primitive and Non-Primitive data types.",
    slug:"datatypes",
  },
  {
    id: 3,
    title: "Functions",
    description: "Function declaration, expression and arrow functions.",
    slug:"functions",
  },
  {
    id: 4,
    title: "Closures",
    description: "One of the most frequently asked interview topics.",
    slug:"closures",
  },
  {
    id: 5,
    title: "Promises",
    description: "Understand asynchronous programming.",
    slug:"promises",
  },
  {
    id: 6,
    title: "Async / Await",
    description: "Write asynchronous code in a cleaner way.",
    slug:"asyncawait",
  },
  {
    id: 7,
    title: "Event Loop",
    description: "Understand Call Stack, Web APIs and Callback Queue.",
    slug:"eventloop",
  },
  {
    id: 8,
    title: "Hoisting",
    description: "Learn how JavaScript moves declarations.",
    slug:"hoisting",
  },
  {
    id: 9,
    title: "Objects",
    description: "Object methods, destructuring and spread operator.",
    slug:"objects",
  },
  {
    id: 10,
    title: "Arrays",
    description: "map(), filter(), reduce(), find(), forEach().",
    slug:"arrays",
  },
  {
    id: 11,
    title: "DOM Manipulation",
    description: "Selecting and updating HTML elements.",
    slug:"dommanipulation",
  },
  {
    id: 12,
    title: "ES6 Features",
    description: "Template literals, modules, default parameters and more.",
    slug:"es6",
  },
];

function JavaScript() {
  return (
    <div className="container py-5">

      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">
          JavaScript Interview Preparation
        </h1>

        <p className="text-muted">
          Master JavaScript concepts with simple explanations and practical
          examples.
        </p>
      </div>

      <div className="row">

        {topics.map((topic) => (
          <div className="col-lg-4 col-md-6 mb-4" key={topic.id}>
            <div className="card shadow-sm h-100">

              <div className="card-body">

                <h4 className="card-title">
                  {topic.title}
                </h4>

                <p className="card-text">
                  {topic.description}
                </p>
                <Link to={`/javascript/${topic.slug}`}>
                <button className="btn btn-primary">
                  Learn More
                </button>
                </Link>

              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
}

export default JavaScript;