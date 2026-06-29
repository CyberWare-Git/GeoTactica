'use client'

import type { NextPage } from "next"
import { Suspense } from "react"
// import "../../../styles/Nation.module.css"
import {
    APIProvider,
    Map,
    MapCameraChangedEvent,
  } from '@vis.gl/react-google-maps'

const Nation: NextPage = () =>{
    return(
        <Suspense fallback={<p>Loading map...</p>}>
            <APIProvider apiKey={'AIzaSyAD6pELN6uuefCuZYWTrOqhAKkSTU_Qwdo'} onLoad={() => console.log('Maps API has loaded.')}>
        <Map
        style={{width: '100vw', height: '100vh'}}
        defaultCenter={{lat: 22.54992, lng: 0}}
        defaultZoom={3}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        onCameraChanged={ (ev: MapCameraChangedEvent) =>
            console.log('camera changed:', ev.detail.center, 'zoom:', ev.detail.zoom)
        }
        mapId='da37f3254c6a6d1c'
        >
        </Map>
    </APIProvider>
    <p>tests</p>
        </Suspense>
    )
}



export default Nation