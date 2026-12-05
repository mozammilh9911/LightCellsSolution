
import { Routes, Route } from "react-router-dom";
import "./App.css";

// Page Imports
import Biotechnology from "./pages/Biotechnology";
import BioAbout from "./pages/BioAbout";
import Products from "./pages/Products";
import InformationTechnology from "./pages/InformationTechnology";
import About from "./pages/About";
import ContactUs from "./pages/Contactus";
import BioLayout from "./pages/BioLayout";
import ApplicationsHome from "./pages/ApplicationsHome";
import AppPage from "./pages/AppPage";
import EquipmentHome from "./pages/EquipmentHome";
import EquipmentPage from "./pages/EquipmentPage";
import GetAQuote from "./pages/GetAQuote";

function App() {
  return (
    <Routes>

      {/* 1. MAIN WEBSITE HOME PAGE */}
      <Route path="/" element={<BioLayout />}>
        <Route index element={<Biotechnology />} />
      </Route>

      {/* 2. BIOTECHNOLOGY ROUTES */}
      <Route path="/biotechnology" element={<BioLayout />}>
        <Route index element={<Biotechnology />} />

        <Route path="about" element={<BioAbout />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<ContactUs />} />

        {/* Get A Quote */}
        <Route path="getaquote" element={<GetAQuote />} />

        {/* Applications */}
        <Route path="applications" element={<ApplicationsHome />} />

        {/* Application Category */}
        <Route
          path="applications/:categorySlug"
          element={<AppPage />}
        />

        {/* Application Subcategory */}
        <Route
          path="applications/:categorySlug/:subSlug"
          element={<AppPage />}
        />

        {/* Application Product */}
        <Route
          path=":categorySlug/:subSlug/:itemSlug"
          element={<AppPage />}
        />

        {/* Old Product URL Compatibility */}
        <Route
          path="applications/:categorySlug/:subSlug/:itemSlug"
          element={<AppPage />}
        />

        {/* Laboratory Equipment */}
        <Route path="equipment" element={<EquipmentHome />} />

        <Route
          path="equipment/:equipSlug"
          element={<EquipmentPage />}
        />
      </Route>

      {/* 3. OTHER WEBSITE ROUTES */}
      <Route path="/contact" element={<BioLayout />}>
        <Route index element={<ContactUs />} />
      </Route>

      <Route path="/Information" element={<BioLayout />}>
        <Route index element={<InformationTechnology />} />
      </Route>

      <Route path="/about" element={<BioLayout />}>
        <Route index element={<About />} />
      </Route>

      <Route path="/products" element={<Products />} />

      <Route path="/bio-products" element={<Products />} />

    </Routes>
  );
}

export default App;
