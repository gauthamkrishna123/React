function Array(){
    const users = ["Manu", "Rahul", "Raju"];
    
    return(
        <>
        <h2>user List</h2>

            {users.map((user, index) => (
                <h3 key={index}>{user}</h3>
            ))}
        </>
    )
}

export default Array