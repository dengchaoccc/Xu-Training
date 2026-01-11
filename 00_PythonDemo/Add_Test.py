import unittest

def add(a, b):
    """
    Simple function to add two numbers.
    In Python, integers can be arbitrarily large, so no overflow for integers.
    For floats, overflow might occur but Python handles it gracefully.
    """
    return a + b

'''
测试类继承 unittest.TestCase：

TestAddFunction 继承 unittest.TestCase，这让框架知道这是一个测试类。
所有以 test_ 开头的方法（如 test_add_positive_numbers）都会被识别为测试用例。
unittest.main() 的作用：

当你运行脚本时，unittest.main() 会自动扫描当前模块（即 Add_Test.py 文件）。
它会找到所有继承自 unittest.TestCase 的类。
然后自动发现并运行这些类中所有以 test_ 开头的方法。
'''
class TestAddFunction(unittest.TestCase):

    def test_add_positive_numbers(self):
        self.assertEqual(add(1, 2), 3)
        self.assertEqual(add(10, 20), 30)

    def test_add_negative_numbers(self):
        self.assertEqual(add(-1, -2), -3)
        self.assertEqual(add(-10, 5), -5)

    def test_add_zero(self):
        self.assertEqual(add(0, 0), 0)
        self.assertEqual(add(0, 5), 5)
        self.assertEqual(add(5, 0), 5)

    def test_add_large_numbers(self):
        # Python integers can be arbitrarily large
        large_num = 10**100
        self.assertEqual(add(large_num, large_num), 2 * large_num)

    def test_add_floats(self):
        self.assertAlmostEqual(add(1.5, 2.5), 4.0)
        self.assertAlmostEqual(add(-1.5, 2.5), 1.0)

    def test_add_mixed_types(self):
        # Python allows adding int and float
        self.assertEqual(add(1, 2.0), 3.0)
        self.assertEqual(add(1.0, 2), 3.0)

    def test_add_edge_cases(self):
        # Very large numbers
        self.assertEqual(add(2**100, 2**100), 2**101)
        # Negative large numbers
        self.assertEqual(add(-(2**100), 2**100), 0)

if __name__ == '__main__':
    unittest.main()