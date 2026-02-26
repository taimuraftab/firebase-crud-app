import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IoMdClose } from "react-icons/io";
import { sendToServer, updateContact } from "../features/contacts/contactSlice";
import { setModal } from "../features/modal/modalSlice";
import { createPortal } from "react-dom";

const modalRoot = document.getElementById("portal");

function Modal() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const modalState = useSelector((state) => state.modalState.modalStatus);
  const selectedBtn = useSelector((state) => state.modalState.selectedBtn);
  const singleItem = useSelector((state) => state.singleItem.data);

  const dispatch = useDispatch();

  useEffect(() => {
    if (selectedBtn === "Edit" && singleItem) {
      setName(singleItem.name);
      setEmail(singleItem.email);
    }
    if (selectedBtn === "Add") {
      setName("");
      setEmail("");
    }
  }, [selectedBtn, singleItem]);

  function handleAddContact(e) {
    e.preventDefault();
    dispatch(sendToServer({ name, email }));
    dispatch(setModal({ status: false }));
    setName("");
    setEmail("");
  }

  function handleUpdateContact(e) {
    e.preventDefault();
    dispatch(updateContact({ ...singleItem, name, email }));
    dispatch(setModal({ status: false }));
    setName("");
    setEmail("");
  }

  if (!modalState) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={() => dispatch(setModal({ status: false }))}
      />
      <div className="relative h-60 w-80 rounded-lg border-2 border-amber-300 bg-white p-4 text-black md:min-w-87">
        <div className="flex justify-end">
          <IoMdClose
            onClick={() => dispatch(setModal({ status: false }))}
            className="text-2xl cursor-pointer"
          />
        </div>

        <form
          onSubmit={
            selectedBtn === "Edit" ? handleUpdateContact : handleAddContact
          }
          className="flex flex-col gap-1"
        >
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
            className="h-10 border-2 px-2"
          />

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
            className="h-10 border-2 px-2"
          />

          <div className="flex justify-end py-3">
            <button
              type="submit"
              className="rounded-md border bg-[#FCCA3F] px-2 py-1 text-[16px] font-medium hover:cursor-pointer"
            >
              {selectedBtn === "Add" ? "Add Contact" : "Edit Contact"}
            </button>
          </div>
        </form>
      </div>
    </div>,
    modalRoot,
  );
}

export default Modal;
