import useTrackerStore from "../../store/trackerStore";

export default function TopBar() {
  const { open, close } = useTrackerStore();

  return (
    <div className="flex flex-row-reverse w-full h-6 bg-gray-200 rounded-t-lg px-2 items-center">
      <button
        id="tracker-close"
        className="
        size-4
        mx-1 
        bg-red-300
        hover:bg-red-400
        rounded-lg
      "
        onClick={close}
      ></button>
      <button
        id="tracker-open"
        className="
        size-4
        mx-1
        bg-green-300
       hover:bg-green-400
        rounded-lg
      "
        onClick={open}
      ></button>
    </div>
  );
}
