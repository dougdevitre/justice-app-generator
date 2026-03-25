/**
 * @example Build an Intake Form
 * @description Demonstrates creating a legal aid intake form using the
 * AppBuilder and generating deployable code from it.
 *
 * Usage: npx ts-node examples/build-intake-form.ts
 */

import { AppBuilder, CodeGenerator } from '../src';

async function main() {
  // Step 1: Create an intake form from template
  const builder = new AppBuilder();
  const app = builder.createFromTemplate('intake-form', {
    name: 'Housing Assistance Intake',
    description: 'Intake form for housing assistance applications',
    fields: [
      { type: 'text', label: 'Full Name', required: true },
      { type: 'text', label: 'Email Address', required: true },
      { type: 'phone', label: 'Phone Number' },
      { type: 'select', label: 'Issue Type', required: true, options: ['Eviction', 'Repair Needed', 'Discrimination', 'Rent Increase', 'Other'] },
      { type: 'textarea', label: 'Describe Your Situation', required: true },
      { type: 'text', label: 'Address' },
      { type: 'select', label: 'Urgency', options: ['Emergency', 'Urgent', 'Standard'] },
    ],
  });

  console.log('=== App Created ===');
  console.log(`Name: ${app.name}`);
  console.log(`Components: ${app.components.length}`);
  console.log(`Template: ${app.templateId}`);
  console.log();

  // Step 2: Generate code
  const generator = new CodeGenerator();
  const output = await generator.generate(app, {
    framework: 'react',
    styling: 'tailwind',
    database: 'sqlite',
  });

  console.log('=== Generated Output ===');
  console.log(`Total files: ${output.files.length}`);
  for (const file of output.files) {
    console.log(`  ${file.type.padEnd(10)} ${file.path}`);
  }
  console.log();

  // Step 3: Save the app definition
  const json = builder.save(app.id);
  console.log('=== App Definition (JSON) ===');
  console.log(`Size: ${json.length} characters`);
  console.log('Saved successfully. This JSON can be version-controlled and shared.');
}

main().catch(console.error);
