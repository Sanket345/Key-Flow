export const pythonSnippets = [
`total = 0
for i in range(1, 11):
    total += i
print(total)`,
`def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))`,
`nums = [5, 3, 8, 1, 9]
nums.sort()
for n in nums:
    print(n)`,
`def reverse_string(s):
    return s[::-1]

print(reverse_string("hello"))`,
`ages = {"Alice": 30, "Bob": 25}
for name, age in ages.items():
    print(name, age)`,
`class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height

    def area(self):
        return self.width * self.height`,
`def binary_search(arr, target):
    low = 0
    high = len(arr) - 1
    while low <= high:
        mid = (low + high) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            low = mid + 1
        else:
            high = mid - 1
    return -1`,
`def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(10))`,
`def is_prime(n):
    if n < 2:
        return False
    for i in range(2, int(n ** 0.5) + 1):
        if n % i == 0:
            return False
    return True`,
`names = ["John", "Sara", "Mike"]
for name in names:
    print(name)`,
`class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print(self.name + " makes a sound")`,
`arr = [10, 20, 30, 40, 50]
total = 0
for value in arr:
    total += value
print(total)`,
`def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        for j in range(n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr`,
`sentence = "hello world from python"
words = sentence.split()
for word in words:
    print(word)`,
`def gcd(a, b):
    if b == 0:
        return a
    return gcd(b, a % b)

print(gcd(48, 18))`,
`stack = []
stack.append(10)
stack.append(20)
stack.append(30)
while stack:
    print(stack.pop())`,
`n = 7
result = 1
while n > 0:
    result *= n
    n -= 1
print(result)`,
`def is_palindrome(s):
    left = 0
    right = len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True`,
`values = [1, 2, 2, 3, 3, 3]
unique = set(values)
print(len(unique))`,
`class BankAccount:
    def __init__(self, balance):
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def get_balance(self):
        return self.balance`,
`rows = 5
for i in range(1, rows + 1):
    print("*" * i)`,
`def find_max(arr):
    max_val = arr[0]
    for val in arr:
        if val > max_val:
            max_val = val
    return max_val`,
`from collections import deque
queue = deque()
queue.append(10)
queue.append(20)
queue.append(30)
while queue:
    print(queue.popleft())`,
`class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance(self, other):
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5`,
`def insertion_sort(arr):
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key
    return arr`,
`def count_vowels(s):
    count = 0
    vowels = "aeiouAEIOU"
    for char in s:
        if char in vowels:
            count += 1
    return count`,
`a, b = 15, 27
a, b = b, a
print(a, b)`,
`class Shape:
    def area(self):
        return 0

class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2`,
`def power(base, exp):
    if exp == 0:
        return 1
    return base * power(base, exp - 1)

print(power(2, 10))`,
`class Employee:
    def __init__(self, name, salary):
        self.name = name
        self.salary = salary

    def raise_salary(self, percent):
        self.salary += self.salary * percent / 100`,
`text = "Programming In Python"
print(text.lower())`,
`def linear_search(arr, target):
    for i in range(len(arr)):
        if arr[i] == target:
            return i
    return -1`,
`import heapq
pq = []
heapq.heappush(pq, 30)
heapq.heappush(pq, 10)
heapq.heappush(pq, 50)
while pq:
    print(heapq.heappop(pq))`,
`def is_sorted(arr):
    for i in range(1, len(arr)):
        if arr[i] < arr[i - 1]:
            return False
    return True`,
`matrix = [[1, 2], [3, 4]]
for row in matrix:
    for value in row:
        print(value, end=" ")`,
`class Counter:
    def __init__(self):
        self.count = 0

    def increment(self):
        self.count += 1

    def get_count(self):
        return self.count`,
`def sum_digits(n):
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    return total

print(sum_digits(1234))`,
`points = [(1, 2), (3, 4), (5, 6)]
for x, y in points:
    print(x, y)`,
`def swap_values(a, b):
    return b, a

x, y = swap_values(5, 10)
print(x, y)`,
`class Node:
    def __init__(self, data):
        self.data = data
        self.next = None`,
`arr = [1, 2, 3, 4, 5]
total = sum(arr)
print(total)`,
`def has_duplicates(arr):
    seen = set()
    for val in arr:
        if val in seen:
            return True
        seen.add(val)
    return False`,
`squares = [x * x for x in range(10)]
print(squares)`,
`even_numbers = [x for x in range(20) if x % 2 == 0]
print(even_numbers)`,
`class Vehicle:
    def __init__(self, brand, speed):
        self.brand = brand
        self.speed = speed

    def accelerate(self):
        self.speed += 10`,
`total = 0
i = 1
while i <= 100:
    total += i
    i += 1
print(total)`,
`def is_even(n):
    return n % 2 == 0

for i in range(1, 11):
    if is_even(i):
        print(i)`,
`words = ["apple", "banana", "cherry"]
lengths = {word: len(word) for word in words}
print(lengths)`,
`def merge_sorted(a, b):
    result = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] < b[j]:
            result.append(a[i])
            i += 1
        else:
            result.append(b[j])
            j += 1
    result.extend(a[i:])
    result.extend(b[j:])
    return result`,
`class Stack:
    def __init__(self):
        self.items = []

    def push(self, item):
        self.items.append(item)

    def pop(self):
        return self.items.pop()`,
];
