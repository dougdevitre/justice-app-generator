/**
 * @example Generate a Case Tracker
 * @description Demonstrates creating a case tracking dashboard
 * with data tables, filters, and status management.
 *
 * Usage: npx ts-node examples/generate-case-tracker.ts
 */

import { AppBuilder, CodeGenerator, ComponentRegistry } from '../src';

async function main() {
  const registry = new ComponentRegistry();
  const builder = new AppBuilder(registry);

  // Create from case tracker template
  const app = builder.createFromTemplate('case-tracker', {
    name: 'Family Law Case Tracker',
    description: 'Track family law cases with status, deadlines, and notes',
  });

  // Configure settings
  builder.updateSettings(app.id, {
    authEnabled: true,
    roles: ['admin', 'attorney', 'paralegal', 'client'],
    database: 'postgres',
    primaryColor: '#059669',
  });

  // Add data table component
  builder.addComponent(app.id, 'data-table', {
    columns: ['Case Number', 'Client Name', 'Status', 'Next Hearing', 'Assigned To'],
    dataSource: '/api/cases',
    sortable: true,
  });

  console.log('=== Case Tracker App ===');
  console.log(`Name: ${app.name}`);
  console.log(`Auth: ${app.settings.authEnabled}`);
  console.log(`Roles: ${app.settings.roles.join(', ')}`);
  console.log(`Components: ${app.components.length}`);
  console.log();

  // Generate code
  const generator = new CodeGenerator();
  const output = await generator.generate(app, {
    framework: 'react',
    styling: 'tailwind',
    database: 'postgres',
  });

  console.log('=== Generated Files ===');
  for (const file of output.files) {
    console.log(`  [${file.type}] ${file.path} (${file.content.length} chars)`);
  }
}

main().catch(console.error);
