function Fruits(props){
    console.log(props.arr)
    return(
        <>
            
            {props.arr.map((val,index)=> <li key={index}>{val}</li>)}   

        </>
    )
}



export default function UnorderedFriuts(){
    return(
       <ul>
        <Fruits arr={["apple","banana","orange","mango"]}/>
       </ul>
    )
}

export  function OrderedFriuts(){
    return(
       <ol>
        <Fruits arr={["guava","pineapple","grapes"]}/>
       </ol>
    )
}
