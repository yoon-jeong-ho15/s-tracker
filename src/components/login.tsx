import useUserStore from "../store/userStore";
import { useState } from "react";

export default function Login() {
  const { login } = useUserStore();
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);

  return (
    <>
      <button
        className="
      bg-blue-300
      border
      h-10 my-2 mx-2
      rounded-xl
      "
        onClick={handleOpen}
      >
        Login
      </button>
      {isOpen && (
        <div className="absolute z-10 bg-gray-300 flex flex-col">
          <div className="modal-content">
            <h2>Login</h2>
            <div>
              <button
                className="
              text-3xl p-2
              rounded-lg
              bg-blue-400
              "
                onClick={login}
              >
                Log in
              </button>
              <button
                className="
              text-3xl p-2
              rounded-lg
              bg-red-400
              "
                onClick={handleClose}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
