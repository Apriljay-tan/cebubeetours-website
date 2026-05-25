/* eslint-disable @typescript-eslint/no-explicit-any */
import { Helmet } from "react-helmet-async";
import ErrorBoundary from "../ui/ErrorBoundary";
import { SITE_CONFIG } from "../data/siteConfig";

const SEO = ({ pageTitle }: any) => {
  return (
    <ErrorBoundary>
      <Helmet>
        <meta charSet="utf-8" />
        <title>
          {pageTitle} | {SITE_CONFIG.companyName}
        </title>
        <meta name="robots" content="noindex, follow" />
        <meta
          name="description"
          content="Cebu and Bohol travel packages for joiner and private tours."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no" />
      </Helmet>
    </ErrorBoundary>
  );
};

export default SEO;
