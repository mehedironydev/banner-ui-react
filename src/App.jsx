import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { AppLayout } from "./components/Layout/AppLayout";

import "../src/App.css";
import { Contact } from "./pages/Contact";
import { Country } from "./pages/Country";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { ErrorPage } from "./pages/ErrorPage";

const router = createBrowserRouter([

  {

    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      {

        path: "/",
        element: <Home />,
      },
      {
        path: "country",
        element: <Country />,
      },
      {
        path: "contact",
        element: <Contact />
      },
      {
        path: "about",
        element: <About />
      }
    ]
  }








]);

const App = () => {
  return (
    <RouterProvider router={router}> </RouterProvider>
  )
};

export default App;
