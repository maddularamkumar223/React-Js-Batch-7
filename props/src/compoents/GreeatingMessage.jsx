import { Component } from "react";

class GreeatingMessage extends Component {
  render() {
    console.log(this.props);
    console.log(this.props.username);
    return (
      <>
        <h1>Good Morning {this.props.username}</h1>
        <h3>{this.props.message()}</h3>
        <h3>Examples:{this.props.examples}</h3>
        <h3>Concepts Covered</h3>
        <ul>
          {this.props.concepts.map((value) => {
            return <li>{value}</li>;
          })}
        </ul>

        <h3>Definition: {this.props.detailsOfProps.props}</h3>
        <h3>Rule: {this.props.detailsOfProps.direction}</h3>
      </>
    );
  }
}
export default GreeatingMessage;
