import EmployeesStatus from "@/components/employees-status";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function DashboardPage() {
  return (
    <Tabs defaultValue="employees">
      <TabsList>
        <TabsTrigger value="employees">Employees</TabsTrigger>
        <TabsTrigger value="team">Team</TabsTrigger>
      </TabsList>
      <TabsContent value="employees">
      </TabsContent>
      <TabsContent value="team">Change your password here.</TabsContent>
        <EmployeesStatus />
    </Tabs>
  );
}
