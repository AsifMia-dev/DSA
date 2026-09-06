const partition = (arr, low, high) => {
  const pivotIndex = Math.round((high - low) / 2 + low);
  const pivot = arr[pivotIndex];
  while (low <= high) {
    while (arr[low] < pivot) low++;
    while (arr[high] > pivot) high--;
    if (low <= high) {
      [arr[low], arr[high]] = [arr[high], arr[low]];
      low++;
      high--;
    }
  }
  return high; // split point, not pivot's final position
};

const quickSort = (arr, low = 0, high = arr.length - 1) => {
  if (low < high) {
    const p = partition(arr, low, high);
    quickSort(arr, low, p);
    quickSort(arr, p + 1, high);
  }
  return arr;
};

let data = [5, 3, 8, 4, 2];
data = quickSort(data);
console.log(data); // [2, 3, 4, 5, 8]