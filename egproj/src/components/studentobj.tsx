function Student(){
    
    let student = {
        name:"rahul",
        age:34
    };
    return(
        <>
        {student.name}
        <h1>Name:{student.name}</h1>
        <h2>Age:{student.age}</h2>
        </>
    )
}                                   

export default Student