import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ErrorPage from "@/components/ErrorPage";

export const Unauthorized = () => (
  <ErrorPage
    code="401"
    title="Sign in required"
    message="This page needs authentication. Please sign in, or contact us if you believe this is a mistake."
  />
);

export const Forbidden = () => (
  <ErrorPage
    code="403"
    title="Access denied"
    message="You don't have permission to view this page. If you need access, get in touch with our team."
  />
);

export const ServerError = () => (
  <ErrorPage
    code="500"
    title="Something went wrong on our side"
    message="An unexpected error occurred. Our team has been notified — please try again in a moment."
  />
);

export const ServiceUnavailable = () => (
  <ErrorPage
    code="503"
    title="Temporarily unavailable"
    message="We're doing scheduled maintenance. The site will be back shortly — thanks for your patience."
  />
);

export const NotFoundPage = () => {
  const location = useLocation();
  useEffect(() => {
    console.error("404: route not found:", location.pathname);
  }, [location.pathname]);

  return (
    <ErrorPage
      code="404"
      title="This page doesn't exist"
      message="The page you're looking for may have moved or never existed. Try one of the links below."
    />
  );
};
