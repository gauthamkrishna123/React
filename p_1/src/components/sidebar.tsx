import Profile from "./profile"
type User ={
    name:string
}
type Sidebar ={
    user:User
}
        function Sidebar({user}:Sidebar){
    return(
        <div>
            <Profile user={user}/>
        </div>
    )
}
export default Sidebar