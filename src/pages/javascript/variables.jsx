import TopicHeader from "../../components/common/TopicHeader";
import SectionCard from "../../components/common/SectionCard";
import CodeBlock from "../../components/common/CodeBlock";
import OutputBlock from "../../components/common/OutputBlock";
import InterviewQuestions from "../../components/common/InterviewQuestions";
import Summary from "../../components/common/Summary";
import NavigationButtons from "../../components/common/NavigationButtons";

function Variables() {
  return (
    <div className="container py-5">

      <TopicHeader
        title="JavaScript Variables"
        description="Learn JavaScript Variables from beginner to interview level with practical examples."
      />

      <SectionCard title="1. What is a Variable?">

        <p>
          A variable is a named container used to store data. The stored value
          can be used, updated, or modified later in the program.
        </p>

        <div className="alert alert-info mt-3">
          <strong>Real Life Example:</strong> Think of a variable as a labelled
          box. You can store something inside it and use or replace it whenever
          needed.
        </div>

      </SectionCard>

      <SectionCard title="2. Declaring Variables">

        <p>
          JavaScript provides three keywords to declare variables:
        </p>

        <ul>
          <li><strong>var</strong></li>
          <li><strong>let</strong></li>
          <li><strong>const</strong></li>
        </ul>

        <CodeBlock
          code={`var name = "Harish";

let age = 25;

const country = "India";`}
        />

      </SectionCard>

      <SectionCard title="3. var Example">

        <CodeBlock
          code={`var city = "Hyderabad";

city = "Bangalore";

console.log(city);`}
        />

        <OutputBlock
          output={`Bangalore`}
        />

        <p className="mt-3">
          <strong>var</strong> allows both reassignment and redeclaration.
        </p>

      </SectionCard>

      <SectionCard title="4. let Example">

        <CodeBlock
          code={`let marks = 80;

marks = 95;

console.log(marks);`}
        />

        <OutputBlock
          output={`95`}
        />

        <p className="mt-3">
          <strong>let</strong> allows reassignment but does not allow
          redeclaration in the same scope.
        </p>

      </SectionCard>

      <SectionCard title="5. const Example">

        <CodeBlock
          code={`const PI = 3.14;

// PI = 10;

console.log(PI);`}
        />

        <OutputBlock
          output={`3.14`}
        />

        <div className="alert alert-warning mt-3">
          <strong>const</strong> variables cannot be reassigned after
          initialization.
        </div>

      </SectionCard>

      <SectionCard title="6. Difference between var, let and const">

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>Feature</th>
              <th>var</th>
              <th>let</th>
              <th>const</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Scope</td>
              <td>Function</td>
              <td>Block</td>
              <td>Block</td>
            </tr>

            <tr>
              <td>Reassign</td>
              <td>✅ Yes</td>
              <td>✅ Yes</td>
              <td>❌ No</td>
            </tr>

            <tr>
              <td>Redeclare</td>
              <td>✅ Yes</td>
              <td>❌ No</td>
              <td>❌ No</td>
            </tr>

            <tr>
              <td>Hoisted</td>
              <td>✅ Yes</td>
              <td>✅ Yes (TDZ)</td>
              <td>✅ Yes (TDZ)</td>
            </tr>

          </tbody>

        </table>

      </SectionCard>

      <SectionCard title="7. Block Scope">

        <CodeBlock
          code={`{
    let x = 10;
    const y = 20;

    console.log(x);
    console.log(y);
}

console.log(x);`}
        />

        <OutputBlock
          output={`10
20

ReferenceError: x is not defined`}
        />

        <p className="mt-3">
          Variables declared with <strong>let</strong> and <strong>const</strong>
          are accessible only inside the block where they are declared.
        </p>

      </SectionCard>

      <SectionCard title="8. Function Scope">

        <CodeBlock
          code={`function demo(){

    var message = "Hello";

    console.log(message);

}

demo();

// console.log(message);`}
        />

        <OutputBlock
          output={`Hello`}
        />

        <p className="mt-3">
          Variables declared using <strong>var</strong> are function scoped.
        </p>

      </SectionCard>

      <SectionCard title="9. Variable Naming Rules">

        <ul>
          <li>Variable names can contain letters, digits, _ and $.</li>
          <li>They cannot start with a number.</li>
          <li>JavaScript keywords cannot be used as variable names.</li>
          <li>Variable names are case-sensitive.</li>
          <li>Use meaningful names like <code>userName</code> or <code>totalPrice</code>.</li>
        </ul>

      </SectionCard>

      <SectionCard title="10. Best Practices">

        <ul>
          <li>Use <strong>const</strong> by default.</li>
          <li>Use <strong>let</strong> only when the value changes.</li>
          <li>Avoid using <strong>var</strong> in modern JavaScript.</li>
          <li>Use camelCase naming convention.</li>
        </ul>

      </SectionCard>

      <SectionCard title="11. Interview Questions">

        <InterviewQuestions
          questions={[
            "What is a variable?",
            "Difference between var, let and const?",
            "What is block scope?",
            "What is function scope?",
            "Can const variables be modified?",
            "Why is let preferred over var?",
            "What is the Temporal Dead Zone (TDZ)?",
            "Are let and const hoisted?",
            "What are the rules for naming variables?",
            "Which keyword should you use in modern JavaScript?"
          ]}
        />

      </SectionCard>

      <SectionCard title="12. Coding Challenge">

        <p>
          Create three variables using <strong>var</strong>,
          <strong> let</strong> and <strong>const</strong>.
          Print your name, age and favourite programming language.
        </p>

      </SectionCard>

      <SectionCard title="13. Solution">

        <CodeBlock
          code={`var name = "Harish";

let age = 25;

const language = "JavaScript";

console.log(name);

console.log(age);

console.log(language);`}
        />

        <OutputBlock
          output={`Harish
25
JavaScript`}
        />

      </SectionCard>

      <SectionCard title="14. Summary">

        <Summary
          points={[
            "Variables are used to store data.",
            "JavaScript provides var, let and const.",
            "let and const are block scoped.",
            "var is function scoped.",
            "const cannot be reassigned.",
            "Prefer const by default and let when reassignment is required.",
            "Avoid using var in modern JavaScript applications."
          ]}
        />

      </SectionCard>

      <NavigationButtons
        previous="/javascript"
        next="/javascript/datatypes"
      />

    </div>
  );
}

export default Variables;