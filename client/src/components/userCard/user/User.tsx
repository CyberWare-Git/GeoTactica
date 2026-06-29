import Image from 'next/image';
import profileImage from '../../../../public/Profile.jpeg'

type Props = {
    id? : string
}

export default function User({id}: Props){
    return(
        <div className='user' id={id}>
          <Image src={profileImage} alt='Profile'/>
        </div>
    )
}