import * as react_jsx_runtime from 'react/jsx-runtime';
import React from 'react';

type GlitchTextProps = {
    children: React.ReactNode;
    className?: string;
};
declare function GlitchText({ children, className }: GlitchTextProps): react_jsx_runtime.JSX.Element;

type NeonCardProps = {
    title?: string;
    children?: React.ReactNode;
    className?: string;
};
declare function NeonCard({ title, children, className }: NeonCardProps): react_jsx_runtime.JSX.Element;

type MatrixRainProps = {
    className?: string;
    speed?: number;
    density?: number;
    opacity?: number;
};
declare function MatrixRain({ className, speed, density, opacity }: MatrixRainProps): react_jsx_runtime.JSX.Element;

type TerminalProps = {
    lines: string[];
    prompt?: string;
    typingSpeedMsPerChar?: number;
    className?: string;
};
declare function Terminal({ lines, prompt, typingSpeedMsPerChar, className }: TerminalProps): react_jsx_runtime.JSX.Element;

type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'neutral' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';
type CommonProps = {
    children: React.ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    className?: string;
    disabled?: boolean;
};
type ButtonAsButton = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
    as?: 'button';
};
type ButtonAsLink = CommonProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    as: 'a';
    href: string;
};
type ButtonProps = ButtonAsButton | ButtonAsLink;
declare function Button(props: ButtonProps): react_jsx_runtime.JSX.Element;

type BadgeProps = {
    children: React.ReactNode;
    color?: 'primary' | 'secondary' | 'accent' | 'neutral';
    className?: string;
};
declare function Badge({ children, color, className }: BadgeProps): react_jsx_runtime.JSX.Element;

type AlertProps = {
    children: React.ReactNode;
    type?: 'info' | 'success' | 'warning' | 'error';
    className?: string;
};
declare function Alert({ children, type, className }: AlertProps): react_jsx_runtime.JSX.Element;

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
};
declare const Input: React.ForwardRefExoticComponent<React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
} & React.RefAttributes<HTMLInputElement>>;

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    className?: string;
};
declare const Textarea: React.ForwardRefExoticComponent<React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
    className?: string;
} & React.RefAttributes<HTMLTextAreaElement>>;

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
    className?: string;
};
declare const Select: React.ForwardRefExoticComponent<React.SelectHTMLAttributes<HTMLSelectElement> & {
    className?: string;
} & React.RefAttributes<HTMLSelectElement>>;

type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
};
declare function Checkbox({ className, ...rest }: CheckboxProps): react_jsx_runtime.JSX.Element;

type RadioProps = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
};
declare function Radio({ className, ...rest }: RadioProps): react_jsx_runtime.JSX.Element;

type ToggleProps = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
};
declare function Toggle({ className, ...rest }: ToggleProps): react_jsx_runtime.JSX.Element;

type TooltipProps = {
    content: React.ReactNode;
    children: React.ReactNode;
    className?: string;
};
declare function Tooltip({ content, children, className }: TooltipProps): react_jsx_runtime.JSX.Element;

type ProgressProps = {
    value: number;
    className?: string;
};
declare function Progress({ value, className }: ProgressProps): react_jsx_runtime.JSX.Element;

type TabItem = {
    id: string;
    label: React.ReactNode;
    content: React.ReactNode;
};
type TabsProps = {
    items: TabItem[];
    initialId?: string;
    className?: string;
};
declare function Tabs({ items, initialId, className }: TabsProps): react_jsx_runtime.JSX.Element;

type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    title?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
};
declare function Modal({ isOpen, onClose, title, children, className }: ModalProps): react_jsx_runtime.JSX.Element | null;

type NavbarProps = {
    left?: React.ReactNode;
    center?: React.ReactNode;
    right?: React.ReactNode;
    className?: string;
};
declare function Navbar({ left, center, right, className }: NavbarProps): react_jsx_runtime.JSX.Element;

type Crumb = {
    label: React.ReactNode;
    href?: string;
};
type BreadcrumbsProps = {
    items: Crumb[];
    className?: string;
};
declare function Breadcrumbs({ items, className }: BreadcrumbsProps): react_jsx_runtime.JSX.Element;

type PaginationProps = {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
    className?: string;
};
declare function Pagination({ page, totalPages, onChange, className }: PaginationProps): react_jsx_runtime.JSX.Element;

type TableProps = React.TableHTMLAttributes<HTMLTableElement> & {
    className?: string;
};
declare function Table({ className, children, ...rest }: TableProps): react_jsx_runtime.JSX.Element;
declare const THead: React.FC<React.HTMLAttributes<HTMLTableSectionElement>>;
declare const TBody: React.FC<React.HTMLAttributes<HTMLTableSectionElement>>;
declare const TR: React.FC<React.HTMLAttributes<HTMLTableRowElement>>;
declare const TH: React.FC<React.ThHTMLAttributes<HTMLTableCellElement>>;
declare const TD: React.FC<React.TdHTMLAttributes<HTMLTableCellElement>>;

type DividerProps = {
    label?: React.ReactNode;
    className?: string;
};
declare function Divider({ label, className }: DividerProps): react_jsx_runtime.JSX.Element;

type AvatarProps = {
    src?: string;
    alt?: string;
    name?: string;
    size?: number;
    className?: string;
};
declare function Avatar({ src, alt, name, size, className }: AvatarProps): react_jsx_runtime.JSX.Element;

type SkeletonProps = {
    className?: string;
};
declare function Skeleton({ className }: SkeletonProps): react_jsx_runtime.JSX.Element;

export { Alert, type AlertProps, Avatar, type AvatarProps, Badge, type BadgeProps, Breadcrumbs, type BreadcrumbsProps, Button, type ButtonProps, Checkbox, type CheckboxProps, type Crumb, Divider, type DividerProps, GlitchText, type GlitchTextProps, Input, type InputProps, MatrixRain, type MatrixRainProps, Modal, type ModalProps, Navbar, type NavbarProps, NeonCard, type NeonCardProps, Pagination, type PaginationProps, Progress, type ProgressProps, Radio, type RadioProps, Select, type SelectProps, Skeleton, type SkeletonProps, TBody, TD, TH, THead, TR, type TabItem, Table, type TableProps, Tabs, type TabsProps, Terminal, type TerminalProps, Textarea, type TextareaProps, Toggle, type ToggleProps, Tooltip, type TooltipProps };
