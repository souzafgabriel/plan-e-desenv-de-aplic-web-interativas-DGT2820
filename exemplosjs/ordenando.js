const swap = (arr, i, j) => {
  [arr[i], arr[j]] = [arr[j], arr[i]];
};

const shuffle = (arr, trocas = 10) => {
  for (let i = 0; i < trocas; i++) {
    let a = Math.floor(Math.random() * arr.length);
    let b = Math.floor(Math.random() * arr.length);
    swap(arr, a, b);
  }
  return arr;
};

const bubble_sort = (arr) => {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr, j, j + 1);
      }
    }
  }
  return arr;
};

const selection_sort = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    let min = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[min]) min = j;
    }
    swap(arr, i, min);
  }
  return arr;
};

const quick_sort = (arr, left = 0, right = arr.length - 1) => {
  if (left < right) {
    let pivot = partition(arr, left, right);
    quick_sort(arr, left, pivot - 1);
    quick_sort(arr, pivot + 1, right);
  }
  return arr;
};

const partition = (arr, left, right) => {
  let pivot = arr[right];
  let i = left;

  for (let j = left; j < right; j++) {
    if (arr[j] < pivot) {
      swap(arr, i, j);
      i++;
    }
  }

  swap(arr, i, right);
  return i;
};