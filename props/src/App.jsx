import { Component } from "react";
import GreeatingMessage from "./compoents/GreeatingMessage";
import Products from "./functionprops/Products";
import Food from "./functionprops/Food";
import Courses from "./functionprops/Courses";

class App extends Component {
  todayClass() {
    return "Today We are Learning Props";
  }
  render() {
    return (
      // <>
      //   <GreeatingMessage
      //     username="Ram"
      //     message={this.todayClass}
      //     examples={3}
      //     concepts={[
      //       "Features of react",
      //       "Components",
      //       "Ways to create component",
      //       "Jsx",
      //     ]}
      //     detailsOfProps={{
      //       props:
      //         "Used to transfer data from one component to another component",
      //       direction: "Props are the uni direction",
      //     }}
      //   />
      //   <GreeatingMessage
      //     username="Ravi"
      //     message={this.todayClass}
      //     examples={3}
      //     concepts={[
      //       "Features of react",
      //       "Components",
      //       "Ways to create component",
      //       "Jsx",
      //       "Reconsilation",
      //     ]}
      //     detailsOfProps={{
      //       props:
      //         "Used to transfer data from one component to another component",
      //       direction: "Props are the uni direction",
      //     }}
      //   />
      // </>
      <>
        <Products />
        <hr />
        <Food />
        <hr />
        <Courses />
      </>
    );
  }
}

export default App;
