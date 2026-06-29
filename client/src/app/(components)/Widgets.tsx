'use client'

import {ProgressBar} from '@/components/ProgressBar'
import '../../styles/projects.css'
import '../../styles/battles.css'
import { Suspense, useEffect, useState } from 'react'



export function Projects(){
    const [projects, setProjects] = useState<Project[] | null>(null)
    const [error, setError] = useState<Error | null>(null)
    type Project = {
        _id: string;
        type: string;
        work: number;
        progress: number;
    }

    useEffect(() => {
        async function fetchProjects(){
            try{
                const res = await fetch('http://localhost:3000/projects/all')
                if (!res.ok) {
                    throw new Error(`HTTP error: Status ${res.status}`);
                }

                const data = await res.json()
                setProjects(data)
                setError(null)
            } catch (error) {
                setError(error as Error)
            }
        }

        fetchProjects()
    },[])

    if (error) {
        return <div>Error: {error.message}</div>
    }

    return(
        <div className="projects">
            <Suspense fallback={<div>Loading...</div>}>
                <div className="constructionProjects">
                    <h3>Build Orders</h3>
                    {
                        projects != null ?(
                        projects.map((project: Project) => {
                            if(project?.type == 'construction'){
                                return(
                                <div key={project?._id} className='order'>
                                    <div className='orderOptions'>
                                        <p>Iron Mine - Western Australia</p>
                                        <button className='orderButton'><p>Work</p></button>
                                    </div>
                                    {
                                        project?.progress == 0 ? (
                                            <ProgressBar progress={0}/>
                                        ) : (
                                            <ProgressBar progress={(project?.progress / project?.work) * 100}/>
                                        )
                                    }
                                </div>
                                )
                            }
                        }))
                        : null
                    }
                </div>
                <div className="researchProjects">
                    <h3>Research Orders</h3>
                    {
                        projects != null ?(
                        projects.map((project: Project) => {
                            if(project?.type == 'research'){
                                return(
                                <div key={project?._id} className='order'>
                                    <div className='orderOptions'>
                                        <p>Iron Mine - Western Australia</p>
                                        <button className='orderButton'><p>Work</p></button>
                                    </div>
                                    {
                                        project?.progress == 0 ? (
                                            <ProgressBar progress={0}/>
                                        ) : (
                                            <ProgressBar progress={(project?.progress / project?.work) * 100}/>
                                        )
                                    }
                                </div>
                                )
                            }
                        }))
                        : null
                    }
                </div>
            </Suspense>
        </div>
    )
}

export function Battles(){
    // const res = await fetch('http://localhost:3000/projects/all/')
    // const battles = await res.json()

    return(
        <div className="battles">
            <Suspense fallback={<div>Loading...</div>}>
                <h3>Active Battles</h3>
                <div className='battle'>
                    
                </div>
                <div className='battlesButtons'>
                    <button className='allBattlesButton'><p>All Battles</p></button>
                    <button className='pastBattlesButton'><p>Past Battles</p></button>
                </div>
            </Suspense>
        </div>
    )
}