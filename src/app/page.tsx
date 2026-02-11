"use client";

import dynamic from "next/dynamic";

const FormBuilder = dynamic(
  () => import("@/components/FormBuilder").then((mod) => ({ default: mod.FormBuilder })),
  { ssr: false }
);

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Form Builder POC
        </h1>
        <FormBuilder />
      </div>
    </main>
  );
}
