"use client";

import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { TextInput } from "@/components/TextInput";

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-12 space-y-12">
      {/* Page Header */}
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Component Library</h1>
        <p>A small design-system style showcase of reusable UI components.</p>
      </header>

      {/* Buttons Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-medium">Buttons</h2>

        <Card>
          <div className="flex flex-wrap gap-4">
            <Button onClick={() => alert("Default clicked!")}>Default</Button>

            <Button variant="danger" onClick={() => alert("Danger clicked!")}>
              Danger
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </Card>
      </section>

      {/* Inputs Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-medium">Inputs</h2>

        <Card>
          <div className="grid gap-4 max-w-sm">
            <TextInput placeholder="Email address" />
            <TextInput placeholder="Password" type="password" />
            <TextInput placeholder="Disabled input" disabled />
          </div>
        </Card>
      </section>

      {/* Composition Example */}
      <section className="space-y-4">
        <h2 className="text-xl font-medium">Composition Example</h2>

        <Card>
          <div className="space-y-4 max-w-md">
            <h3 className="text-lg font-medium">Sign in</h3>

            <TextInput placeholder="Email" />
            <br />
            <TextInput placeholder="Password" type="password" />

            <div className="flex gap-3">
              <Button>Sign in</Button>
              <Button variant="danger">Cancel</Button>
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
