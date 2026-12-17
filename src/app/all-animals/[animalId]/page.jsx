import AnimalDetails from "@/components/AnimalDetails";
import animals from "@/data/animals.json";
import { notFound } from "next/navigation";

export const generateStaticParams = async () => {
  return animals.map((animal) => ({
    animalId: animal.id.toString(),
  }));
};

const AnimalDetailsPage = async ({ params }) => {
  const { animalId } = await params;

  const animal = animals.find((item) => item.id === Number(animalId));

  if (!animal) {
    notFound();
  }

  return (
    <div>
      <AnimalDetails animal={animal}></AnimalDetails>
    </div>
  );
};

export default AnimalDetailsPage;
