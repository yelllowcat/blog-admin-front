import App from "./App";
import ErrorPage from "./components/ErrorPage";
import Homepage from "./components/HomePage";
import LoginPage from "./components/LoginPage";
import NewPost from "./components/newPost";
import RegisterPage from './components/RegisterPage'
const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
      {
        index: true, 
        element: <LoginPage />,
      },
      {
        path: "Homepage", 
        element: <Homepage />,
      },
      {
        path: "NewPost", 
        element: <NewPost />,
      },
       {
        path: "register", 
        element: <RegisterPage />,
      },
       {
        path: "logout", 
      },
    ],
  },
];

export default routes;