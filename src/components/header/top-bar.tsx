import Icon from "./icon";

export default function TopBar() {
  return (
    <div className="flex w-full h-16 items-center px-3">
      <Icon />
      <h1 className="font-title text-5xl ml-4">SquatTracker</h1>
    </div>
  );
}
