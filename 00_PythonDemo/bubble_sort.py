from typing import List


def bubble_sort(arr: List[int], reverse: bool = False) -> List[int]:
    """Return a sorted copy of `arr` using bubble sort.

    Args:
        arr: list of integers to sort.
        reverse: if True, sort in descending order.

    Returns:
        A new list containing the sorted elements.
    """
    a = arr.copy()
    n = len(a)
    for i in range(n):
        swapped = False
        # last i elements are already in place
        for j in range(0, n - i - 1):
            if (a[j] > a[j + 1]) ^ reverse:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
    return a


def _demo() -> None:
    data = [64, 34, 25, 12, 22, 11, 90]
    print("Original:", data)
    asc = bubble_sort(data)
    print("Sorted ascending:", asc)
    desc = bubble_sort(data, reverse=True)
    print("Sorted descending:", desc)

    # basic verification
    assert asc == sorted(data), "ascending sort mismatch"
    assert desc == sorted(data, reverse=True), "descending sort mismatch"
    print("Assertions passed — bubble_sort works for the demo list.")


if __name__ == '__main__':
    _demo()
