import TopicHeader from "../../components/common/TopicHeader";
import SectionCard from "../../components/common/SectionCard";
import CodeBlock from "../../components/common/CodeBlock";
import OutputBlock from "../../components/common/OutputBlock";
import InterviewQuestions from "../../components/common/InterviewQuestions";
import Summary from "../../components/common/Summary";
import NavigationButtons from "../../components/common/NavigationButtons";

function DataTypes() {
  return (
    <div className="container py-5">

      <TopicHeader
        title="JavaScript Data Types"
        description="Learn JavaScript Data Types from beginner to interview level with practical examples."
      />

      <SectionCard title="1. What are Data Types?">

        <p>
          Data types define the type of value that can be stored in a variable.
          JavaScript automatically determines the type of a value when it is assigned.
        </p>

        <div className="alert alert-info mt-3">
          <strong>Example:</strong> A person's name is a <strong>String</strong>,
          age is a <strong>Number</strong>, and whether they passed is a
          <strong> Boolean</strong>.
        </div>

      </SectionCard>

      <SectionCard title="2. Types of Data Types">

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>Primitive</th>
              <th>Non-Primitive</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>String</td>
              <td>Object</td>
            </tr>

            <tr>
              <td>Number</td>
              <td>Array</td>
            </tr>

            <tr>
              <td>Boolean</td>
              <td>Function</td>
            </tr>

            <tr>
              <td>Undefined</td>
              <td>Date</td>
            </tr>

            <tr>
              <td>Null</td>
              <td>Map</td>
            </tr>

            <tr>
              <td>Symbol</td>
              <td>Set</td>
            </tr>

            <tr>
              <td>BigInt</td>
              <td>-</td>
            </tr>

          </tbody>

        </table>

      </SectionCard>

      <SectionCard title="3. String">

        <CodeBlock
          code={`let name = "Harish";

console.log(name);

console.log(typeof name);`}
        />

        <OutputBlock
          output={`Harish

string`}
        />

      </SectionCard>

      <SectionCard title="4. Number">

        <CodeBlock
          code={`let age = 25;

console.log(age);

console.log(typeof age);`}
        />

        <OutputBlock
          output={`25

number`}
        />

      </SectionCard>

      <SectionCard title="5. Boolean">

        <CodeBlock
          code={`let isLoggedIn = true;

console.log(isLoggedIn);

console.log(typeof isLoggedIn);`}
        />

        <OutputBlock
          output={`true

boolean`}
        />

      </SectionCard>

      <SectionCard title="6. Undefined">

        <CodeBlock
          code={`let city;

console.log(city);

console.log(typeof city);`}
        />

        <OutputBlock
          output={`undefined

undefined`}
        />

        <p className="mt-3">
          A variable that has been declared but not assigned a value is
          <strong> undefined</strong>.
        </p>

      </SectionCard>

      <SectionCard title="7. Null">

        <CodeBlock
          code={`let salary = null;

console.log(salary);

console.log(typeof salary);`}
        />

        <OutputBlock
          output={`null

object`}
        />

        <div className="alert alert-warning mt-3">
          <strong>Interview Point:</strong> Although <code>null</code> is a
          primitive value, <code>typeof null</code> returns
          <strong> "object"</strong>. This is a legacy behaviour in JavaScript.
        </div>

      </SectionCard>

      <SectionCard title="8. Symbol">

        <CodeBlock
          code={`const id = Symbol("id");

console.log(id);

console.log(typeof id);`}
        />

        <OutputBlock
          output={`Symbol(id)

symbol`}
        />

      </SectionCard>

      <SectionCard title="9. BigInt">

        <CodeBlock
          code={`const number = 123456789012345678901234567890n;

console.log(typeof number);`}
        />

        <OutputBlock
          output={`bigint`}
        />

      </SectionCard>

      <SectionCard title="10. Object">

        <CodeBlock
          code={`const student = {

  name: "Harish",

  age: 25

};

console.log(student);

console.log(typeof student);`}
        />

        <OutputBlock
          output={`object`}
        />

      </SectionCard>

      <SectionCard title="11. Array">

        <CodeBlock
          code={`const numbers = [10,20,30];

console.log(typeof numbers);

console.log(Array.isArray(numbers));`}
        />

        <OutputBlock
          output={`object

true`}
        />

        <div className="alert alert-secondary mt-3">
          Arrays are technically objects. Use
          <strong> Array.isArray()</strong> to check if a value is an array.
        </div>

      </SectionCard>

      <SectionCard title="12. Function">

        <CodeBlock
          code={`function greet(){

   console.log("Hello");

}

console.log(typeof greet);`}
        />

        <OutputBlock
          output={`function`}
        />

      </SectionCard>

      <SectionCard title="13. typeof Operator">

        <CodeBlock
          code={`console.log(typeof 100);

console.log(typeof "React");

console.log(typeof true);

console.log(typeof []);

console.log(typeof {});`}
        />

        <OutputBlock
          output={`number

string

boolean

object

object`}
        />

      </SectionCard>

      <SectionCard title="14. Primitive vs Non-Primitive">

        <table className="table table-bordered">

          <thead className="table-dark">

            <tr>
              <th>Primitive</th>
              <th>Non-Primitive</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Immutable</td>
              <td>Mutable</td>
            </tr>

            <tr>
              <td>Stored by Value</td>
              <td>Stored by Reference</td>
            </tr>

            <tr>
              <td>7 Types</td>
              <td>Objects, Arrays, Functions etc.</td>
            </tr>

          </tbody>

        </table>

      </SectionCard>

      <SectionCard title="15. Interview Questions">

        <InterviewQuestions
          questions={[
            "What are JavaScript data types?",
            "How many primitive data types are there?",
            "Difference between primitive and non-primitive?",
            "Difference between null and undefined?",
            "Why does typeof null return 'object'?",
            "How do you check whether a variable is an array?",
            "What is Symbol?",
            "What is BigInt?",
            "What does typeof return for arrays?",
            "What does typeof return for functions?"
          ]}
        />

      </SectionCard>

      <SectionCard title="16. Coding Challenge">

        <p>
          Create one variable for every primitive data type and print
          both its value and its type using <code>typeof</code>.
        </p>

      </SectionCard>

      <SectionCard title="17. Solution">

        <CodeBlock
          code={`let name = "Harish";

let age = 25;

let isStudent = true;

let city;

let salary = null;

let id = Symbol("id");

let big = 100n;

console.log(typeof name);

console.log(typeof age);

console.log(typeof isStudent);

console.log(typeof city);

console.log(typeof salary);

console.log(typeof id);

console.log(typeof big);`}
        />

      </SectionCard>

      <SectionCard title="18. Summary">

        <Summary
          points={[
            "JavaScript has 7 primitive data types.",
            "Objects, Arrays and Functions are non-primitive.",
            "Use typeof to check data types.",
            "Use Array.isArray() to identify arrays.",
            "typeof null returns 'object' because of a historical JavaScript behaviour.",
            "Primitive values are stored by value, while non-primitive values are stored by reference."
          ]}
        />

      </SectionCard>

      <NavigationButtons
        previous="/javascript/variables"
        next="/javascript/functions"
      />

    </div>
  );
}

export default DataTypes;