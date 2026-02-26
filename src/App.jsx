import { useEffect } from "react";
import { useDispatch } from "react-redux";
import Header from "./components/Header";
import CardData from "./components/CardData";
import Modal from "./components/Modal";
import { fetchContacts } from "./features/contacts/contactSlice";
import { ToastContainer } from "react-toastify";

function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchContacts());
  }, []);

  return (
    <div className="w-full p-3 md:mx-auto md:max-w-150">
      <Header />
      <CardData />
      <Modal />
      <ToastContainer autoClose={2000} />;
    </div>
  );
}

export default App;
