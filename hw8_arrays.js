// Average temperature rounded to 2 decimals
function averageTemp(temps) {
  if (temps.length === 0) return 0;
  const sum = temps.reduce((acc, curr) => acc + curr, 0);
  return Number((sum / temps.length).toFixed(2));
}

// Filter temps strictly above threshold
function hotDays(temps, threshold = 70) {
  return temps.filter(t => t > threshold);
}

// Convert F to C (rounded to 1 decimal)
function toCelsius(temps) {
  return temps.map(f => Number(((f - 32) * 5/9).toFixed(1)));
}

// Sort alphabetically (non-mutating)
function sortByName(arr) {
  return [...arr].sort((a, b) => a.name.localeCompare(b.name));
}

// CS Students >= 90, sorted descending
function topCSStudents(arr) {
  return arr
    .filter(s => s.major === "CS" && s.grade >= 90)
    .sort((a, b) => b.grade - a.grade);
}

// Single-pass grade report
function gradeReport(arr) {
  return arr.reduce((report, student, index) => {
    report.highest = Math.max(report.highest, student.grade);
    report.lowest = Math.min(report.lowest, student.grade);
    report.average += student.grade;
    
    // On the last element, divide the sum by count to get true average
    if (index === arr.length - 1) {
      report.average /= arr.length;
    }
    return report;
  }, { highest: -Infinity, lowest: Infinity, average: 0 });
}

function moveZeroes(arr) {
  let slow = 0;
  for (let fast = 0; fast < arr.length; fast++) {
    if (arr[fast] !== 0) {
      [arr[slow], arr[fast]] = [arr[fast], arr[slow]]; // Swap
      slow++;
    }
  }
  return arr;
}

function twoSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    sum < target ? left++ : right--;
  }
  return null;
}