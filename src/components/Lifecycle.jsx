import React from "react";

class Lifecycle extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0,test:'hello world' };
  }
  componentDidMount() {
    console.log("Mounted");
  }
  componentDidUpdate(prevProps, prevState) {
    if (prevState.count !== this.state.count) {
      console.log("Count Updated");
    }
    }
    componentWillUnmount() {
    console.log("Unmounted");
  }
  render() {
    console.log("Render");
    return (
      <div>
        <h2>{this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
        <p>{this.state.test}</p>
      </div>
    );
  }
}

export default Lifecycle;