function CodeBlock({ code }) {
  return (
    <pre className="bg-dark text-white p-3 rounded">
      <code>{code}</code>
    </pre>
  );
}

export default CodeBlock;