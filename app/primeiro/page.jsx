import Link from "next/link";
import Caixa from "../components/Caixa";
  

export default function Primeiro() {
  return (
    <>
      <div className="h-screen">
        <h1>Flexbox</h1>
        <div className="flex justify-center
        items-center h-full flex-wrap">
          <Caixa titulo="#1" />
          <Caixa titulo="#2" />
          <Caixa titulo="#3" />
          <Caixa titulo="#4" />
          <Caixa titulo="#5" />
        </div>
      </div>
    </>
  );
}
