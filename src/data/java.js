export const javaSnippets = [
`public class Main {
    public static void main(String[] args) {
        int sum = 0;
        for (int i = 1; i <= 10; i++) {
            sum += i;
        }
        System.out.println(sum);
    }
}`,
`public class Main {
    static int factorial(int n) {
        if (n <= 1) {
            return 1;
        }
        return n * factorial(n - 1);
    }
    public static void main(String[] args) {
        System.out.println(factorial(5));
    }
}`,
`import java.util.Arrays;
public class Main {
    public static void main(String[] args) {
        int[] nums = {5, 3, 8, 1, 9};
        Arrays.sort(nums);
        for (int n : nums) {
            System.out.print(n + " ");
        }
    }
}`,
`public class Main {
    static String reverse(String s) {
        StringBuilder sb = new StringBuilder(s);
        return sb.reverse().toString();
    }
    public static void main(String[] args) {
        System.out.println(reverse("hello"));
    }
}`,
`import java.util.HashMap;
public class Main {
    public static void main(String[] args) {
        HashMap<String, Integer> ages = new HashMap<>();
        ages.put("Alice", 30);
        ages.put("Bob", 25);
        for (String key : ages.keySet()) {
            System.out.println(key + " " + ages.get(key));
        }
    }
}`,
`class Rectangle {
    int width;
    int height;
    Rectangle(int w, int h) {
        width = w;
        height = h;
    }
    int area() {
        return width * height;
    }
}`,
`public class Main {
    static int binarySearch(int[] arr, int target) {
        int low = 0;
        int high = arr.length - 1;
        while (low <= high) {
            int mid = (low + high) / 2;
            if (arr[mid] == target) {
                return mid;
            } else if (arr[mid] < target) {
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
        return -1;
    }
}`,
`public class Main {
    static int fibonacci(int n) {
        if (n <= 1) {
            return n;
        }
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    public static void main(String[] args) {
        System.out.println(fibonacci(10));
    }
}`,
`public class Main {
    static boolean isPrime(int n) {
        if (n < 2) {
            return false;
        }
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) {
                return false;
            }
        }
        return true;
    }
}`,
`import java.util.ArrayList;
public class Main {
    public static void main(String[] args) {
        ArrayList<String> names = new ArrayList<>();
        names.add("John");
        names.add("Sara");
        names.add("Mike");
        for (String name : names) {
            System.out.println(name);
        }
    }
}`,
`class Animal {
    String name;
    Animal(String n) {
        name = n;
    }
    void speak() {
        System.out.println(name + " makes a sound");
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int[] arr = {10, 20, 30, 40, 50};
        int total = 0;
        for (int i = 0; i < arr.length; i++) {
            total += arr[i];
        }
        System.out.println(total);
    }
}`,
`public class Main {
    static void bubbleSort(int[] arr) {
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                }
            }
        }
    }
}`,
`public class Main {
    public static void main(String[] args) {
        String sentence = "hello world from java";
        String[] words = sentence.split(" ");
        for (String word : words) {
            System.out.println(word);
        }
    }
}`,
`public class Main {
    static int gcd(int a, int b) {
        if (b == 0) {
            return a;
        }
        return gcd(b, a % b);
    }
    public static void main(String[] args) {
        System.out.println(gcd(48, 18));
    }
}`,
`import java.util.Stack;
public class Main {
    public static void main(String[] args) {
        Stack<Integer> stack = new Stack<>();
        stack.push(10);
        stack.push(20);
        stack.push(30);
        while (!stack.isEmpty()) {
            System.out.println(stack.pop());
        }
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int n = 7;
        int result = 1;
        while (n > 0) {
            result *= n;
            n--;
        }
        System.out.println(result);
    }
}`,
`public class Main {
    static boolean isPalindrome(String s) {
        int left = 0;
        int right = s.length() - 1;
        while (left < right) {
            if (s.charAt(left) != s.charAt(right)) {
                return false;
            }
            left++;
            right--;
        }
        return true;
    }
}`,
`import java.util.HashSet;
public class Main {
    public static void main(String[] args) {
        HashSet<Integer> unique = new HashSet<>();
        int[] values = {1, 2, 2, 3, 3, 3};
        for (int v : values) {
            unique.add(v);
        }
        System.out.println(unique.size());
    }
}`,
`class BankAccount {
    double balance;
    BankAccount(double b) {
        balance = b;
    }
    void deposit(double amount) {
        balance += amount;
    }
    double getBalance() {
        return balance;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int rows = 5;
        for (int i = 1; i <= rows; i++) {
            for (int j = 0; j < i; j++) {
                System.out.print("*");
            }
            System.out.println();
        }
    }
}`,
`public class Main {
    static int findMax(int[] arr) {
        int maxVal = arr[0];
        for (int val : arr) {
            if (val > maxVal) {
                maxVal = val;
            }
        }
        return maxVal;
    }
}`,
`import java.util.LinkedList;
import java.util.Queue;
public class Main {
    public static void main(String[] args) {
        Queue<Integer> queue = new LinkedList<>();
        queue.add(10);
        queue.add(20);
        queue.add(30);
        while (!queue.isEmpty()) {
            System.out.println(queue.poll());
        }
    }
}`,
`class Point {
    double x, y;
    Point(double a, double b) {
        x = a;
        y = b;
    }
    double distance(Point other) {
        return Math.sqrt(Math.pow(x - other.x, 2) + Math.pow(y - other.y, 2));
    }
}`,
`public class Main {
    static void insertionSort(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            int key = arr[i];
            int j = i - 1;
            while (j >= 0 && arr[j] > key) {
                arr[j + 1] = arr[j];
                j--;
            }
            arr[j + 1] = key;
        }
    }
}`,
`public class Main {
    static int countVowels(String s) {
        int count = 0;
        String vowels = "aeiouAEIOU";
        for (char c : s.toCharArray()) {
            if (vowels.indexOf(c) != -1) {
                count++;
            }
        }
        return count;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int a = 15, b = 27;
        a = a + b;
        b = a - b;
        a = a - b;
        System.out.println(a + " " + b);
    }
}`,
`abstract class Shape {
    abstract double area();
}
class Circle extends Shape {
    double radius;
    Circle(double r) {
        radius = r;
    }
    double area() {
        return 3.14159 * radius * radius;
    }
}`,
`public class Main {
    static int power(int base, int exp) {
        if (exp == 0) {
            return 1;
        }
        return base * power(base, exp - 1);
    }
    public static void main(String[] args) {
        System.out.println(power(2, 10));
    }
}`,
`class Employee {
    String name;
    double salary;
    Employee(String n, double s) {
        name = n;
        salary = s;
    }
    void raise(double percent) {
        salary += salary * percent / 100;
    }
    double getSalary() {
        return salary;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        String text = "Programming In Java";
        System.out.println(text.toLowerCase());
    }
}`,
`public class Main {
    static int linearSearch(int[] arr, int target) {
        for (int i = 0; i < arr.length; i++) {
            if (arr[i] == target) {
                return i;
            }
        }
        return -1;
    }
}`,
`import java.util.PriorityQueue;
public class Main {
    public static void main(String[] args) {
        PriorityQueue<Integer> pq = new PriorityQueue<>();
        pq.add(30);
        pq.add(10);
        pq.add(50);
        while (!pq.isEmpty()) {
            System.out.println(pq.poll());
        }
    }
}`,
`public class Main {
    static boolean isSorted(int[] arr) {
        for (int i = 1; i < arr.length; i++) {
            if (arr[i] < arr[i - 1]) {
                return false;
            }
        }
        return true;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int[][] matrix = {{1, 2}, {3, 4}};
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                System.out.print(matrix[i][j] + " ");
            }
        }
    }
}`,
`class Counter {
    int count;
    Counter() {
        count = 0;
    }
    void increment() {
        count++;
    }
    int getCount() {
        return count;
    }
}`,
`public class Main {
    static int sumDigits(int n) {
        int sum = 0;
        while (n > 0) {
            sum += n % 10;
            n /= 10;
        }
        return sum;
    }
    public static void main(String[] args) {
        System.out.println(sumDigits(1234));
    }
}`,
`public class Main {
    public static void main(String[] args) {
        String s1 = "hello";
        String s2 = "world";
        String combined = s1 + " " + s2;
        System.out.println(combined);
    }
}`,
`public class Main {
    static void swapValues(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    public static void main(String[] args) {
        int[] nums = {5, 10};
        swapValues(nums, 0, 1);
        System.out.println(nums[0] + " " + nums[1]);
    }
}`,
`class Node {
    int data;
    Node next;
    Node(int val) {
        data = val;
        next = null;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        int total = 0;
        for (int val : arr) {
            total += val;
        }
        System.out.println(total);
    }
}`,
`import java.util.HashSet;
public class Main {
    static boolean hasDuplicates(int[] arr) {
        HashSet<Integer> seen = new HashSet<>();
        for (int val : arr) {
            if (seen.contains(val)) {
                return true;
            }
            seen.add(val);
        }
        return false;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 5; i++) {
            sb.append(i);
        }
        System.out.println(sb.toString());
    }
}`,
`interface Greet {
    void sayHello();
}
class Person implements Greet {
    public void sayHello() {
        System.out.println("Hello there");
    }
}`,
`public class Main {
    static int[] squareAll(int[] nums) {
        int[] result = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            result[i] = nums[i] * nums[i];
        }
        return result;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;
        int max = (x > y) ? x : y;
        System.out.println(max);
    }
}`,
`class Vehicle {
    String brand;
    int speed;
    Vehicle(String b, int s) {
        brand = b;
        speed = s;
    }
    void accelerate() {
        speed += 10;
    }
}`,
`public class Main {
    public static void main(String[] args) {
        int total = 0;
        int i = 1;
        while (i <= 100) {
            total += i;
            i++;
        }
        System.out.println(total);
    }
}`,
`public class Main {
    static boolean isEven(int n) {
        return n % 2 == 0;
    }
    public static void main(String[] args) {
        for (int i = 1; i <= 10; i++) {
            if (isEven(i)) {
                System.out.println(i);
            }
        }
    }
}`,
`public class Main {
    static int[] mergeSorted(int[] a, int[] b) {
        int[] result = new int[a.length + b.length];
        int i = 0, j = 0, k = 0;
        while (i < a.length && j < b.length) {
            if (a[i] < b[j]) {
                result[k++] = a[i++];
            } else {
                result[k++] = b[j++];
            }
        }
        while (i < a.length) {
            result[k++] = a[i++];
        }
        while (j < b.length) {
            result[k++] = b[j++];
        }
        return result;
    }
}`,
];
