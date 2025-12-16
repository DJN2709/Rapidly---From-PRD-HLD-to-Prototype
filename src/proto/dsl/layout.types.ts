/**
 * JSON DSL for prototype layouts
 * Source of truth for drag & drop and codegen
 */

export interface LayoutArea {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DataBinding {
  source: string; // e.g., "entities", "contracts", "metrics.totalRevenue"
  columns?: string[]; // For tables
  transform?: string; // Optional transformation
}

export interface LayoutNode {
  id: string;
  type: string; // Component name (e.g., "DataTable", "Card", "Button")
  area: string; // Area ID to render in
  data?: DataBinding; // Data binding (required for data components)
  props: Record<string, any>;
  children?: LayoutNode[];
}

export interface LayoutBreakpoint {
  name: 'sm' | 'md' | 'lg' | 'xl';
  minWidth: number;
  areas?: LayoutArea[];
  nodes?: LayoutNode[];
}

export interface PrototypeLayout {
  route: string;
  version: string;
  breakpoints: string[];
  areas: LayoutArea[];
  nodes: LayoutNode[];
  breakpointOverrides?: LayoutBreakpoint[];
  metadata?: {
    title?: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
  };
}

export interface ComponentSchema {
  name: string;
  displayName: string;
  category: 'layout' | 'data' | 'form' | 'feedback' | 'navigation';
  props: ComponentPropSchema[];
  constraints: {
    minWidth?: number;
    maxWidth?: number;
    minHeight?: number;
    maxHeight?: number;
    requiresArea?: boolean;
  };
  examples?: Array<{
    label: string;
    props: Record<string, any>;
  }>;
}

export interface ComponentPropSchema {
  name: string;
  type: 'string' | 'number' | 'boolean' | 'enum' | 'color' | 'spacing' | 'radius';
  default?: any;
  required?: boolean;
  enum?: string[];
  tokenBound?: boolean; // Must use design token
  description?: string;
}

export type PatchOperation = 
  | { op: 'add'; component: string; props: Record<string, any>; data?: DataBinding; layout: { area: string } }
  | { op: 'update'; path: string; props?: Record<string, any>; data?: DataBinding }
  | { op: 'remove'; path: string }
  | { op: 'move'; path: string; to: { area: string; x: number; y: number } }
  | { op: 'bind'; path: string; value: string }
  | { op: 'scenario'; id: string };

export interface UIPatch {
  type: 'ui_patch';
  target: 'current-screen' | string;
  ops: PatchOperation[];
  rationale: string;
  sources: string[];
  metadata?: {
    timestamp: string;
    model?: string;
    confidence?: number;
  };
}

export interface PatchHistoryEntry {
  id: string;
  timestamp: string;
  patch: UIPatch;
  accepted: boolean;
  layoutBefore?: PrototypeLayout;
  layoutAfter?: PrototypeLayout;
}

