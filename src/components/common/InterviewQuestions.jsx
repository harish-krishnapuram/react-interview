function InterviewQuestions({ questions }) {
  return (
    <ol>

      {questions.map((question, index) => (

        <li key={index}>
          {question}
        </li>

      ))}

    </ol>
  );
}

export default InterviewQuestions;