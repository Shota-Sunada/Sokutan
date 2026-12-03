import { ActionIcon, Menu, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import type { MantineColorScheme } from '@mantine/core';
import type { ReactNode } from 'react';
import { IoCheckmark, IoContrastOutline, IoMoonOutline, IoSunnyOutline } from 'react-icons/io5';

const OPTIONS: { value: MantineColorScheme; label: string; icon: ReactNode }[] = [
  { value: 'auto', label: 'システムに合わせる', icon: <IoContrastOutline size={18} /> },
  { value: 'light', label: 'ライト', icon: <IoSunnyOutline size={18} /> },
  { value: 'dark', label: 'ダーク', icon: <IoMoonOutline size={18} /> }
];

/** Light / dark / system theme switch. Mantine saves the choice in localStorage. */
export function ColorSchemeMenu() {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const computed = useComputedColorScheme('light');

  return (
    <Menu position="bottom-end" width={200} radius="md" shadow="md">
      <Menu.Target>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" aria-label="テーマを切り替え">
          {computed === 'dark' ? <IoMoonOutline size={21} /> : <IoSunnyOutline size={21} />}
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>テーマ</Menu.Label>
        {OPTIONS.map((o) => (
          <Menu.Item key={o.value} leftSection={o.icon} rightSection={colorScheme === o.value ? <IoCheckmark size={16} /> : null} onClick={() => setColorScheme(o.value)}>
            {o.label}
          </Menu.Item>
        ))}
      </Menu.Dropdown>
    </Menu>
  );
}
