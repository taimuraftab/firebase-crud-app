import { useSelector, useDispatch } from "react-redux";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { RiEdit2Fill, RiDeleteBin6Fill } from "react-icons/ri";
import { delContact } from "../features/contacts/contactSlice";
import { setModal } from "../features/modal/modalSlice";
import { getItem } from "../features/singleItem/singleItemSlice";
import NoContactFound from "./NoContact";

function CardData() {
  const contacts = useSelector((state) => state.contact.contacts);
  const headerInp = useSelector((state) => state.headerInp.inpVal);
  const dispatch = useDispatch();

  const filteredData = headerInp
    ? contacts.filter((item) =>
        item.name?.toLowerCase().includes(headerInp.toLowerCase()),
      )
    : contacts;

  return (
    <>
      {filteredData?.length != 0 ? (
        filteredData.map((item) => (
          <div
            key={item.id}
            className="my-3 flex h-auto min-h-16 w-auto items-center gap-2 rounded-xl bg-[#FFEAAE] px-2 md:mx-auto"
          >
            <HiOutlineUserCircle className="h-10 w-10 text-orange-500" />
            <div className="flex grow flex-col">
              <h1 className="font-medium">{item.name}</h1>
              <p className="text-md">{item.email}</p>
            </div>

            <div className="flex gap-2 text-2xl">
              <RiEdit2Fill
                onClick={() => {
                  dispatch(getItem(item));
                  dispatch(setModal({ type: "Edit", status: true }));
                }}
              />
              <RiDeleteBin6Fill
                className="text-orange-500"
                onClick={() => dispatch(delContact(item.id))}
              />
            </div>
          </div>
        ))
      ) : (
        <NoContactFound />
      )}
    </>
  );
}

export default CardData;
