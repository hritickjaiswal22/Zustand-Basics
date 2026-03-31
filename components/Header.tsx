"use client";

import {
  Group,
  Button,
  UnstyledButton,
  Text,
  Menu,
  Avatar,
  rem,
  Container,
} from "@mantine/core";
import {
  IconLogout,
  IconSettings,
  IconUser,
  IconChevronDown,
} from "@tabler/icons-react";
import { useRouter } from "next/navigation";

import { useStore } from "../store";

function GlobalHeader() {
  const { logout, user, clearUser } = useStore();
  const router = useRouter();

  if (!user) return null;

  return (
    <header className="h-16 border-b border-gray-200 bg-white sticky top-0 z-sticky-header">
      <Container size="lg" className="h-full">
        <Group justify="space-between" className="h-full">
          {/* Logo / Brand */}
          <Text className="text-navy-700 font-bold text-xl tracking-tight">
            MyApp
          </Text>

          {/* User Section */}
          <Group gap="md">
            <Menu
              width={260}
              position="bottom-end"
              transitionProps={{ transition: "pop-top-right" }}
              withinPortal
            >
              <Menu.Target>
                <UnstyledButton className="p-1 px-2 hover:bg-gray-100 rounded-md transition-colors">
                  <Group gap={7}>
                    <Avatar
                      src={""}
                      alt={user.name}
                      radius="xl"
                      size={30}
                      color="navy"
                    >
                      {user.name.charAt(0)}
                    </Avatar>
                    <div className="hidden sm:block">
                      <Text fw={500} size="sm" lh={1} mr={3}>
                        {user.name}
                      </Text>
                      <Text c="dimmed" size="xs" lh={1}>
                        {user.email}
                      </Text>
                    </div>
                    <IconChevronDown
                      style={{ width: rem(12), height: rem(12) }}
                      stroke={1.5}
                    />
                  </Group>
                </UnstyledButton>
              </Menu.Target>

              <Menu.Dropdown>
                <div className="px-4 py-3 border-b border-gray-100 mb-1">
                  <Text size="sm" fw={700} className="text-navy-900">
                    {user.name}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {user.email}
                  </Text>
                </div>

                <Menu.Label>Settings</Menu.Label>
                <Menu.Item
                  leftSection={
                    <IconUser
                      style={{ width: rem(16), height: rem(16) }}
                      stroke={1.5}
                    />
                  }
                  onClick={() => router.push("/profile")}
                >
                  Account Profile
                </Menu.Item>

                <Menu.Divider />

                <Menu.Label>Danger zone</Menu.Label>
                <Menu.Item
                  color="red"
                  leftSection={
                    <IconLogout
                      style={{ width: rem(16), height: rem(16) }}
                      stroke={1.5}
                    />
                  }
                  onClick={() => {
                    logout();
                    router.push("/register");
                    clearUser();
                  }}
                >
                  Logout
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </Container>
    </header>
  );
}

export default GlobalHeader;
