type Props = {
    id? : string
    progress : number
}

export function ProgressBarNarrow({progress, id}: Props){
    return(
        <div id={id} className='progressBar'>
            <div className='slider' style={{width:`${progress}%`}}></div>
        </div>
    )
}

export function ProgressBar({progress, id}: Props){
    return(
        <div id={id} className='progressBar'>
            <div className='slider' style={{width:`${progress}%`}}>{`${progress}%`}</div>
        </div>
    )
}