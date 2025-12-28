import MenuItem from "./menu-item";
import SidePanelTitle from "./side-panel-title";
import SidePanelFooter from "./side-panel-footer";

export default function SidePanel() {
  return (
    <div className="">
      <SidePanelTitle />
      <div className="flex flex-col justify-between h-[calc(100vh-120px)]">
        <div className="p-2">
          <MenuItem href="/dashboard">Dashboard</MenuItem>
          <MenuItem href="/team">Team</MenuItem>
          <MenuItem href="/Employees">Employees</MenuItem>
          <MenuItem href="/Account">Account</MenuItem>
          <MenuItem href="/Settings">Settings</MenuItem>
        </div>
        <SidePanelFooter />

      </div>
    </div>
  );
}
