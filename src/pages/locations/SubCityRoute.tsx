import { useParams } from "react-router-dom";
import LocationPage from "@/components/LocationPage";
import { subCityBySlug } from "@/data/subCities";
import { NotFoundPage } from "@/pages/ErrorRoutes";

const SubCityRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  const area = subCityBySlug(slug);
  if (!area) return <NotFoundPage />;
  return <LocationPage {...area} />;
};

export default SubCityRoute;
