'use client';

import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import PaletteIcon from '@mui/icons-material/Palette';
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Tooltip } from '@mui/material';
import { useState, MouseEvent } from 'react';
import { useThemeMode } from '@/styles/muiTheme';

type ThemeMode = 'light' | 'dark' | 'horrible' | 'minimal';

export default function ThemeToggle() {
  const { mode, setThemeMode } = useThemeMode();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (selectedMode: ThemeMode) => {
    setThemeMode(selectedMode);
    handleClose();
  };

  const getIcon = () => {
    switch (mode) {
      case 'dark':
        return <DarkModeIcon />;
      case 'horrible':
        return <PaletteIcon />;
      case 'minimal':
      default:
        return <LightModeIcon />;
    }
  };

  const getTooltipText = () => {
    switch (mode) {
      case 'dark':
        return 'Theme: Dark';
      case 'horrible':
        return 'Theme: Horrible';
      default:
        return 'Theme: Light';
    }
  };

  return (
    <>
      <Tooltip title={getTooltipText()}>
        <IconButton
          id="theme-menu-button"
          onClick={handleClick}
          sx={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: 9999,
            backgroundColor: 'background.paper',
            border: '1px solid',
            borderColor: 'divider',
            '&:hover': {
              backgroundColor: 'action.hover',
            },
            boxShadow: 2,
          }}
          aria-label="Theme menu"
          aria-controls={open ? 'theme-menu' : undefined}
          aria-haspopup="true"
          aria-expanded={open ? 'true' : undefined}
        >
          {getIcon()}
        </IconButton>
      </Tooltip>
      <Menu
        id="theme-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'theme-menu-button',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem
          onClick={() => handleMenuItemClick('light')}
          selected={mode === 'light'}
        >
          <ListItemIcon>
            <LightModeIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Light</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuItemClick('dark')}
          selected={mode === 'dark'}
        >
          <ListItemIcon>
            <DarkModeIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Dark</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuItemClick('minimal')}
          selected={mode === 'minimal'}
        >
          <ListItemIcon>
            <LightModeIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Minimal</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => handleMenuItemClick('horrible')}
          selected={mode === 'horrible'}
        >
          <ListItemIcon>
            <PaletteIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Horrible</ListItemText>
        </MenuItem>

      </Menu>
    </>
  );
}
