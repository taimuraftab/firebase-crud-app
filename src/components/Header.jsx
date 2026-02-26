import { useDispatch, useSelector } from "react-redux";
import { FiSearch } from "react-icons/fi";
import { AiFillPlusCircle } from "react-icons/ai";
import { setModal } from "../features/modal/modalSlice";
import { setInp } from "../features/headerInput/headerInpSlice";

function Header() {
  const inp = useSelector((state) => state.headerInp.inpVal);
  const dispatch = useDispatch();
  return (
    <>
      <div className="my-4 flex h-15 flex-row items-center justify-center gap-2 rounded-lg bg-white">
        <img src="./images/logos_firebase.svg" />
        <h1 className="text-xl font-bold">Firebase Contact App</h1>
      </div>

      <div className="relative flex items-center gap-2">
        <FiSearch className="absolute ml-1 h-6 w-6 text-white" />
        <input
          type="text"
          value={inp}
          placeholder="Search Contact by Name"
          onChange={(e) => dispatch(setInp(e.target.value))}
          className="border-lg h-10 grow rounded-xl border border-white pl-8 text-white outline-0"
        />
        <button
          type="button"
          onClick={() => dispatch(setModal({ type: "Add", status: true }))}
          className="text-5xl text-white hover:cursor-pointer"
        >
          <AiFillPlusCircle />
        </button>
      </div>
    </>
  );
}

export default Header;
