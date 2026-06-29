'use client'

import { APIProvider, Map, MapCameraChangedEvent } from "@vis.gl/react-google-maps"
// import { Suspense } from "react"

export function WorldMap(){
    return(
        <div className="map">
            <APIProvider
            apiKey={'AIzaSyDu-eAfr--q688ujfNCYnenOZ5Q2at9O9I'}
            onLoad={() =>console.log("API key has loaded")}>
                <Map
                // height="400px"
                defaultZoom={13}
                defaultCenter={{ lat: -33.860664, lng: 151.208138 }}
                onCameraChanged={(event: MapCameraChangedEvent) => {
                    console.log("Camera changed:", event);
                }}
                />
            </APIProvider>
        </div>
    )
}