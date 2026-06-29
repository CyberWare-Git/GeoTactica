import '../../styles/userCard.css'
import User from './user/User'
import UserInfo from './userInfo/UserInfo'

type Props = {
    id? : string
}

export default function UserCard({id}: Props){
    return(
        <aside className="userCard">
            <User id={id}/>
            <UserInfo id={id}/>
        </aside>
    )
}