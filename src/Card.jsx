import React from "react";

class Card extends React.Component{
    render(){
        return(
         <div style={{border:"2px solid",textAlign:'center',width:"200px",height:"350px",padding:"10px",backgroundColor:"yellow",borderRadius:"10px"}}>
         <img style={{width:"200px"}} src={this.props.image_url}></img>
         <h1>{this.props.title}</h1>
      <p>Get the app now start ordering your favourite food</p>
     
    </div>)
        
    }

}
export default Card;
 