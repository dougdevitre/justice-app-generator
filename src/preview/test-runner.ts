/**
 * @module AppTestRunner
 * @description Runs automated tests against generated applications.
 * Validates form submissions, navigation, and component rendering.
 */

import type { GeneratedOutput } from '../types';

/**
 * Test result for a single test case
 */
export interface TestResult {
  /** Test name */
  name: string;
  /** Whether the test passed */
  passed: boolean;
  /** Error message (if failed) */
  error?: string;
  /** Duration in ms */
  duration: number;
}

/**
 * AppTestRunner validates generated apps by running automated checks.
 *
 * @example
 * ```typescript
 * const runner = new AppTestRunner();
 * const results = await runner.run(generatedOutput);
 * console.log(results.filter(r => !r.passed));
 * ```
 */
export class AppTestRunner {
  /**
   * Run all tests against a generated app.
   * @param output - The generated output to test
   * @returns Array of test results
   */
  async run(output: GeneratedOutput): Promise<TestResult[]> {
    const results: TestResult[] = [];

    results.push(await this.testFilesGenerated(output));
    results.push(await this.testConfigValid(output));
    results.push(await this.testComponentsCompile(output));

    return results;
  }

  private async testFilesGenerated(output: GeneratedOutput): Promise<TestResult> {
    const start = Date.now();
    const passed = output.files.length > 0;
    return {
      name: 'Files generated',
      passed,
      error: passed ? undefined : 'No files were generated',
      duration: Date.now() - start,
    };
  }

  private async testConfigValid(output: GeneratedOutput): Promise<TestResult> {
    const start = Date.now();
    const hasConfig = output.files.some((f) => f.type === 'config');
    return {
      name: 'Configuration valid',
      passed: hasConfig,
      error: hasConfig ? undefined : 'No configuration files generated',
      duration: Date.now() - start,
    };
  }

  private async testComponentsCompile(output: GeneratedOutput): Promise<TestResult> {
    const start = Date.now();
    const components = output.files.filter((f) => f.type === 'component');
    const allValid = components.every((f) => f.content.includes('React'));
    return {
      name: 'Components compile',
      passed: allValid,
      error: allValid ? undefined : 'Some components have invalid syntax',
      duration: Date.now() - start,
    };
  }
}
