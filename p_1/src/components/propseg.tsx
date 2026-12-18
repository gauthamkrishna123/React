type props={
    name:string,
    age:number
}

// function Welcome(props:props){
//     return(
//         <div>
//             <h1>hello,{props.name}</h1>
//             <p>Age:{props.age}</p>
//         </div>
//     )
// }
// export default Welcome

function Welcome({name,age}:props){
    return(
        <>
        <h1>hello!{name}</h1>
        <h2>age:{age}</h2>
        </>
    )
}
export default Welcome