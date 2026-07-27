function OutputBlock({ output }) {
  return (
    <>
      <h5>Output</h5>

      <pre className="bg-success text-white p-3 rounded">
        {output}
      </pre>
    </>
  );
}

export default OutputBlock;