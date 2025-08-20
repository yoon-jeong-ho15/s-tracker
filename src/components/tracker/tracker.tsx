import { AnimatePresence, motion } from "motion/react";
import useUserStore from "../../store/userStore";
import HomePage from "./home";
import LandingPage from "./landing";
import TopBar from "./top-bar";
import useTrackerStore from "../../store/trackerStore";

export default function Tracker({
  appRef,
}: {
  appRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { isLoggedIn } = useUserStore();
  const { isVisible } = useTrackerStore();
  return (
    <motion.div
      id="tracker"
      className="
        relative 
        flex flex-col 
        border
        w-100 h-170
        bg-white
        rounded-lg
        shadow
        overflow-hidden
      "
      drag
      dragConstraints={appRef}
      dragMomentum={false}
      animate={{ height: isVisible ? "42.5rem" : "auto" }}
      transition={{ duration: 0.1 }}
    >
      <TopBar />
      <AnimatePresence>
        {isVisible && (
          <motion.div
            id="tracker-content"
            className="flex flex-col flex-grow"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.1 }}
          >
            {isLoggedIn ? <HomePage /> : <LandingPage />}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
