import AnimalCard from "@/components/AnimalCard";
import animals from "../../data/animals.json";

const AllAnimalsPage = () => {
  return (
    <div className="grid grid-cols-4 gap-4 max-w-6xl mx-auto my-8">
      {animals.map((animal) => (
        <div key={animal.id}>
          <AnimalCard animal={animal} />
        </div>
      ))}
    </div>
  );
};

export default AllAnimalsPage;
