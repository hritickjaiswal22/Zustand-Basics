"use client";

import {
  TextInput,
  Button,
  Card,
  Title,
  Text,
  Stack,
  Group,
  Avatar,
  Divider,
  Container,
  ActionIcon,
} from "@mantine/core";
import { IconCamera, IconDeviceFloppy, IconUser } from "@tabler/icons-react";
import { useState } from "react";
import { useUserStore } from "../../store/userStore";

export default function ProfileSettings() {
  const { user, updateUser } = useUserStore((s) => s);
  // Initial state (would normally come from your Auth provider)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const handleSave = () => {
    console.log("Saving changes:", formData);
    // Add your API call logic here to update the user data
    updateUser(formData);
  };

  return (
    <Container size="md" py="xl">
      <Stack gap="xl">
        {/* Page Header */}
        <div>
          <Title order={1} className="text-navy-800">
            Account Settings
          </Title>
          <Text c="dimmed">Manage your public profile and account details</Text>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column: Sidebar Navigation (Simplified) */}
          <div className="space-y-2">
            <Button
              variant="light"
              fullWidth
              justify="flex-start"
              leftSection={<IconUser size={18} />}
              className="bg-navy-50 text-navy-700"
            >
              Public Profile
            </Button>
            {/* Additional settings tabs could go here */}
          </div>

          {/* Right Column: Form */}
          <div className="md:col-span-2">
            <Card withBorder padding="xl">
              <Stack gap="lg">
                {/* Avatar Section */}
                <Group>
                  <div className="relative">
                    <Avatar
                      size={80}
                      radius="xl"
                      color="navy"
                      className="border-2 border-white shadow-sm"
                    >
                      JD
                    </Avatar>
                    <ActionIcon
                      variant="filled"
                      color="teal"
                      radius="xl"
                      size="sm"
                      className="absolute bottom-0 right-0 border-2 border-white"
                    >
                      <IconCamera size={12} />
                    </ActionIcon>
                  </div>
                  <div>
                    <Text fw={600} size="lg">
                      Profile Picture
                    </Text>
                    <Text size="xs" c="dimmed">
                      JPG, GIF or PNG. Max size of 2MB
                    </Text>
                  </div>
                </Group>

                <Divider />

                {/* Form Fields */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSave();
                  }}
                >
                  <Stack gap="md">
                    <TextInput
                      label="Display Name"
                      description="This is how other users will see you"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.currentTarget.value,
                        })
                      }
                      required
                    />

                    <TextInput
                      label="Email Address"
                      description="Used for notifications and security updates"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          email: e.currentTarget.value,
                        })
                      }
                      required
                      type="email"
                    />

                    <Group justify="flex-end" mt="xl">
                      <Button variant="subtle" color="gray">
                        Cancel
                      </Button>
                      <Button
                        leftSection={<IconDeviceFloppy size={18} />}
                        className="bg-navy-600 hover:bg-navy-700"
                        type="submit"
                      >
                        Save Changes
                      </Button>
                    </Group>
                  </Stack>
                </form>
              </Stack>
            </Card>
          </div>
        </div>
      </Stack>
    </Container>
  );
}
