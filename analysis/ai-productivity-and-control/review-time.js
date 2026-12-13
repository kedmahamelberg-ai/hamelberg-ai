const form = document.getElementById('work-comparison');
const output = document.getElementById('work-result');
const format = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });

function compareShifts() {
  const values = [...form.querySelectorAll('input')].map(input => input.valueAsNumber);
  const [beforeCount, beforeTime, afterCount, afterTime, reviewTime] = values;
  const beforeRate = 60 * beforeCount / beforeTime;
  const afterRate = 60 * afterCount / (afterTime + reviewTime);
  const reviewBudget = afterCount * beforeTime / beforeCount - afterTime;
  if (![beforeRate, afterRate, reviewBudget].every(Number.isFinite)) {
    output.textContent = 'Enter finite shift lengths and issue counts.';
    return;
  }
  const threshold = reviewBudget < 0
    ? 'Even with zero extra review, the assisted shift takes longer per resolved issue.'
    : 'Extra review time available at the old rate: ' + format.format(reviewBudget) + ' minutes.';
  output.textContent = 'Before: ' + format.format(beforeRate) + ' issues per labour hour. With assistance and review: ' +
    format.format(afterRate) + '. ' + threshold;
}
form.addEventListener('submit', event => {
  event.preventDefault();
  compareShifts();
});
form.addEventListener('input', () => { output.textContent = ''; });
form.hidden = false;
compareShifts();
