import * as React from "react";
import { type LucideIcon } from "lucide-react";

export interface HeaderProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  subtitle?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  children?: React.ReactNode;
}

export interface NavigationItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: LucideIcon;
  label?: string;
  active?: boolean;
  disabled?: boolean;
  badge?: React.ReactNode;
  onClick?: () => void;
}

export interface NavigationContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export interface BottomNavigationProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}
