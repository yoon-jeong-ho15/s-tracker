import useUserStore from "../../store/userStore";
import { motion } from "motion/react";

export default function HomePage() {
  const { logout } = useUserStore();

  return (
    <motion.div className="">
      <h1>home page</h1>
      <button
        className="
        text-3xl p-2
        rounded-lg
        bg-red-400
        "
        onClick={logout}
      >
        Logout
      </button>
    </motion.div>
  );
}
