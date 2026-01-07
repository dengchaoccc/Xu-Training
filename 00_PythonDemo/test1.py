#!/usr/bin/env python
# -*- coding: utf-8 -*-
# @Time    : 2025/10/28 18:22
# @Author  : mac
# @File    : test1.py
# @Software: PyCharm
print("这是一个测试，看看我的python环境能不能运行")


def addd(a, b):
    return a + b

if __name__ == '__main__':
    result = addd(3, 5)
    print("测试加法函数的调用， 3 + 5 =", result)

