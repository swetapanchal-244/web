import { useState } from "react";
import {
    Button,
    Input,
    Modal,
    Header,
    CallButton,
    Footer,
} from "@shared-ui";

const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#" },
    { label: "Contact", href: "#" },
];

export default function App() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="flex min-h-screen flex-col">
            <Header logo="AirVault" links={navLinks} />

            <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-4 px-4 py-10">
                <Input label="Name" placeholder="Enter your name" />
                <Button label="Open Modal" onClick={() => setIsOpen(true)} />
            </main>

            <Footer brand="AirVault" links={navLinks} />
            <CallButton phone="+910000000000" />

            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="AirVault">
                <p>Modal sahi kaam kar raha hai.</p>
            </Modal>
        </div>
    );
}