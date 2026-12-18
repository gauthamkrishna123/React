type User ={
    name:string
}
type ProfileProps={
    user:User
}
function Profile({user}:ProfileProps){
    return(
        <>
        <p>welcomeee{user.name}</p>
        </>
    )
}
export default Profile