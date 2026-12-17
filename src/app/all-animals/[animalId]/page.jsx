import animals from "@/data/animals.json";
import { notFound } from "next/navigation";

const AnimalDetailsPage = async ({ params }) => {
  const { animalId } = await params;

  const animal = animals.find((item) => item.id === Number(animalId));

  if (!animal) {
    notFound();
  }

  return (
    <div>
      <h1>{animal.name}</h1>
      <p>Type: {animal.type}</p>
      <p>Breed: {animal.breed}</p>
      <p>Price: ৳{animal.price}</p>
      <p>Weight: {animal.weight} KG</p>
      <p>Age: {animal.age} Years</p>
      <p>Location: {animal.location}</p>
      <p>{animal.description}</p>
    </div>
  );
};

export default AnimalDetailsPage;
