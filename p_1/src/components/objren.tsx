function Objren(){
    type User={
        id:number,
        name:string
    }
    let users:User[] = [
        {id:1,name:"ronaldo"},
        {id:2,name:"messi"},
        {id:3,name:"neymar"}
    ]
    return(
        <div>
            {
                users.map((user)=>(
                    <h2 key={user.id}>{user.name} {user.id}</h2>
                ))
            }
        </div>
    )
}
export default Objren