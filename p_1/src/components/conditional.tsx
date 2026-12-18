function Conditional(){
    const isLoggedIn = true
    return(
        <div>
            {
                isLoggedIn?"welcome back":"go back"
            }
        </div>
    )
}
export default Conditional