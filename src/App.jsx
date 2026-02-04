import React from "react";
import Home from "./home";

class App extends React.Component {
  constructor() {
    super();
    console.log("one")
    this.state={
      num:0
    }
    this.ch=this.changenum.bind(this);
  }
   
  changeNum() {
    this.setState({num:1})
  }
  changenum(){
    this.setState({num:this.state.num+1})
  }
  
  componentDidUpdate() {
    alert("numbner updated !")
  } 


  componentDidMount() {
    let c = document.getElementById("head");
    console.log(c);
    c.style.color = "red";
  }
  render() {
    console.log("two")
    return (
      <>

        <h1 id="head">App Component</h1>
        <h1>{this.state.num}</h1>
        <button onClick={this.ch}>Change Num</button>
        <h1>{this.state.num}</h1>
        {this.state.num===0?<home/>:alert("no home found")}
        <button onclick={this.ch}>click</button>


      </>
    )
  }
}

export default App;
