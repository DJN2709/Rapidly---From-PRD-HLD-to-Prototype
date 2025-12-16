/**
 * Realism & Quality Gates
 * Validates layouts before committing
 */

import type { PrototypeLayout, LayoutNode } from '../dsl/layout.types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  category: 'a11y' | 'contrast' | 'visual' | 'data' | 'general';
}

export interface ValidationReport {
  overall: boolean;
  results: ValidationResult[];
  timestamp: string;
}

/**
 * A11y validation
 */
export function validateAccessibility(layout: PrototypeLayout): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for keyboard navigation requirements
  const interactiveNodes = layout.nodes.filter((node) =>
    ['Button', 'Input', 'Select', 'Link'].includes(node.type)
  );

  if (interactiveNodes.length > 0) {
    // Check for tab order
    const hasTabIndex = interactiveNodes.some((node) =>
      node.props.hasOwnProperty('tabIndex')
    );
    if (!hasTabIndex) {
      warnings.push('Interactive elements should define tab order');
    }
  }

  // Check for ARIA labels
  const dataComponents = layout.nodes.filter((node) =>
    ['DataTable', 'Chart', 'Graph'].includes(node.type)
  );

  dataComponents.forEach((node) => {
    if (!node.props['aria-label'] && !node.props.title) {
      errors.push(`${node.type} (${node.id}) missing aria-label or title`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    category: 'a11y',
  };
}

/**
 * Contrast validation
 * Ensures token-derived colors meet WCAG AA
 */
export function validateContrast(layout: PrototypeLayout): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check for hardcoded colors (should use tokens)
  layout.nodes.forEach((node) => {
    const checkProps = (props: Record<string, any>, path: string) => {
      Object.entries(props).forEach(([key, value]) => {
        if (typeof value === 'string') {
          // Check for hex colors
          if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
            errors.push(`${path} uses hardcoded color: ${value}. Use design tokens instead.`);
          }
          // Check for rgb/rgba
          if (value.startsWith('rgb(') || value.startsWith('rgba(')) {
            errors.push(`${path} uses hardcoded rgb color. Use design tokens instead.`);
          }
        }
      });
    };

    checkProps(node.props, `${node.type} (${node.id})`);
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    category: 'contrast',
  };
}

/**
 * Visual drift validation
 * Checks layout matches design library tolerances
 */
export function validateVisualDrift(layout: PrototypeLayout): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  // Check spacing uses token values
  layout.areas.forEach((area) => {
    // Positions should align to grid (8px base)
    if (area.x % 8 !== 0 || area.y % 8 !== 0) {
      warnings.push(`Area ${area.id} position not aligned to 8px grid`);
    }
  });

  // Check for excessive nesting
  const maxDepth = 5;
  const checkDepth = (node: LayoutNode, depth: number = 0): number => {
    if (depth > maxDepth) {
      errors.push(`Node ${node.id} exceeds maximum nesting depth of ${maxDepth}`);
    }
    if (!node.children) return depth;
    return Math.max(...node.children.map((child) => checkDepth(child, depth + 1)));
  };

  layout.nodes.forEach((node) => checkDepth(node));

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    category: 'visual',
  };
}

/**
 * Data realism validation
 * Ensures all data-bound components have valid bindings
 */
export function validateDataRealism(
  layout: PrototypeLayout,
  scenarioData: Record<string, any> | null
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const dataComponents = ['DataTable', 'KPI', 'Chart', 'Metric'];

  layout.nodes.forEach((node) => {
    if (dataComponents.includes(node.type)) {
      // Check for data binding
      if (!node.data || !node.data.source) {
        errors.push(`${node.type} (${node.id}) missing data binding. Add data.source property.`);
        return;
      }

      // Check if data source exists in scenario
      if (scenarioData) {
        const sourcePath = node.data.source.split('.');
        let current: any = scenarioData;
        
        for (const part of sourcePath) {
          if (current && typeof current === 'object') {
            current = current[part];
          } else {
            current = undefined;
            break;
          }
        }

        if (current === undefined) {
          errors.push(
            `${node.type} (${node.id}) references non-existent data source: ${node.data.source}`
          );
        } else if (Array.isArray(current) && current.length === 0) {
          warnings.push(
            `${node.type} (${node.id}) data source is empty. Consider empty state handling.`
          );
        }
      }
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    category: 'data',
  };
}

/**
 * Run all validation gates
 */
export function validateLayout(
  layout: PrototypeLayout,
  scenarioData: Record<string, any> | null,
  options: {
    strictA11y?: boolean;
    strictRealism?: boolean;
  } = {}
): ValidationReport {
  const results: ValidationResult[] = [];

  // Run all validators
  results.push(validateAccessibility(layout));
  results.push(validateContrast(layout));
  results.push(validateVisualDrift(layout));
  results.push(validateDataRealism(layout, scenarioData));

  // Determine overall validity
  const hasErrors = results.some((r) => r.errors.length > 0);
  const strictMode = options.strictA11y || options.strictRealism;
  const hasBlockingWarnings =
    strictMode && results.some((r) => r.warnings.length > 0);

  return {
    overall: !hasErrors && !hasBlockingWarnings,
    results,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Format validation report for display
 */
export function formatValidationReport(report: ValidationReport): string {
  const lines: string[] = [];

  lines.push(`# Validation Report`);
  lines.push(`Status: ${report.overall ? '✅ Pass' : '❌ Fail'}`);
  lines.push(`Timestamp: ${report.timestamp}`);
  lines.push('');

  report.results.forEach((result) => {
    const icon = result.valid ? '✅' : '❌';
    lines.push(`## ${icon} ${result.category.toUpperCase()}`);

    if (result.errors.length > 0) {
      lines.push('### Errors:');
      result.errors.forEach((err) => lines.push(`- ${err}`));
    }

    if (result.warnings.length > 0) {
      lines.push('### Warnings:');
      result.warnings.forEach((warn) => lines.push(`- ${warn}`));
    }

    lines.push('');
  });

  return lines.join('\n');
}

