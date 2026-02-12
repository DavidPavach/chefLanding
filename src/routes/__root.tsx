import { createRootRoute, Outlet } from '@tanstack/react-router';
import { ToastContainer } from 'react-fox-toast';

// UIs
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

// Hooks
import { ThemeProviderEffect } from '@/components/ThemeProvider';

const RootLayout = () => (
    <>
        <Nav />
        <Outlet />
        <Footer />
        <ThemeProviderEffect />
        <ToastContainer position="top-center" isPausedOnHover={true} duration={5000} />
    </>
)

export const Route = createRootRoute({ component: RootLayout })