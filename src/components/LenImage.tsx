import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Lens } from "@/components/magicui/lens";
import Image from "next/image";

export function LenImage() {
  return (
    <Lens position={{ x: 260, y: 150 }} zoomFactor={1.5}>
      <Image
        src="https://images.unsplash.com/photo-1736606355698-5efdb410fe93?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="image placeholder"
        width={500}
        height={500}
        priority
      />
    </Lens>
  );
}
