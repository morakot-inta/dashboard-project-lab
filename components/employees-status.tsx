import {
  AlertTriangleIcon,
  Badge,
  BadgeCheckIcon,
  Car,
  PartyPopper,
  UserCheckIcon,
  UserIcon,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import Link from "next/link";
import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import avatarImage from "@/images/smiling-young-man-illustration_1308-174669.avif";
import Image from "next/image";

export default function EmployeesStatus() {
  const employeesStatus = 100;
  const employeesPresent = 80;
  const employeePresentPercentage = (employeesPresent / employeesStatus) * 100;

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card className="px-4">
        <CardTitle>Employees Status</CardTitle>
        <CardContent>
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <UserIcon size={24} className="mr-1" />
              <div className="text-4xl font-bold">{employeesStatus}</div>
            </div>
            <Button asChild className="bg-pink-500" size="sm">
              <Link href={"/dashboard/employees"}>view all</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
      <Card className="px-4">
        <CardTitle>Employees present</CardTitle>
        <CardContent>
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <UserCheckIcon size={24} className="mr-1" />
              <div className="text-4xl font-bold">{employeesPresent}</div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex items-center gap-2">
          {employeePresentPercentage >= 75 ? (
            <BadgeCheckIcon className="text-green-600" />
          ) : (
            <AlertTriangleIcon className="text-red-600" />
          )}
          {employeePresentPercentage >= 75 ? (
            <small className="text-green-600 font-medium">
              {employeePresentPercentage}% of employees are present
            </small>
          ) : (
            <small className="text-red-600 font-medium">
              {employeePresentPercentage}% of employees are present
            </small>
          )}
        </CardFooter>
      </Card>
      <Card className="px-4">
        <CardHeader>
          <CardTitle>Employee of the month</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center">
          <Avatar className="w-12 h-12 rounded-full overflow-hidden">
            <AvatarImage src={avatarImage.src} className="w-full h-full object-cover" />
            <AvatarFallback>CM</AvatarFallback>
          </Avatar>
          <span className="ml-4 text-lg font-medium">Charlie Nguyen</span>
        </CardContent>
        <CardFooter>
          <PartyPopper className="text-pink-500 mr-2" />
          <small>Congratulations, Charlie!</small>
        </CardFooter>
      </Card>
    </div>
  );
}
