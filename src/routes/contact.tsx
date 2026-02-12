import { createFileRoute } from '@tanstack/react-router';

// UIs
import Contact from "@/pages/Contact";

export const Route = createFileRoute('/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return <Contact />
}
