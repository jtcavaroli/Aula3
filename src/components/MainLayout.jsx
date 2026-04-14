import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function MainLayout({ paciente, setPaciente }) {
  return (
    <>
      <Navbar paciente={paciente} setPaciente={setPaciente} />
      <main>
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
