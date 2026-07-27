import TopicHeader from "../../components/common/TopicHeader";
import SectionCard from "../../components/common/SectionCard";
import CodeBlock from "../../components/common/CodeBlock";
import OutputBlock from "../../components/common/OutputBlock";
import InterviewQuestions from "../../components/common/InterviewQuestions";
import Summary from "../../components/common/Summary";
import NavigationButtons from "../../components/common/NavigationButtons";

function Functions() {
  return (
    <div className="container py-5">

      <TopicHeader
        title="JavaScript Functions"
        description="Learn JavaScript functions from beginner to interview level with examples."
      />

      <SectionCard title="1. What is a Function?">

        <p>
          A function is a reusable block of code that performs a specific task.
          Instead of writing the same code multiple times, we write it once and
          call it whenever needed.
        </p>

        <div className="alert alert-info mt-3">
          <strong>Real Life Example:</strong> Think of a coffee machine.
          Whenever you press the button, it performs the same task without
          rewriting the process.
        </div>

      </SectionCard>

      <SectionCard title="2. Function Declaration">

        <CodeBlock
          code={`function greet() {
    console.log("Hello");
}

greet();`}
        />

        <OutputBlock output={`Hello`} />

      </SectionCard>

      <SectionCard title="3. Function Expression">

        <CodeBlock
          code={`const greet = function () {
    console.log("Hello");
};

greet();`}
        />

        <OutputBlock output={`Hello`} />

      </SectionCard>

      <SectionCard title="4. Arrow Function">

        <CodeBlock
          code={`const greet = () => {
    console.log("Hello React");
};

greet();`}
        />

        <OutputBlock output={`Hello React`} />

      </SectionCard>

      <SectionCard title="5. Parameters & Arguments">

        <p>
          Parameters are variables defined in the function declaration.
          Arguments are the values passed while calling the function.
        </p>

        <CodeBlock
          code={`function add(a, b){
    console.log(a + b);
}

add(10, 20);`}
        />

        <OutputBlock output={`30`} />

      </SectionCard>

      <SectionCard title="6. Return Statement">

        <CodeBlock
          code={`function multiply(a, b){
    return a * b;
}

const result = multiply(5,4);

console.log(result);`}
        />

        <OutputBlock output={`20`} />

      </SectionCard>

      <SectionCard title="7. Anonymous Function">

        <CodeBlock
          code={`setTimeout(function () {
    console.log("Executed");
},1000);`}
        />

        <p className="mt-3">
          Anonymous functions don't have a function name. They are commonly
          used as callback functions.
        </p>

      </SectionCard>

      <SectionCard title="8. IIFE (Immediately Invoked Function Expression)">

        <CodeBlock
          code={`(function () {
    console.log("IIFE Executed");
})();`}
        />

        <OutputBlock output={`IIFE Executed`} />

      </SectionCard>

      <SectionCard title="9. Callback Function">

        <CodeBlock
          code={`function greet(name, callback){

    console.log("Hello " + name);

    callback();

}

function bye(){

    console.log("Good Bye");

}

greet("Harish", bye);`}
        />

        <OutputBlock
          output={`Hello Harish
Good Bye`}
        />

      </SectionCard>

      <SectionCard title="10. Function Hoisting">

        <CodeBlock
          code={`greet();

function greet(){
    console.log("Hoisted");
}`}
        />

        <OutputBlock output={`Hoisted`} />

        <div className="alert alert-warning mt-3">
          Function declarations are hoisted, but function expressions and arrow
          functions are not.
        </div>

      </SectionCard>

      <SectionCard title="11. Function Declaration vs Function Expression">

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>Function Declaration</th>
              <th>Function Expression</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Hoisted</td>
              <td>Not Hoisted</td>
            </tr>

            <tr>
              <td>Can call before declaration</td>
              <td>Cannot call before declaration</td>
            </tr>

            <tr>
              <td>Named Function</td>
              <td>Stored in Variable</td>
            </tr>

          </tbody>

        </table>

      </SectionCard>

      <SectionCard title="12. Interview Questions">

        <InterviewQuestions
          questions={[
            "What is a function?",
            "Why do we use functions?",
            "Difference between function declaration and function expression?",
            "What is an arrow function?",
            "What is an anonymous function?",
            "What is an IIFE?",
            "What is a callback function?",
            "Which functions are hoisted?",
            "What is the return keyword?",
            "Difference between parameters and arguments?"
          ]}
        />

      </SectionCard>

      <SectionCard title="13. Coding Challenge">

        <p>
          Write a function that accepts two numbers and returns the greater
          number.
        </p>

      </SectionCard>

      <SectionCard title="14. Solution">

        <CodeBlock
          code={`function greater(a,b){

    if(a>b){
        return a;
    }

    return b;

}

console.log(greater(20,40));`}
        />

        <OutputBlock output={`40`} />

      </SectionCard>

      <SectionCard title="15. Summary">

        <Summary
          points={[
            "Functions help us reuse code.",
            "Functions improve code readability.",
            "Functions can accept parameters.",
            "Functions can return values.",
            "Arrow functions are widely used in React.",
            "Function declarations are hoisted.",
            "Callbacks are heavily used in asynchronous JavaScript."
          ]}
        />

      </SectionCard>

      <NavigationButtons
        previous="/javascript/datatypes"
        next="/javascript/scope"
      />

    </div>
  );
}

export default Functions;