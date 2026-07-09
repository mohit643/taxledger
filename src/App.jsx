import { useState } from "react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import TurboTaxPage from "./pages/TurboTaxPage.jsx";
import QuickBooksPage from "./pages/QuickBooksPage.jsx";
import ComparePage from "./pages/ComparePage.jsx";
import AlternativesPage from "./pages/AlternativesPage.jsx";

const PAGES = {
  home: Home,
  turbotax: TurboTaxPage,
  quickbooks: QuickBooksPage,
  compare: ComparePage,
  alternatives: AlternativesPage,
};

export default function App() {
  const [page, setPage] = useState("home");
  const Page = PAGES[page];

  return (
    <div className="tlb-root">
      <Nav page={page} setPage={setPage} />
      <Page setPage={setPage} />
      <Footer />
    </div>
  );
}
