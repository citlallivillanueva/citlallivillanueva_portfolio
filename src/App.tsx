import { BrowserRouter, Navigate, Route, Routes, useParams } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Presentation from "./pages/Presentation";
import Home from "./pages/Home";
import Project from "./pages/Project";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Shop from "./pages/Shop";
import Links from "./pages/Links";

/** Old /work/:slug links (live briefly before /portfolio existed). */
const LegacyProjectRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/portfolio/work/${slug}`} replace />;
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Presentation />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/links" element={<Links />} />
      <Route path="/portfolio" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<Project />} />
        <Route path="about" element={<About />} />
      </Route>
      <Route path="/about" element={<Navigate to="/portfolio/about" replace />} />
      <Route path="/work/:slug" element={<LegacyProjectRedirect />} />
      <Route element={<Layout />}>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
