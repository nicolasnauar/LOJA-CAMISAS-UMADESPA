"use client";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import OrderForm from "@/components/OrderForm";
import CheckoutSection from "@/components/CheckoutSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  const [step, setStep] = useState<"order" | "checkout">("order");

  return (
    <main>
      <Navbar />
      <HeroSection />
      {step === "order" ? (
        <OrderForm onNext={() => setStep("checkout")} />
      ) : (
        <CheckoutSection onBack={() => setStep("order")} />
      )}
      <Footer />
    </main>
  );
}
