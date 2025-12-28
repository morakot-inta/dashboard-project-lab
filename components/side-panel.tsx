import MenuItem from "./menu-item";
import SidePanelTitle from "./side-panel-title";

export default function SidePanel() {
  return (
    <div>
      <SidePanelTitle />
      <div className="p-2">
        <MenuItem href="/dashboard">Dashboard</MenuItem>
        <MenuItem href="/team">Team</MenuItem>
        <MenuItem href="/Employees">Employees</MenuItem>
        <MenuItem href="/Account">Account</MenuItem>
        <MenuItem href="/Settings">Settings</MenuItem>
      </div>
    </div>
  );
}
