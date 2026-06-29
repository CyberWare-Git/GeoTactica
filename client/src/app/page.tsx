import '../styles/home.css'
import {Battles, Projects} from './(components)/Widgets';
// import {WorldMap} from './(components)/Map';

export default function Home() {
  return (
    <main className="home">
      <Projects/>
      <Battles/>
      {/* <WorldMap/> */}
    </main>
  );
}
