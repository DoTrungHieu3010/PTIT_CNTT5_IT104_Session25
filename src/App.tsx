import { RouterProvider } from "react-router-dom";
import router from "./router/router";
import "./App.css";
// import Header from "./pages/Header";
// import Login from "./components/Login"

export default function App() {
  return (
    <>
      {/* <Header /> */}
      <RouterProvider router={router} />
    </>

    // <Login/>
  );
}
