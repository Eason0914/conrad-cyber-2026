import './style.css';

const input = document.querySelector<HTMLInputElement>('#demo-input');
const button = document.querySelector<HTMLButtonElement>('#demo-run');
const output = document.querySelector<HTMLPreElement>('#demo-output');

function runPlaceholderAnalysis(sample: string): string {
  const trimmed = sample.trim();
  if (!trimmed) {
    return 'Please enter a sample input to test the prototype analyzer.';
  }
  const timestamp = new Date().toISOString();
  return JSON.stringify(
    {
      status: 'prototype_placeholder',
      input_length: trimmed.length,
      timestamp,
      note: 'Connect this handler to your real detection / verification logic once the topic is locked.',
    },
    null,
    2,
  );
}

button?.addEventListener('click', () => {
  if (!input || !output) return;
  output.textContent = runPlaceholderAnalysis(input.value);
});

input?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && output) {
    output.textContent = runPlaceholderAnalysis(input.value);
  }
});
