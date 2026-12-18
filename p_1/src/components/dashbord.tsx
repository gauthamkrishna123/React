import Sidebar from "./sidebar"

type User = {
    name: string
}

type DashboardProps = {
    user: User
}

function Dashbord({ user }: DashboardProps) {
    return (
        <div>
            <Sidebar user={user} />
        </div>
    )
}

export default Dashbord