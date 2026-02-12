import { createFileRoute } from '@tanstack/react-router';

// UIs
import Vacation from "@/pages/Vacation";

export const Route = createFileRoute('/vacation')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Vacation />
}
