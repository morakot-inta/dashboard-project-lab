import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ModeToggle } from "./toggle-mode";
export default function SidePanelFooter() {
  return (
    <div className="flex flex-row items-center gap-4 justify-between px-4 ">
      <div className="flex gap-2 items-cente">
      <Avatar className="flex">
        <AvatarImage src="https://github.com/shadcn.png" />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <div>Logout</div>
      </div>
      <ModeToggle />
    </div>
  );
}
