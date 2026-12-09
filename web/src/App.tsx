import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import NurseryPrimary from "./pages/NurseryPrimary";
import College from "./pages/College";
import Academics from "./pages/Academics";
import Admissions from "./pages/Admissions";
import StudentLife from "./pages/StudentLife";
import Parents from "./pages/Parents";
import Staff from "./pages/Staff";
import Media from "./pages/Media";
import StudentPortal from "./pages/StudentPortal";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="nursery-primary" element={<NurseryPrimary />} />
        <Route path="college" element={<College />} />
        <Route path="academics" element={<Academics />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="student-life" element={<StudentLife />} />
        <Route path="parents" element={<Parents />} />
        <Route path="staff" element={<Staff />} />
        <Route path="media" element={<Media />} />
        <Route path="portal" element={<StudentPortal />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
