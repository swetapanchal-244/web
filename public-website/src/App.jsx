import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import {
    Button,
    Input,
    Modal,
    Header,
    CallButton,
    Footer,
} from "@shared-ui";

const navLinks = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
];

function Home() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="mx-auto flex w-full max-w-md flex-col gap-4">
            <h1 className="text-2xl font-bold">Home</h1>
            <Input label="Name" placeholder="Enter your name" />
            <Button label="Open Modal" onClick={() => setIsOpen(true)} />

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="AirVault">
                <p>Modal sahi kaam kar raha hai.</p>
            </Modal>
        </div>
    );
}

function About() {
    return <h1 className="text-center text-2xl font-bold">About</h1>;
}

function Contact() {
    return <h1 className="text-center text-2xl font-bold">Contact</h1>;
}

export default function App() {
    return (
        <div className="flex min-h-screen flex-col">
            <Header logo="AirVault" links={navLinks} />

            <main className="flex-1 px-4 py-10">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </main>

            <Footer
                brand="AirVault"
                links={navLinks}
                companyName="Company Name Pty Ltd"
                abn="XX XXX XXX XXX"
                address="Guildford"
            />
            <CallButton phone="+910000000000" />
        </div>
    );
}