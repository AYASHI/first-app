import { ProfileCard } from "@/components/ProfileCard";

export default function Home() {
  const namesArray = [{ name : "Ganna", work: "Student", age: "18"}, {name: "Farid", work: "Student", age: "15"}, {name: "Ahmad", work: "Engineer", age:"35"}];

  const mapFunc =(box) => {
    return <ProfileCard name={box.name} work={box.work} age={box.age}/>;
  };

  return <div>{namesArray.map(mapFunc)}</div>;
}
















//   const namesArrayObject = [
//     {
//     name: "Ganna",
//     work:"",
//   },
//   {
//     name: "Farid",
//     experience: ["HTML", "C#"]
//   },
//   {
//     name: "Ahmad",
//     experience: ["C++"]
//   }
// ];