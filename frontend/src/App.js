import "@/index.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import Home from "@/pages/Home";
import Branch from "@/pages/Branch";
import Branches from "@/pages/Branches";
import Games from "@/pages/Games";
import Packages from "@/pages/Packages";
import Offers from "@/pages/Offers";
import Gallery from "@/pages/Gallery";
import Upcoming from "@/pages/Upcoming";
import Franchise from "@/pages/Franchise";
import Career from "@/pages/Career";
import Contact from "@/pages/Contact";
import Booking from "@/pages/Booking";

function App() {
    return (
        <div className="App min-h-screen bg-brand-ink text-white">
            <BrowserRouter>
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/branches" element={<Branches />} />
                        <Route path="/branches/:slug" element={<Branch />} />
                        <Route path="/games" element={<Games />} />
                        <Route path="/packages" element={<Packages />} />
                        <Route path="/offers" element={<Offers />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/upcoming-stores" element={<Upcoming />} />
                        <Route path="/franchise" element={<Franchise />} />
                        <Route path="/careers" element={<Career />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/booking" element={<Booking />} />
                    </Routes>
                </main>
                <Footer />
                <WhatsAppFloat />
                <Toaster position="top-right" theme="dark" richColors />
            </BrowserRouter>
        </div>
    );
}

export default App;
