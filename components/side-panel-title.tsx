import { PersonStandingIcon } from "lucide-react";

export default function SidePanelTitle() {
  return (
    <div className="flex items-center gap-2 p-2 border-b mx-4">
      <PersonStandingIcon size={40} className="text-pink-500"/>
      <div className="text-2xl font-semibold">SupportMe</div>
    </div>
  );
}
