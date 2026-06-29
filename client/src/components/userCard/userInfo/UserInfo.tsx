import { ProgressBarNarrow } from "../../ProgressBar";

type Props = {
    id? : string
}

export default function UserInfo({id}: Props){
    return(
        <div className='userInfo' id={id}>
            {/* User experience level progress bar */}
            <label htmlFor='userLevel'>Experience Level</label>
            <label className='subLabel' htmlFor='userLevel'>Level 1 - 1/100</label>
            <ProgressBarNarrow id="userLevel" progress={40}/>

            {/* User military level progress bar */}
            <label htmlFor='militaryRank'>Military Rank</label>
            <label className='subLabel' htmlFor='militaryRank'>Level 1 - 1/100</label>
            <ProgressBarNarrow id="militaryRank" progress={100}/>

            {/* User builder level progress bar */}
            <label htmlFor='builderLevel'>Builder Level</label>
            <label className='subLabel' htmlFor='builderLevel'>Level 1 - 1/100</label>
            <ProgressBarNarrow id="builderLevel" progress={40}/>

            {/* User education level progress bar */}
            <label htmlFor='educationLevel'>Education Level</label>
            <label className='subLabel' htmlFor='educationLevel'>Level 1 - 1/100</label>
            <ProgressBarNarrow id='educationLevel' progress={40}/>
        </div>
    )
}