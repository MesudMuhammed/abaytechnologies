import { useParams } from "react-router-dom";
import IndustryPage from "@/components/IndustryPage";
import { industryBySlug } from "@/data/industries";
import { NotFoundPage } from "@/pages/ErrorRoutes";

const IndustryRoute = () => {
  const { slug } = useParams<{ slug: string }>();
  const industry = industryBySlug(slug);
  if (!industry) return <NotFoundPage />;
  return <IndustryPage industry={industry} />;
};

export default IndustryRoute;
