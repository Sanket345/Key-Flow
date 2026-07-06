export const cppSnippets = [
`int main() {
    int sum = 0;
    for (int i = 1; i <= 10; i++) {
        sum += i;
    }
    cout << sum << endl;
    return 0;
}`,
`int factorial(int n) {
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
int main() {
    cout << factorial(5) << endl;
    return 0;
}`,
`vector<int> nums = {5, 3, 8, 1, 9};
int main() {
    sort(nums.begin(), nums.end());
    for (int n : nums) {
        cout << n << " ";
    }
    return 0;
}`,
`string reverseString(string s) {
    int left = 0;
    int right = s.length() - 1;
    while (left < right) {
        swap(s[left], s[right]);
        left++;
        right--;
    }
    return s;
}`,
`map<string, int> ages;
int main() {
    ages["Alice"] = 30;
    ages["Bob"] = 25;
    for (auto pair : ages) {
        cout << pair.first << " " << pair.second << endl;
    }
    return 0;
}`,
`class Rectangle {
public:
    int width;
    int height;
    Rectangle(int w, int h) {
        width = w;
        height = h;
    }
    int area() {
        return width * height;
    }
};`,
`int binarySearch(vector<int>& arr, int target) {
    int low = 0;
    int high = arr.size() - 1;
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
}`,
`int fibonacci(int n) {
    if (n <= 1) {
        return n;
    }
    return fibonacci(n - 1) + fibonacci(n - 2);
}
int main() {
    cout << fibonacci(10) << endl;
    return 0;
}`,
`bool isPrime(int n) {
    if (n < 2) {
        return false;
    }
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            return false;
        }
    }
    return true;
}`,
`int main() {
    vector<string> names = {"John", "Sara", "Mike"};
    for (int i = 0; i < names.size(); i++) {
        cout << names[i] << endl;
    }
    return 0;
}`,
`class Animal {
public:
    string name;
    Animal(string n) {
        name = n;
    }
    void speak() {
        cout << name << " makes a sound" << endl;
    }
};`,
`int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int total = 0;
    for (int i = 0; i < 5; i++) {
        total += arr[i];
    }
    cout << total << endl;
    return 0;
}`,
`void bubbleSort(vector<int>& arr) {
    int n = arr.size();
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                swap(arr[j], arr[j + 1]);
            }
        }
    }
}`,
`int main() {
    string sentence = "hello world from cpp";
    stringstream ss(sentence);
    string word;
    while (ss >> word) {
        cout << word << endl;
    }
    return 0;
}`,
`int gcd(int a, int b) {
    if (b == 0) {
        return a;
    }
    return gcd(b, a % b);
}
int main() {
    cout << gcd(48, 18) << endl;
    return 0;
}`,
`class Stack {
    vector<int> data;
public:
    void push(int val) {
        data.push_back(val);
    }
    void pop() {
        data.pop_back();
    }
    int top() {
        return data.back();
    }
};`,
`int main() {
    int n = 7;
    int result = 1;
    while (n > 0) {
        result *= n;
        n--;
    }
    cout << result << endl;
    return 0;
}`,
`vector<int> mergeSorted(vector<int>& a, vector<int>& b) {
    vector<int> result;
    int i = 0, j = 0;
    while (i < a.size() && j < b.size()) {
        if (a[i] < b[j]) {
            result.push_back(a[i++]);
        } else {
            result.push_back(b[j++]);
        }
    }
    return result;
}`,
`int main() {
    set<int> unique;
    int values[] = {1, 2, 2, 3, 3, 3};
    for (int v : values) {
        unique.insert(v);
    }
    cout << unique.size() << endl;
    return 0;
}`,
`class BankAccount {
    double balance;
public:
    BankAccount(double b) {
        balance = b;
    }
    void deposit(double amount) {
        balance += amount;
    }
    double getBalance() {
        return balance;
    }
};`,
`int main() {
    int rows = 5;
    for (int i = 1; i <= rows; i++) {
        for (int j = 0; j < i; j++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}`,
`bool isPalindrome(string s) {
    int left = 0;
    int right = s.length() - 1;
    while (left < right) {
        if (s[left] != s[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}`,
`int main() {
    queue<int> q;
    q.push(10);
    q.push(20);
    q.push(30);
    while (!q.empty()) {
        cout << q.front() << " ";
        q.pop();
    }
    return 0;
}`,
`int findMax(vector<int>& arr) {
    int maxVal = arr[0];
    for (int val : arr) {
        if (val > maxVal) {
            maxVal = val;
        }
    }
    return maxVal;
}`,
`class Point {
public:
    double x, y;
    Point(double a, double b) : x(a), y(b) {}
    double distance(Point other) {
        return sqrt(pow(x - other.x, 2) + pow(y - other.y, 2));
    }
};`,
`int main() {
    unordered_map<char, int> freq;
    string word = "typing";
    for (char c : word) {
        freq[c]++;
    }
    for (auto pair : freq) {
        cout << pair.first << ": " << pair.second << endl;
    }
    return 0;
}`,
`void insertionSort(vector<int>& arr) {
    for (int i = 1; i < arr.size(); i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}`,
`int main() {
    pair<string, int> student("Emma", 90);
    cout << student.first << " scored " << student.second << endl;
    return 0;
}`,
`int countVowels(string s) {
    int count = 0;
    string vowels = "aeiouAEIOU";
    for (char c : s) {
        if (vowels.find(c) != string::npos) {
            count++;
        }
    }
    return count;
}`,
`int main() {
    list<int> numbers = {1, 2, 3, 4, 5};
    numbers.push_front(0);
    numbers.push_back(6);
    for (int n : numbers) {
        cout << n << " ";
    }
    return 0;
}`,
`class Shape {
public:
    virtual double area() {
        return 0;
    }
};
class Circle : public Shape {
    double radius;
public:
    Circle(double r) : radius(r) {}
    double area() override {
        return 3.14159 * radius * radius;
    }
};`,
`int main() {
    int a = 15, b = 27;
    a = a + b;
    b = a - b;
    a = a - b;
    cout << a << " " << b << endl;
    return 0;
}`,
`vector<int> squareAll(vector<int>& nums) {
    vector<int> result;
    for (int n : nums) {
        result.push_back(n * n);
    }
    return result;
}`,
`int main() {
    deque<int> dq;
    dq.push_back(1);
    dq.push_front(0);
    dq.push_back(2);
    for (int val : dq) {
        cout << val << " ";
    }
    return 0;
}`,
`int power(int base, int exp) {
    if (exp == 0) {
        return 1;
    }
    return base * power(base, exp - 1);
}
int main() {
    cout << power(2, 10) << endl;
    return 0;
}`,
`class Employee {
    string name;
    double salary;
public:
    Employee(string n, double s) : name(n), salary(s) {}
    void raise(double percent) {
        salary += salary * percent / 100;
    }
    double getSalary() {
        return salary;
    }
};`,
`int main() {
    string text = "Programming In CPP";
    for (char& c : text) {
        c = tolower(c);
    }
    cout << text << endl;
    return 0;
}`,
`int linearSearch(vector<int>& arr, int target) {
    for (int i = 0; i < arr.size(); i++) {
        if (arr[i] == target) {
            return i;
        }
    }
    return -1;
}`,
`int main() {
    priority_queue<int> pq;
    pq.push(30);
    pq.push(10);
    pq.push(50);
    while (!pq.empty()) {
        cout << pq.top() << " ";
        pq.pop();
    }
    return 0;
}`,
`bool isSorted(vector<int>& arr) {
    for (int i = 1; i < arr.size(); i++) {
        if (arr[i] < arr[i - 1]) {
            return false;
        }
    }
    return true;
}`,
`int main() {
    int matrix[2][2] = {{1, 2}, {3, 4}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            cout << matrix[i][j] << " ";
        }
    }
    return 0;
}`,
`class Counter {
    int count;
public:
    Counter() {
        count = 0;
    }
    void increment() {
        count++;
    }
    int getCount() {
        return count;
    }
};`,
`int main() {
    vector<int> values = {4, 2, 7, 1, 9, 3};
    int minVal = *min_element(values.begin(), values.end());
    int maxVal = *max_element(values.begin(), values.end());
    cout << minVal << " " << maxVal << endl;
    return 0;
}`,
`int sumDigits(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}`,
`int main() {
    vector<pair<int, int>> points = {{1, 2}, {3, 4}, {5, 6}};
    for (auto p : points) {
        cout << p.first << "," << p.second << endl;
    }
    return 0;
}`,
`void swapValues(int& a, int& b) {
    int temp = a;
    a = b;
    b = temp;
}
int main() {
    int x = 5, y = 10;
    swapValues(x, y);
    cout << x << " " << y << endl;
    return 0;
}`,
`class Node {
public:
    int data;
    Node* next;
    Node(int val) {
        data = val;
        next = nullptr;
    }
};`,
`int main() {
    array<int, 5> arr = {1, 2, 3, 4, 5};
    int total = accumulate(arr.begin(), arr.end(), 0);
    cout << total << endl;
    return 0;
}`,
`bool hasDuplicates(vector<int>& arr) {
    set<int> seen;
    for (int val : arr) {
        if (seen.count(val)) {
            return true;
        }
        seen.insert(val);
    }
    return false;
}`,
`int main() {
    string s1 = "hello";
    string s2 = "world";
    string combined = s1 + " " + s2;
    cout << combined << endl;
    return 0;
}`,
];
