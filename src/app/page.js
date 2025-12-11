import Image from "next/image";
import styles from "./page.module.css";
import Lot from './components/Lot'
import Nav from "./components/Nav";


export default function Home() {
  return (
   <main>
    <h1 className="text-blue-200">hello world1</h1>
    <Lot />
    <Nav/>
   </main>
  );
}
