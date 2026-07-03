import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { HomeBoundary } from "@/components/home/home-boundary";

export default function Home() {
  return (
    <main className="flex flex-1 items-center justify-center px-6 py-16">
      <HomeBoundary>
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Shurutech</CardTitle>
            <CardDescription>
              Welcome to the frontend application.
            </CardDescription>
          </CardHeader>
        </Card>
      </HomeBoundary>
    </main>
  );
}
