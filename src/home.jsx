  import React from "react";

  class Home extends React.Component {
    componentWillUnmount() {
      alert("disappears")
    }
    render() {
      return(
        <>
       <h1>home component</h1>
      </>
      )
    }
    }
    export default Home;