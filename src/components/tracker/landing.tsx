import Login from "../login";
import { motion } from "motion/react";
import Logo from "./logo";

export default function LandingPage() {
  return (
    <motion.div className="flex flex-col h-full">
      <Logo />
      <Login />
    </motion.div>
  );
}
