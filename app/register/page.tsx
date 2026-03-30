// src/app/register/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "../../store/userStore";

import {
  TextInput,
  Paper,
  Title,
  Text,
  Container,
  Group,
  Button,
  Anchor,
  Stack,
} from "@mantine/core";

export default function RegisterPage() {
  const isRegistered = useUserStore((s) => s.isRegistered);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const register = useUserStore((s) => s.register);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    register({ name, email });
    router.push("/"); // redirect to home after registration
  };

  useEffect(() => {
    if (isRegistered) router.replace("/");
  }, [isRegistered, router]);

  return (
    // Centering the card using Tailwind flex utilities
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <Container size={420} className="w-full">
        <Paper withBorder p="xl" radius="lg" className="shadow-md">
          {/* Header Section */}
          <Stack align="center" gap="xs" mb="xl">
            <Title order={2} className="text-navy-700 font-bold">
              Create an account
            </Title>
            <Text c="dimmed" size="sm">
              Enter your details to get started with MyApp
            </Text>
          </Stack>

          <form onSubmit={handleSubmit}>
            <Stack gap="md">
              <TextInput
                label="Full Name"
                placeholder="John Doe"
                required
                value={name}
                onChange={(e) => setName(e.currentTarget.value)}
                // Using your theme-defined default radius and size
              />

              <TextInput
                label="Email Address"
                placeholder="hello@example.com"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.currentTarget.value)}
              />

              <Button
                fullWidth
                mt="md"
                type="submit"
                className="bg-navy-600 hover:bg-navy-700 transition-transform active:scale-95"
              >
                Sign up
              </Button>
            </Stack>
          </form>

          {/* Footer Section */}
          <Text ta="center" mt="xl" size="sm" c="dimmed">
            Already have an account?{" "}
            <Anchor
              size="sm"
              component="button"
              className="text-teal-600 font-semibold"
            >
              Login
            </Anchor>
          </Text>
        </Paper>
      </Container>
    </div>
  );
}
