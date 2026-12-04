import { Component } from "react";
import GreeatingMessage from "./compoents/GreeatingMessage";

class App extends Component {
  todayClass() {
    return "Today We are Learning Props";
  }
  render() {
    return (
      <>
        <GreeatingMessage
          username="Ram"
          message={this.todayClass}
          examples={3}
          concepts={[
            "Features of react",
            "Components",
            "Ways to create component",
            "Jsx",
          ]}
          detailsOfProps={{
            props:
              "Used to transfer data from one component to another component",
            direction: "Props are the uni direction",
          }}
        />
        <GreeatingMessage
          username="Ravi"
          message={this.todayClass}
          examples={3}
          concepts={[
            "Features of react",
            "Components",
            "Ways to create component",
            "Jsx",
            "Reconsilation",
          ]}
          detailsOfProps={{
            props:
              "Used to transfer data from one component to another component",
            direction: "Props are the uni direction",
          }}
        />
      </>
    );
  }
}

export default App;
