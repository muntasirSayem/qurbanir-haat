export const instant = false;
import AnimalDetails from "@/components/AnimalDetails";
import BookingForm from "@/components/BookingForm";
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
      <AnimalDetails animal={animal} />
      <div className="mx-4 md:mx-0">
        <BookingForm animal={animal} />
      </div>
    </div>
  );
};

export default AnimalDetailsPage;
