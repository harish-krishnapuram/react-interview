// import React from "react";

function Home() {
  return (
    <div className="container py-5">
      <h1>Testing...</h1>
      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-primary">
          React Interview Practice
        </h1>

        <p className="lead text-muted mt-3">
          Learn React from basics to advanced concepts with interview questions,
          coding examples, and hands-on practice.
        </p>

        <button className="btn btn-primary btn-lg mt-3">
          Start Learning
        </button>
      </div>

      {/* Features */}
      <div className="row g-4">

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <h3>⚛️ React</h3>
              <p>
                Components, Props, State, Lifecycle Methods, Hooks,
                Routing, Forms and more.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <h3>🧠 JavaScript</h3>
              <p>
                Closures, Promises, Event Loop, Async/Await,
                Hoisting, ES6, Arrays and Objects.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card h-100 shadow-sm">
            <div className="card-body text-center">
              <h3>💻 Coding</h3>
              <p>
                Practice coding questions, mini projects,
                debugging exercises and interview challenges.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Topics */}
      <div className="mt-5">
        <h2 className="text-center mb-4">Popular Topics</h2>

        <div className="row g-3">

          <div className="col-md-3">
            <div className="card text-center p-3">
              useState
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              useEffect
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              Redux Toolkit
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              React Router
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              Lifecycle Methods
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              Context API
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              Performance
            </div>
          </div>

          <div className="col-md-3">
            <div className="card text-center p-3">
              Interview Questions
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Home;