import { Link } from "react-router-dom";
import usePageTitle from "@/hooks/use-page-title";

const NotFound = () => {
  usePageTitle("Page not found");
  return (
    <section className="px-page pb-24 pt-10">
      <p className="label text-accent-ink">404</p>
      <h1 className="display-xl mt-5">Not found</h1>
      <Link to="/portfolio" className="mt-10 inline-block font-sans text-sm underline hover:text-accent-ink">
        Back to work
      </Link>
    </section>
  );
};

export default NotFound;
