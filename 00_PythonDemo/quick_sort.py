from typing import List


def quick_sort(arr: List[int], reverse: bool = False) -> List[int]:
    """Return a sorted copy of `arr` using quick sort.

    Args:
        arr: list of integers to sort.
        reverse: if True, sort in descending order.

    Returns:
        A new list containing the sorted elements.
    """
    if len(arr) <= 1:
        return arr.copy()
    
    a = arr.copy()
    _quick_sort_helper(a, 0, len(a) - 1, reverse)
    return a


def _quick_sort_helper(arr: List[int], low: int, high: int, reverse: bool) -> None:
    """Helper function to perform quick sort recursively.
    
    Args:
        arr: list to sort in place.
        low: starting index.
        high: ending index.
        reverse: if True, sort in descending order.
    """
    if low < high:
        # Partition the array and get the pivot index
        pivot_idx = _partition(arr, low, high, reverse)
        
        # Recursively sort elements before and after partition
        _quick_sort_helper(arr, low, pivot_idx - 1, reverse)
        _quick_sort_helper(arr, pivot_idx + 1, high, reverse)


def _partition(arr: List[int], low: int, high: int, reverse: bool) -> int:
    """Partition the array using the last element as pivot.
    
    Args:
        arr: list to partition.
        low: starting index.
        high: ending index.
        reverse: if True, partition for descending order.
    
    Returns:
        The final position of the pivot element.
    """
    pivot = arr[high]
    i = low - 1  # Index of smaller element
    
    for j in range(low, high):
        # Compare based on reverse flag
        if (arr[j] <= pivot) ^ reverse:
            i += 1
            arr[i], arr[j] = arr[j], arr[i]
    
    arr[i + 1], arr[high] = arr[high], arr[i + 1]
    return i + 1


def _demo() -> None:
    data = [64, 34, 25, 12, 22, 11, 90]
    print("Original:", data)
    asc = quick_sort(data)
    print("Sorted ascending:", asc)
    desc = quick_sort(data, reverse=True)
    print("Sorted descending:", desc)

    # basic verification
    assert asc == sorted(data), "ascending sort mismatch"
    assert desc == sorted(data, reverse=True), "descending sort mismatch"
    print("Assertions passed — quick_sort works for the demo list.")


if __name__ == '__main__':
    _demo()
