import { createFileRoute } from '@tanstack/react-router';

// UIs
import Services from "@/pages/Services";

export const Route = createFileRoute('/services')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Services />
}
