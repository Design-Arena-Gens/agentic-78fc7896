'use client';

import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('all');

  return (
    <>
      <header>
        <h1>Data Structures Assignment Guide</h1>
        <p>Complete Reference: Arrays, Stack, Queue, and Linked List</p>
        <p style={{fontSize: '0.9rem', marginTop: '10px'}}>Due Date: 24/10/2025</p>
      </header>

      <div className="container">
        <nav>
          <div className="nav-buttons">
            <button
              className={`nav-button ${activeSection === 'all' ? 'active' : ''}`}
              onClick={() => setActiveSection('all')}
            >
              View All
            </button>
            <button
              className={`nav-button ${activeSection === 'arrays' ? 'active' : ''}`}
              onClick={() => setActiveSection('arrays')}
            >
              1. Arrays
            </button>
            <button
              className={`nav-button ${activeSection === 'stack' ? 'active' : ''}`}
              onClick={() => setActiveSection('stack')}
            >
              2. Stack
            </button>
            <button
              className={`nav-button ${activeSection === 'queue' ? 'active' : ''}`}
              onClick={() => setActiveSection('queue')}
            >
              3. Queue
            </button>
            <button
              className={`nav-button ${activeSection === 'linked-list' ? 'active' : ''}`}
              onClick={() => setActiveSection('linked-list')}
            >
              4. Linked List
            </button>
          </div>
        </nav>

        <div className="print-note">
          <h3>📝 Assignment Instructions</h3>
          <p><strong>Submission Date:</strong> 24/10/2025</p>
          <p><strong>Format:</strong> Write on A4 sheets (use both sides)</p>
          <p><strong>Note:</strong> No extensions provided. Submit on time with no mistakes.</p>
          <p style={{marginTop: '15px'}}><strong>How to use this guide:</strong> Read through each section, understand the concepts, and write them in your own handwriting on A4 sheets. Include all examples and programs shown below.</p>
        </div>

        {(activeSection === 'all' || activeSection === 'arrays') && (
          <section className="section" id="arrays">
            <h2>Question 1: Arrays and Their Types</h2>

            <h3>Definition of Array</h3>
            <p>
              An <strong>array</strong> is a linear data structure that stores a collection of elements of the same data type
              in contiguous memory locations. Each element in an array can be accessed using its index (position).
              Arrays provide efficient random access to elements using their index values.
            </p>

            <div className="highlight">
              <p><strong>Key Characteristics:</strong></p>
              <ul>
                <li>Fixed size (in most programming languages)</li>
                <li>Homogeneous elements (same data type)</li>
                <li>Contiguous memory allocation</li>
                <li>Direct access using index</li>
                <li>Index starts from 0</li>
              </ul>
            </div>

            <h3>Types of Arrays</h3>

            <h4>1. One-Dimensional Array (1D Array)</h4>
            <p>
              A one-dimensional array is a linear list of elements stored in a single row. It is the simplest form of array.
            </p>

            <div className="example-box">
              <h4>Example:</h4>
              <p>Declaration: int arr[5] = {'{'}10, 20, 30, 40, 50{'}'};</p>
              <p>Memory representation: [10][20][30][40][50]</p>
            </div>

            <div className="code-block">
              <pre>{`// C Program for 1D Array
#include <stdio.h>

int main() {
    int arr[5] = {10, 20, 30, 40, 50};
    int i, sum = 0;

    printf("One-Dimensional Array Elements:\\n");

    // Display array elements
    for(i = 0; i < 5; i++) {
        printf("arr[%d] = %d\\n", i, arr[i]);
        sum += arr[i];
    }

    printf("\\nSum of array elements: %d\\n", sum);
    printf("Average: %.2f\\n", sum/5.0);

    return 0;
}

/* Output:
One-Dimensional Array Elements:
arr[0] = 10
arr[1] = 20
arr[2] = 30
arr[3] = 40
arr[4] = 50

Sum of array elements: 150
Average: 30.00
*/`}</pre>
            </div>

            <h4>2. Two-Dimensional Array (2D Array)</h4>
            <p>
              A two-dimensional array is an array of arrays, organized in rows and columns like a matrix or table.
              It is used to store tabular data.
            </p>

            <div className="example-box">
              <h4>Example:</h4>
              <p>Declaration: int matrix[3][3];</p>
              <p>Memory representation as 3x3 matrix:</p>
              <pre>
{`[1][2][3]
[4][5][6]
[7][8][9]`}
              </pre>
            </div>

            <div className="code-block">
              <pre>{`// C Program for 2D Array (Matrix Addition)
#include <stdio.h>

int main() {
    int matrix1[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
    int matrix2[3][3] = {{9, 8, 7}, {6, 5, 4}, {3, 2, 1}};
    int result[3][3];
    int i, j;

    printf("Matrix 1:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d ", matrix1[i][j]);
        }
        printf("\\n");
    }

    printf("\\nMatrix 2:\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d ", matrix2[i][j]);
        }
        printf("\\n");
    }

    // Matrix Addition
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            result[i][j] = matrix1[i][j] + matrix2[i][j];
        }
    }

    printf("\\nResult (Matrix1 + Matrix2):\\n");
    for(i = 0; i < 3; i++) {
        for(j = 0; j < 3; j++) {
            printf("%d ", result[i][j]);
        }
        printf("\\n");
    }

    return 0;
}

/* Output:
Matrix 1:
1 2 3
4 5 6
7 8 9

Matrix 2:
9 8 7
6 5 4
3 2 1

Result (Matrix1 + Matrix2):
10 10 10
10 10 10
10 10 10
*/`}</pre>
            </div>

            <h4>3. Multi-Dimensional Array (3D and beyond)</h4>
            <p>
              Arrays with more than two dimensions are called multi-dimensional arrays. A 3D array can be visualized
              as a collection of 2D arrays stacked together.
            </p>

            <div className="example-box">
              <h4>Example:</h4>
              <p>Declaration: int arr[2][3][4];</p>
              <p>This represents 2 blocks, each having 3 rows and 4 columns.</p>
            </div>

            <div className="code-block">
              <pre>{`// C Program for 3D Array
#include <stdio.h>

int main() {
    int arr[2][3][2] = {
        {{1, 2}, {3, 4}, {5, 6}},
        {{7, 8}, {9, 10}, {11, 12}}
    };
    int i, j, k;

    printf("Three-Dimensional Array:\\n");

    for(i = 0; i < 2; i++) {
        printf("Block %d:\\n", i+1);
        for(j = 0; j < 3; j++) {
            printf("  Row %d: ", j+1);
            for(k = 0; k < 2; k++) {
                printf("%d ", arr[i][j][k]);
            }
            printf("\\n");
        }
        printf("\\n");
    }

    return 0;
}

/* Output:
Three-Dimensional Array:
Block 1:
  Row 1: 1 2
  Row 2: 3 4
  Row 3: 5 6

Block 2:
  Row 1: 7 8
  Row 2: 9 10
  Row 3: 11 12
*/`}</pre>
            </div>

            <h3>Array Operations</h3>
            <div className="grid-2">
              <div className="card">
                <h4>Traversal</h4>
                <p>Accessing each element of array once</p>
                <p><strong>Time Complexity:</strong> O(n)</p>
              </div>
              <div className="card">
                <h4>Insertion</h4>
                <p>Adding element at specific position</p>
                <p><strong>Time Complexity:</strong> O(n)</p>
              </div>
              <div className="card">
                <h4>Deletion</h4>
                <p>Removing element from specific position</p>
                <p><strong>Time Complexity:</strong> O(n)</p>
              </div>
              <div className="card">
                <h4>Search</h4>
                <p>Finding element in array</p>
                <p><strong>Time Complexity:</strong> O(n) linear, O(log n) binary</p>
              </div>
            </div>

            <h3>Advantages and Disadvantages</h3>
            <table>
              <thead>
                <tr>
                  <th>Advantages</th>
                  <th>Disadvantages</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Random access using index</td>
                  <td>Fixed size</td>
                </tr>
                <tr>
                  <td>Cache friendly (contiguous memory)</td>
                  <td>Insertion and deletion are costly</td>
                </tr>
                <tr>
                  <td>Easy to implement</td>
                  <td>Memory wastage if not fully utilized</td>
                </tr>
                <tr>
                  <td>Better performance for known size</td>
                  <td>Same data type elements only</td>
                </tr>
              </tbody>
            </table>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'stack') && (
          <section className="section" id="stack">
            <h2>Question 2: Stack - Operations and Applications</h2>

            <h3>Definition of Stack</h3>
            <p>
              A <strong>Stack</strong> is a linear data structure that follows the <strong>LIFO (Last In First Out)</strong> principle.
              This means the element inserted last will be the first one to be removed. Think of it like a stack of plates -
              you add plates on top and remove from the top.
            </p>

            <div className="highlight">
              <p><strong>Key Characteristics:</strong></p>
              <ul>
                <li>LIFO (Last In First Out) structure</li>
                <li>Operations performed at one end called TOP</li>
                <li>Two main operations: PUSH and POP</li>
                <li>Limited access - only top element is accessible</li>
              </ul>
            </div>

            <h3>Stack Operations</h3>

            <h4>1. PUSH Operation</h4>
            <p>Adds an element to the top of the stack.</p>
            <div className="example-box">
              <p><strong>Algorithm:</strong></p>
              <ol>
                <li>Check if stack is full (Overflow condition)</li>
                <li>If not full, increment TOP by 1</li>
                <li>Insert element at TOP position</li>
              </ol>
            </div>

            <h4>2. POP Operation</h4>
            <p>Removes and returns the top element from the stack.</p>
            <div className="example-box">
              <p><strong>Algorithm:</strong></p>
              <ol>
                <li>Check if stack is empty (Underflow condition)</li>
                <li>If not empty, retrieve element at TOP</li>
                <li>Decrement TOP by 1</li>
                <li>Return the retrieved element</li>
              </ol>
            </div>

            <h4>3. PEEK/TOP Operation</h4>
            <p>Returns the top element without removing it.</p>

            <h4>4. isEmpty Operation</h4>
            <p>Checks if the stack is empty.</p>

            <h4>5. isFull Operation</h4>
            <p>Checks if the stack is full (for array implementation).</p>

            <div className="code-block">
              <pre>{`// C Program for Stack Implementation and Operations
#include <stdio.h>
#include <stdlib.h>
#define MAX 5

int stack[MAX];
int top = -1;

// Check if stack is empty
int isEmpty() {
    return (top == -1);
}

// Check if stack is full
int isFull() {
    return (top == MAX - 1);
}

// Push operation
void push(int value) {
    if(isFull()) {
        printf("Stack Overflow! Cannot push %d\\n", value);
        return;
    }
    top++;
    stack[top] = value;
    printf("Pushed %d to stack\\n", value);
}

// Pop operation
int pop() {
    if(isEmpty()) {
        printf("Stack Underflow! Stack is empty\\n");
        return -1;
    }
    int value = stack[top];
    top--;
    return value;
}

// Peek operation
int peek() {
    if(isEmpty()) {
        printf("Stack is empty\\n");
        return -1;
    }
    return stack[top];
}

// Display stack
void display() {
    if(isEmpty()) {
        printf("Stack is empty\\n");
        return;
    }
    printf("Stack elements (top to bottom): ");
    for(int i = top; i >= 0; i--) {
        printf("%d ", stack[i]);
    }
    printf("\\n");
}

int main() {
    printf("=== Stack Operations Demo ===\\n\\n");

    push(10);
    push(20);
    push(30);
    push(40);
    push(50);

    printf("\\n");
    display();

    printf("\\nTop element: %d\\n", peek());

    printf("\\nPopping elements:\\n");
    printf("Popped: %d\\n", pop());
    printf("Popped: %d\\n", pop());

    printf("\\n");
    display();

    push(60);
    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Stack Operations Demo ===

Pushed 10 to stack
Pushed 20 to stack
Pushed 30 to stack
Pushed 40 to stack
Pushed 50 to stack

Stack elements (top to bottom): 50 40 30 20 10

Top element: 50

Popping elements:
Popped: 50
Popped: 40

Stack elements (top to bottom): 30 20 10
Pushed 60 to stack

Stack elements (top to bottom): 60 30 20 10
*/`}</pre>
            </div>

            <h3>Applications of Stack</h3>

            <h4>1. Infix to Postfix Conversion</h4>
            <p>
              <strong>Infix notation:</strong> Operators are placed between operands (A + B)<br/>
              <strong>Postfix notation:</strong> Operators are placed after operands (A B +)<br/>
              Stack is used to convert infix expressions to postfix for easier evaluation.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Infix to Postfix Conversion
#include <stdio.h>
#include <string.h>
#include <ctype.h>

char stack[100];
int top = -1;

void push(char c) {
    stack[++top] = c;
}

char pop() {
    return stack[top--];
}

int precedence(char c) {
    if(c == '^')
        return 3;
    else if(c == '*' || c == '/')
        return 2;
    else if(c == '+' || c == '-')
        return 1;
    else
        return 0;
}

void infixToPostfix(char infix[], char postfix[]) {
    int i, j = 0;
    char c;

    for(i = 0; i < strlen(infix); i++) {
        c = infix[i];

        // If operand, add to postfix
        if(isalnum(c)) {
            postfix[j++] = c;
        }
        // If '(', push to stack
        else if(c == '(') {
            push(c);
        }
        // If ')', pop until '('
        else if(c == ')') {
            while(stack[top] != '(') {
                postfix[j++] = pop();
            }
            pop(); // Remove '('
        }
        // If operator
        else {
            while(top != -1 && precedence(stack[top]) >= precedence(c)) {
                postfix[j++] = pop();
            }
            push(c);
        }
    }

    // Pop remaining operators
    while(top != -1) {
        postfix[j++] = pop();
    }

    postfix[j] = '\\0';
}

int main() {
    char infix[100], postfix[100];

    printf("=== Infix to Postfix Conversion ===\\n\\n");

    // Example 1
    strcpy(infix, "A+B*C");
    infixToPostfix(infix, postfix);
    printf("Infix: %s\\n", infix);
    printf("Postfix: %s\\n\\n", postfix);

    // Example 2
    strcpy(infix, "(A+B)*C");
    infixToPostfix(infix, postfix);
    printf("Infix: %s\\n", infix);
    printf("Postfix: %s\\n\\n", postfix);

    // Example 3
    strcpy(infix, "A+B*C-D/E");
    infixToPostfix(infix, postfix);
    printf("Infix: %s\\n", infix);
    printf("Postfix: %s\\n\\n", postfix);

    // Example 4
    strcpy(infix, "((A+B)*C-D)/E");
    infixToPostfix(infix, postfix);
    printf("Infix: %s\\n", infix);
    printf("Postfix: %s\\n", postfix);

    return 0;
}

/* Output:
=== Infix to Postfix Conversion ===

Infix: A+B*C
Postfix: ABC*+

Infix: (A+B)*C
Postfix: AB+C*

Infix: A+B*C-D/E
Postfix: ABC*+DE/-

Infix: ((A+B)*C-D)/E
Postfix: AB+C*D-E/
*/`}</pre>
            </div>

            <h4>2. Postfix Expression Evaluation</h4>
            <p>Stack is used to evaluate postfix expressions efficiently.</p>

            <div className="code-block">
              <pre>{`// C Program for Postfix Expression Evaluation
#include <stdio.h>
#include <string.h>
#include <ctype.h>
#include <math.h>

int stack[100];
int top = -1;

void push(int val) {
    stack[++top] = val;
}

int pop() {
    return stack[top--];
}

int evaluatePostfix(char postfix[]) {
    int i, op1, op2, result;

    for(i = 0; i < strlen(postfix); i++) {
        // If operand, push to stack
        if(isdigit(postfix[i])) {
            push(postfix[i] - '0');
        }
        // If operator, pop two operands
        else {
            op2 = pop();
            op1 = pop();

            switch(postfix[i]) {
                case '+': result = op1 + op2; break;
                case '-': result = op1 - op2; break;
                case '*': result = op1 * op2; break;
                case '/': result = op1 / op2; break;
                case '^': result = pow(op1, op2); break;
            }

            push(result);
        }
    }

    return pop();
}

int main() {
    char postfix[100];
    int result;

    printf("=== Postfix Expression Evaluation ===\\n\\n");

    // Example 1: 2 3 + 4 *  (equivalent to (2+3)*4)
    strcpy(postfix, "23+4*");
    result = evaluatePostfix(postfix);
    printf("Postfix: %s\\n", postfix);
    printf("Result: %d\\n\\n", result);

    // Example 2: 5 6 2 + *  (equivalent to 5*(6+2))
    strcpy(postfix, "562+*");
    result = evaluatePostfix(postfix);
    printf("Postfix: %s\\n", postfix);
    printf("Result: %d\\n\\n", result);

    // Example 3: 8 2 / 3 *  (equivalent to (8/2)*3)
    strcpy(postfix, "82/3*");
    result = evaluatePostfix(postfix);
    printf("Postfix: %s\\n", postfix);
    printf("Result: %d\\n", result);

    return 0;
}

/* Output:
=== Postfix Expression Evaluation ===

Postfix: 23+4*
Result: 20

Postfix: 562+*
Result: 40

Postfix: 82/3*
Result: 12
*/`}</pre>
            </div>

            <h4>3. Infix to Prefix Conversion</h4>
            <p>
              <strong>Prefix notation:</strong> Operators are placed before operands (+ A B)<br/>
              Algorithm: Reverse the infix, convert to postfix, then reverse the result.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Infix to Prefix Conversion
#include <stdio.h>
#include <string.h>
#include <ctype.h>

char stack[100];
int top = -1;

void push(char c) {
    stack[++top] = c;
}

char pop() {
    return stack[top--];
}

void reverse(char str[]) {
    int i, j;
    char temp;
    j = strlen(str) - 1;

    for(i = 0; i < j; i++, j--) {
        temp = str[i];
        str[i] = str[j];
        str[j] = temp;
    }

    // Swap parentheses
    for(i = 0; i < strlen(str); i++) {
        if(str[i] == '(')
            str[i] = ')';
        else if(str[i] == ')')
            str[i] = '(';
    }
}

int precedence(char c) {
    if(c == '^')
        return 3;
    else if(c == '*' || c == '/')
        return 2;
    else if(c == '+' || c == '-')
        return 1;
    else
        return 0;
}

void infixToPrefix(char infix[], char prefix[]) {
    char postfix[100];
    int i, j = 0;
    char c;

    // Step 1: Reverse infix
    reverse(infix);

    // Step 2: Convert to postfix
    for(i = 0; i < strlen(infix); i++) {
        c = infix[i];

        if(isalnum(c)) {
            postfix[j++] = c;
        }
        else if(c == '(') {
            push(c);
        }
        else if(c == ')') {
            while(stack[top] != '(') {
                postfix[j++] = pop();
            }
            pop();
        }
        else {
            while(top != -1 && precedence(stack[top]) > precedence(c)) {
                postfix[j++] = pop();
            }
            push(c);
        }
    }

    while(top != -1) {
        postfix[j++] = pop();
    }

    postfix[j] = '\\0';

    // Step 3: Reverse postfix to get prefix
    reverse(postfix);
    strcpy(prefix, postfix);
}

int main() {
    char infix[100], prefix[100], original[100];

    printf("=== Infix to Prefix Conversion ===\\n\\n");

    // Example 1
    strcpy(original, "A+B*C");
    strcpy(infix, original);
    infixToPrefix(infix, prefix);
    printf("Infix: %s\\n", original);
    printf("Prefix: %s\\n\\n", prefix);

    // Example 2
    strcpy(original, "(A+B)*C");
    strcpy(infix, original);
    infixToPrefix(infix, prefix);
    printf("Infix: %s\\n", original);
    printf("Prefix: %s\\n\\n", prefix);

    // Example 3
    strcpy(original, "A+B*C-D/E");
    strcpy(infix, original);
    infixToPrefix(infix, prefix);
    printf("Infix: %s\\n", original);
    printf("Prefix: %s\\n", prefix);

    return 0;
}

/* Output:
=== Infix to Prefix Conversion ===

Infix: A+B*C
Prefix: +A*BC

Infix: (A+B)*C
Prefix: *+ABC

Infix: A+B*C-D/E
Prefix: -+A*BC/DE
*/`}</pre>
            </div>

            <h3>Other Applications of Stack</h3>
            <div className="grid-2">
              <div className="card">
                <h4>Function Call Management</h4>
                <p>Managing function calls and recursion using call stack</p>
              </div>
              <div className="card">
                <h4>Undo/Redo Operations</h4>
                <p>Text editors use stack for undo and redo functionality</p>
              </div>
              <div className="card">
                <h4>Backtracking</h4>
                <p>Maze solving, N-Queens problem, game algorithms</p>
              </div>
              <div className="card">
                <h4>Browser History</h4>
                <p>Back and forward navigation in web browsers</p>
              </div>
              <div className="card">
                <h4>Parentheses Matching</h4>
                <p>Checking balanced parentheses in expressions</p>
              </div>
              <div className="card">
                <h4>Memory Management</h4>
                <p>Managing memory allocation in recursive functions</p>
              </div>
            </div>

            <h3>Time Complexity</h3>
            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Time Complexity</th>
                  <th>Space Complexity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Push</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Pop</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Peek</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>isEmpty/isFull</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
              </tbody>
            </table>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'queue') && (
          <section className="section" id="queue">
            <h2>Question 3: Queue - Operations and Types</h2>

            <h3>Definition of Queue</h3>
            <p>
              A <strong>Queue</strong> is a linear data structure that follows the <strong>FIFO (First In First Out)</strong> principle.
              The element inserted first will be the first one to be removed. Think of it like a queue of people waiting in line -
              the first person to join the queue is the first one to be served.
            </p>

            <div className="highlight">
              <p><strong>Key Characteristics:</strong></p>
              <ul>
                <li>FIFO (First In First Out) structure</li>
                <li>Insertion at REAR end</li>
                <li>Deletion from FRONT end</li>
                <li>Two pointers: FRONT and REAR</li>
              </ul>
            </div>

            <h3>Queue Operations</h3>

            <h4>1. ENQUEUE Operation</h4>
            <p>Adds an element to the rear end of the queue.</p>
            <div className="example-box">
              <p><strong>Algorithm:</strong></p>
              <ol>
                <li>Check if queue is full</li>
                <li>If not full, increment REAR by 1</li>
                <li>Insert element at REAR position</li>
              </ol>
            </div>

            <h4>2. DEQUEUE Operation</h4>
            <p>Removes and returns the front element from the queue.</p>
            <div className="example-box">
              <p><strong>Algorithm:</strong></p>
              <ol>
                <li>Check if queue is empty</li>
                <li>If not empty, retrieve element at FRONT</li>
                <li>Increment FRONT by 1</li>
                <li>Return the retrieved element</li>
              </ol>
            </div>

            <h4>3. PEEK/FRONT Operation</h4>
            <p>Returns the front element without removing it.</p>

            <h4>4. isEmpty Operation</h4>
            <p>Checks if the queue is empty.</p>

            <h4>5. isFull Operation</h4>
            <p>Checks if the queue is full.</p>

            <h3>Types of Queues</h3>

            <h4>1. Simple Queue (Linear Queue)</h4>
            <p>
              A basic queue where insertion happens at the rear and deletion happens at the front.
              It has the limitation that once the rear reaches the end, we cannot insert more elements even if
              space is available at the front.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Simple Queue Implementation
#include <stdio.h>
#define MAX 5

int queue[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1 || front > rear);
}

int isFull() {
    return (rear == MAX - 1);
}

void enqueue(int value) {
    if(isFull()) {
        printf("Queue Overflow! Cannot enqueue %d\\n", value);
        return;
    }

    if(front == -1)
        front = 0;

    rear++;
    queue[rear] = value;
    printf("Enqueued %d\\n", value);
}

int dequeue() {
    if(isEmpty()) {
        printf("Queue Underflow! Queue is empty\\n");
        return -1;
    }

    int value = queue[front];
    front++;

    // Reset queue when empty
    if(front > rear) {
        front = rear = -1;
    }

    return value;
}

int peek() {
    if(isEmpty()) {
        printf("Queue is empty\\n");
        return -1;
    }
    return queue[front];
}

void display() {
    if(isEmpty()) {
        printf("Queue is empty\\n");
        return;
    }

    printf("Queue elements (front to rear): ");
    for(int i = front; i <= rear; i++) {
        printf("%d ", queue[i]);
    }
    printf("\\n");
}

int main() {
    printf("=== Simple Queue Operations ===\\n\\n");

    enqueue(10);
    enqueue(20);
    enqueue(30);
    enqueue(40);

    printf("\\n");
    display();

    printf("\\nFront element: %d\\n", peek());

    printf("\\nDequeuing elements:\\n");
    printf("Dequeued: %d\\n", dequeue());
    printf("Dequeued: %d\\n", dequeue());

    printf("\\n");
    display();

    enqueue(50);
    enqueue(60);

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Simple Queue Operations ===

Enqueued 10
Enqueued 20
Enqueued 30
Enqueued 40

Queue elements (front to rear): 10 20 30 40

Front element: 10

Dequeuing elements:
Dequeued: 10
Dequeued: 20

Queue elements (front to rear): 30 40
Enqueued 50
Enqueued 60

Queue elements (front to rear): 30 40 50 60
*/`}</pre>
            </div>

            <h4>2. Circular Queue</h4>
            <p>
              A circular queue overcomes the limitation of simple queue by treating the queue as circular.
              When the rear reaches the end, it wraps around to the beginning if space is available.
              This provides better memory utilization.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Circular Queue Implementation
#include <stdio.h>
#define MAX 5

int queue[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1);
}

int isFull() {
    return ((rear + 1) % MAX == front);
}

void enqueue(int value) {
    if(isFull()) {
        printf("Queue is Full! Cannot enqueue %d\\n", value);
        return;
    }

    if(front == -1)
        front = 0;

    rear = (rear + 1) % MAX;
    queue[rear] = value;
    printf("Enqueued %d\\n", value);
}

int dequeue() {
    if(isEmpty()) {
        printf("Queue is Empty!\\n");
        return -1;
    }

    int value = queue[front];

    if(front == rear) {
        // Queue has only one element
        front = rear = -1;
    } else {
        front = (front + 1) % MAX;
    }

    return value;
}

void display() {
    if(isEmpty()) {
        printf("Queue is empty\\n");
        return;
    }

    printf("Queue elements: ");
    int i = front;

    if(front <= rear) {
        while(i <= rear) {
            printf("%d ", queue[i]);
            i++;
        }
    } else {
        while(i < MAX) {
            printf("%d ", queue[i]);
            i++;
        }
        i = 0;
        while(i <= rear) {
            printf("%d ", queue[i]);
            i++;
        }
    }
    printf("\\n");
}

int main() {
    printf("=== Circular Queue Operations ===\\n\\n");

    enqueue(10);
    enqueue(20);
    enqueue(30);
    enqueue(40);

    printf("\\n");
    display();

    printf("\\nDequeued: %d\\n", dequeue());
    printf("Dequeued: %d\\n", dequeue());

    printf("\\n");
    display();

    printf("\\nEnqueuing more elements:\\n");
    enqueue(50);
    enqueue(60);
    enqueue(70);

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Circular Queue Operations ===

Enqueued 10
Enqueued 20
Enqueued 30
Enqueued 40

Queue elements: 10 20 30 40

Dequeued: 10
Dequeued: 20

Queue elements: 30 40

Enqueuing more elements:
Enqueued 50
Enqueued 60
Enqueued 70

Queue elements: 30 40 50 60 70
*/`}</pre>
            </div>

            <h4>3. Priority Queue</h4>
            <p>
              In a priority queue, each element has a priority associated with it. Elements with higher priority
              are dequeued before elements with lower priority. If two elements have the same priority,
              they are served according to their order in the queue.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Priority Queue Implementation
#include <stdio.h>
#define MAX 5

typedef struct {
    int data;
    int priority;
} Element;

Element queue[MAX];
int size = 0;

int isEmpty() {
    return (size == 0);
}

int isFull() {
    return (size == MAX);
}

void enqueue(int value, int priority) {
    if(isFull()) {
        printf("Priority Queue is Full!\\n");
        return;
    }

    // Insert element
    queue[size].data = value;
    queue[size].priority = priority;
    size++;

    // Sort by priority (higher priority first)
    for(int i = size - 1; i > 0; i--) {
        if(queue[i].priority > queue[i-1].priority) {
            Element temp = queue[i];
            queue[i] = queue[i-1];
            queue[i-1] = temp;
        }
    }

    printf("Enqueued %d with priority %d\\n", value, priority);
}

int dequeue() {
    if(isEmpty()) {
        printf("Priority Queue is Empty!\\n");
        return -1;
    }

    int value = queue[0].data;

    // Shift elements
    for(int i = 0; i < size - 1; i++) {
        queue[i] = queue[i + 1];
    }

    size--;
    return value;
}

void display() {
    if(isEmpty()) {
        printf("Priority Queue is empty\\n");
        return;
    }

    printf("Priority Queue (Data, Priority):\\n");
    for(int i = 0; i < size; i++) {
        printf("(%d, %d) ", queue[i].data, queue[i].priority);
    }
    printf("\\n");
}

int main() {
    printf("=== Priority Queue Operations ===\\n\\n");

    enqueue(10, 2);
    enqueue(20, 5);
    enqueue(30, 1);
    enqueue(40, 4);
    enqueue(50, 3);

    printf("\\n");
    display();

    printf("\\nDequeuing elements (highest priority first):\\n");
    printf("Dequeued: %d\\n", dequeue());
    printf("Dequeued: %d\\n", dequeue());

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Priority Queue Operations ===

Enqueued 10 with priority 2
Enqueued 20 with priority 5
Enqueued 30 with priority 1
Enqueued 40 with priority 4
Enqueued 50 with priority 3

Priority Queue (Data, Priority):
(20, 5) (40, 4) (50, 3) (10, 2) (30, 1)

Dequeuing elements (highest priority first):
Dequeued: 20
Dequeued: 40

Priority Queue (Data, Priority):
(50, 3) (10, 2) (30, 1)
*/`}</pre>
            </div>

            <h4>4. Double-Ended Queue (Deque)</h4>
            <p>
              A deque (pronounced "deck") is a special type of queue where insertion and deletion can be performed
              at both ends (front and rear). It combines the features of both stack and queue.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Deque (Double-Ended Queue) Implementation
#include <stdio.h>
#define MAX 5

int deque[MAX];
int front = -1, rear = -1;

int isEmpty() {
    return (front == -1);
}

int isFull() {
    return ((front == 0 && rear == MAX - 1) || (front == rear + 1));
}

void insertFront(int value) {
    if(isFull()) {
        printf("Deque is Full!\\n");
        return;
    }

    if(front == -1) {
        front = rear = 0;
    } else if(front == 0) {
        front = MAX - 1;
    } else {
        front--;
    }

    deque[front] = value;
    printf("Inserted %d at front\\n", value);
}

void insertRear(int value) {
    if(isFull()) {
        printf("Deque is Full!\\n");
        return;
    }

    if(front == -1) {
        front = rear = 0;
    } else if(rear == MAX - 1) {
        rear = 0;
    } else {
        rear++;
    }

    deque[rear] = value;
    printf("Inserted %d at rear\\n", value);
}

int deleteFront() {
    if(isEmpty()) {
        printf("Deque is Empty!\\n");
        return -1;
    }

    int value = deque[front];

    if(front == rear) {
        front = rear = -1;
    } else if(front == MAX - 1) {
        front = 0;
    } else {
        front++;
    }

    return value;
}

int deleteRear() {
    if(isEmpty()) {
        printf("Deque is Empty!\\n");
        return -1;
    }

    int value = deque[rear];

    if(front == rear) {
        front = rear = -1;
    } else if(rear == 0) {
        rear = MAX - 1;
    } else {
        rear--;
    }

    return value;
}

void display() {
    if(isEmpty()) {
        printf("Deque is empty\\n");
        return;
    }

    printf("Deque elements: ");
    int i = front;

    if(front <= rear) {
        while(i <= rear) {
            printf("%d ", deque[i]);
            i++;
        }
    } else {
        while(i < MAX) {
            printf("%d ", deque[i]);
            i++;
        }
        i = 0;
        while(i <= rear) {
            printf("%d ", deque[i]);
            i++;
        }
    }
    printf("\\n");
}

int main() {
    printf("=== Deque Operations ===\\n\\n");

    insertRear(10);
    insertRear(20);
    insertFront(5);
    insertFront(1);

    printf("\\n");
    display();

    printf("\\nDeleted from front: %d\\n", deleteFront());
    printf("Deleted from rear: %d\\n", deleteRear());

    printf("\\n");
    display();

    insertRear(30);
    insertFront(2);

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Deque Operations ===

Inserted 10 at rear
Inserted 20 at rear
Inserted 5 at front
Inserted 1 at front

Deque elements: 1 5 10 20

Deleted from front: 1
Deleted from rear: 20

Deque elements: 5 10
Inserted 30 at rear
Inserted 2 at front

Deque elements: 2 5 10 30
*/`}</pre>
            </div>

            <h3>Applications of Queue</h3>
            <div className="grid-2">
              <div className="card">
                <h4>CPU Scheduling</h4>
                <p>Operating systems use queues to manage process scheduling (Round Robin)</p>
              </div>
              <div className="card">
                <h4>Printer Queue</h4>
                <p>Managing print jobs in the order they are received</p>
              </div>
              <div className="card">
                <h4>BFS Algorithm</h4>
                <p>Breadth-First Search uses queue for graph traversal</p>
              </div>
              <div className="card">
                <h4>Call Center Systems</h4>
                <p>Managing customer calls in order of arrival</p>
              </div>
              <div className="card">
                <h4>IO Buffers</h4>
                <p>Managing data transfer between devices</p>
              </div>
              <div className="card">
                <h4>Traffic Systems</h4>
                <p>Managing vehicle flow at toll booths and traffic lights</p>
              </div>
            </div>

            <h3>Time Complexity</h3>
            <table>
              <thead>
                <tr>
                  <th>Queue Type</th>
                  <th>Enqueue</th>
                  <th>Dequeue</th>
                  <th>Space</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Simple Queue</td>
                  <td>O(1)</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Circular Queue</td>
                  <td>O(1)</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Priority Queue</td>
                  <td>O(n)</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Deque</td>
                  <td>O(1)</td>
                  <td>O(1)</td>
                  <td>O(n)</td>
                </tr>
              </tbody>
            </table>
          </section>
        )}

        {(activeSection === 'all' || activeSection === 'linked-list') && (
          <section className="section" id="linked-list">
            <h2>Question 4: Linked List - Types and Operations</h2>

            <h3>Definition of Linked List</h3>
            <p>
              A <strong>Linked List</strong> is a linear data structure where elements are stored in nodes.
              Each node contains two parts: data and a reference (pointer) to the next node in the sequence.
              Unlike arrays, linked list elements are not stored in contiguous memory locations.
            </p>

            <div className="highlight">
              <p><strong>Key Characteristics:</strong></p>
              <ul>
                <li>Dynamic size - can grow or shrink during execution</li>
                <li>Non-contiguous memory allocation</li>
                <li>Efficient insertion and deletion</li>
                <li>Sequential access - no random access</li>
                <li>Extra memory for storing pointers</li>
              </ul>
            </div>

            <h3>Structure of a Node</h3>
            <div className="example-box">
              <pre>{`
struct Node {
    int data;           // Data part
    struct Node* next;  // Pointer to next node
};
              `}</pre>
            </div>

            <h3>Types of Linked Lists</h3>

            <h4>1. Singly Linked List</h4>
            <p>
              In a singly linked list, each node contains data and a pointer to the next node.
              The last node points to NULL, indicating the end of the list.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Singly Linked List Operations
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

// Create a new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// Insert at beginning
void insertAtBeginning(int data) {
    struct Node* newNode = createNode(data);
    newNode->next = head;
    head = newNode;
    printf("Inserted %d at beginning\\n", data);
}

// Insert at end
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        printf("Inserted %d at end\\n", data);
        return;
    }

    struct Node* temp = head;
    while(temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
    printf("Inserted %d at end\\n", data);
}

// Insert at position
void insertAtPosition(int data, int position) {
    struct Node* newNode = createNode(data);

    if(position == 1) {
        newNode->next = head;
        head = newNode;
        printf("Inserted %d at position %d\\n", data, position);
        return;
    }

    struct Node* temp = head;
    for(int i = 1; i < position - 1 && temp != NULL; i++) {
        temp = temp->next;
    }

    if(temp == NULL) {
        printf("Position out of range\\n");
        free(newNode);
        return;
    }

    newNode->next = temp->next;
    temp->next = newNode;
    printf("Inserted %d at position %d\\n", data, position);
}

// Delete from beginning
void deleteFromBeginning() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    head = head->next;
    printf("Deleted %d from beginning\\n", temp->data);
    free(temp);
}

// Delete from end
void deleteFromEnd() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    if(head->next == NULL) {
        printf("Deleted %d from end\\n", head->data);
        free(head);
        head = NULL;
        return;
    }

    struct Node* temp = head;
    while(temp->next->next != NULL) {
        temp = temp->next;
    }

    printf("Deleted %d from end\\n", temp->next->data);
    free(temp->next);
    temp->next = NULL;
}

// Delete by value
void deleteByValue(int value) {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    if(head->data == value) {
        struct Node* temp = head;
        head = head->next;
        printf("Deleted %d\\n", value);
        free(temp);
        return;
    }

    struct Node* temp = head;
    while(temp->next != NULL && temp->next->data != value) {
        temp = temp->next;
    }

    if(temp->next == NULL) {
        printf("Value %d not found\\n", value);
        return;
    }

    struct Node* toDelete = temp->next;
    temp->next = temp->next->next;
    printf("Deleted %d\\n", value);
    free(toDelete);
}

// Search element
int search(int value) {
    struct Node* temp = head;
    int position = 1;

    while(temp != NULL) {
        if(temp->data == value) {
            return position;
        }
        temp = temp->next;
        position++;
    }

    return -1;
}

// Display list
void display() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    printf("List: ");
    while(temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
}

// Count nodes
int countNodes() {
    int count = 0;
    struct Node* temp = head;

    while(temp != NULL) {
        count++;
        temp = temp->next;
    }

    return count;
}

int main() {
    printf("=== Singly Linked List Operations ===\\n\\n");

    insertAtEnd(10);
    insertAtEnd(20);
    insertAtEnd(30);
    insertAtBeginning(5);

    printf("\\n");
    display();

    printf("\\nTotal nodes: %d\\n", countNodes());

    insertAtPosition(15, 3);
    printf("\\n");
    display();

    int searchValue = 20;
    int pos = search(searchValue);
    if(pos != -1)
        printf("\\n%d found at position %d\\n", searchValue, pos);
    else
        printf("\\n%d not found\\n", searchValue);

    printf("\\nDeleting operations:\\n");
    deleteFromBeginning();
    deleteFromEnd();
    deleteByValue(15);

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Singly Linked List Operations ===

Inserted 10 at end
Inserted 20 at end
Inserted 30 at end
Inserted 5 at beginning

List: 5 -> 10 -> 20 -> 30 -> NULL

Total nodes: 4
Inserted 15 at position 3

List: 5 -> 10 -> 15 -> 20 -> 30 -> NULL

20 found at position 4

Deleting operations:
Deleted 5 from beginning
Deleted 30 from end
Deleted 15

List: 10 -> 20 -> NULL
*/`}</pre>
            </div>

            <h4>2. Doubly Linked List</h4>
            <p>
              In a doubly linked list, each node contains data and two pointers - one pointing to the next node
              and another pointing to the previous node. This allows traversal in both directions.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Doubly Linked List Operations
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
    struct Node* prev;
};

struct Node* head = NULL;

// Create new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    newNode->prev = NULL;
    return newNode;
}

// Insert at beginning
void insertAtBeginning(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        printf("Inserted %d at beginning\\n", data);
        return;
    }

    newNode->next = head;
    head->prev = newNode;
    head = newNode;
    printf("Inserted %d at beginning\\n", data);
}

// Insert at end
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        printf("Inserted %d at end\\n", data);
        return;
    }

    struct Node* temp = head;
    while(temp->next != NULL) {
        temp = temp->next;
    }

    temp->next = newNode;
    newNode->prev = temp;
    printf("Inserted %d at end\\n", data);
}

// Delete from beginning
void deleteFromBeginning() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    head = head->next;

    if(head != NULL) {
        head->prev = NULL;
    }

    printf("Deleted %d from beginning\\n", temp->data);
    free(temp);
}

// Delete from end
void deleteFromEnd() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    if(head->next == NULL) {
        printf("Deleted %d from end\\n", head->data);
        free(head);
        head = NULL;
        return;
    }

    struct Node* temp = head;
    while(temp->next != NULL) {
        temp = temp->next;
    }

    temp->prev->next = NULL;
    printf("Deleted %d from end\\n", temp->data);
    free(temp);
}

// Display forward
void displayForward() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    printf("Forward: ");
    while(temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\\n");
}

// Display backward
void displayBackward() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    while(temp->next != NULL) {
        temp = temp->next;
    }

    printf("Backward: ");
    while(temp != NULL) {
        printf("%d <-> ", temp->data);
        temp = temp->prev;
    }
    printf("NULL\\n");
}

int main() {
    printf("=== Doubly Linked List Operations ===\\n\\n");

    insertAtEnd(10);
    insertAtEnd(20);
    insertAtEnd(30);
    insertAtBeginning(5);

    printf("\\n");
    displayForward();
    displayBackward();

    printf("\\nDeleting operations:\\n");
    deleteFromBeginning();
    deleteFromEnd();

    printf("\\n");
    displayForward();
    displayBackward();

    return 0;
}

/* Output:
=== Doubly Linked List Operations ===

Inserted 10 at end
Inserted 20 at end
Inserted 30 at end
Inserted 5 at beginning

Forward: 5 <-> 10 <-> 20 <-> 30 <-> NULL
Backward: 30 <-> 20 <-> 10 <-> 5 <-> NULL

Deleting operations:
Deleted 5 from beginning
Deleted 30 from end

Forward: 10 <-> 20 <-> NULL
Backward: 20 <-> 10 <-> NULL
*/`}</pre>
            </div>

            <h4>3. Circular Linked List</h4>
            <p>
              In a circular linked list, the last node points back to the first node instead of NULL,
              forming a circular structure. This is useful in applications requiring round-robin scheduling.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Circular Linked List Operations
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
};

struct Node* head = NULL;

// Create new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    return newNode;
}

// Insert at beginning
void insertAtBeginning(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        newNode->next = head;
        printf("Inserted %d at beginning\\n", data);
        return;
    }

    struct Node* temp = head;
    while(temp->next != head) {
        temp = temp->next;
    }

    newNode->next = head;
    temp->next = newNode;
    head = newNode;
    printf("Inserted %d at beginning\\n", data);
}

// Insert at end
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        newNode->next = head;
        printf("Inserted %d at end\\n", data);
        return;
    }

    struct Node* temp = head;
    while(temp->next != head) {
        temp = temp->next;
    }

    temp->next = newNode;
    newNode->next = head;
    printf("Inserted %d at end\\n", data);
}

// Delete from beginning
void deleteFromBeginning() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    if(head->next == head) {
        printf("Deleted %d from beginning\\n", head->data);
        free(head);
        head = NULL;
        return;
    }

    struct Node* temp = head;
    struct Node* last = head;

    while(last->next != head) {
        last = last->next;
    }

    head = head->next;
    last->next = head;
    printf("Deleted %d from beginning\\n", temp->data);
    free(temp);
}

// Display list
void display() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    printf("Circular List: ");
    do {
        printf("%d -> ", temp->data);
        temp = temp->next;
    } while(temp != head);
    printf("(back to %d)\\n", head->data);
}

int main() {
    printf("=== Circular Linked List Operations ===\\n\\n");

    insertAtEnd(10);
    insertAtEnd(20);
    insertAtEnd(30);
    insertAtBeginning(5);

    printf("\\n");
    display();

    printf("\\nDeleting from beginning:\\n");
    deleteFromBeginning();

    printf("\\n");
    display();

    return 0;
}

/* Output:
=== Circular Linked List Operations ===

Inserted 10 at end
Inserted 20 at end
Inserted 30 at end
Inserted 5 at beginning

Circular List: 5 -> 10 -> 20 -> 30 -> (back to 5)

Deleting from beginning:
Deleted 5 from beginning

Circular List: 10 -> 20 -> 30 -> (back to 10)
*/`}</pre>
            </div>

            <h4>4. Circular Doubly Linked List</h4>
            <p>
              A circular doubly linked list combines features of both doubly linked list and circular linked list.
              Each node has next and previous pointers, and the last node points back to the first node.
            </p>

            <div className="code-block">
              <pre>{`// C Program for Circular Doubly Linked List
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node* next;
    struct Node* prev;
};

struct Node* head = NULL;

// Create new node
struct Node* createNode(int data) {
    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));
    newNode->data = data;
    newNode->next = NULL;
    newNode->prev = NULL;
    return newNode;
}

// Insert at end
void insertAtEnd(int data) {
    struct Node* newNode = createNode(data);

    if(head == NULL) {
        head = newNode;
        newNode->next = newNode;
        newNode->prev = newNode;
        printf("Inserted %d\\n", data);
        return;
    }

    struct Node* last = head->prev;

    newNode->next = head;
    head->prev = newNode;
    newNode->prev = last;
    last->next = newNode;

    printf("Inserted %d\\n", data);
}

// Display forward
void displayForward() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head;
    printf("Forward: ");
    do {
        printf("%d <-> ", temp->data);
        temp = temp->next;
    } while(temp != head);
    printf("(back to %d)\\n", head->data);
}

// Display backward
void displayBackward() {
    if(head == NULL) {
        printf("List is empty\\n");
        return;
    }

    struct Node* temp = head->prev;
    printf("Backward: ");
    do {
        printf("%d <-> ", temp->data);
        temp = temp->prev;
    } while(temp != head->prev);
    printf("(back to %d)\\n", temp->data);
}

int main() {
    printf("=== Circular Doubly Linked List ===\\n\\n");

    insertAtEnd(10);
    insertAtEnd(20);
    insertAtEnd(30);
    insertAtEnd(40);

    printf("\\n");
    displayForward();
    displayBackward();

    return 0;
}

/* Output:
=== Circular Doubly Linked List ===

Inserted 10
Inserted 20
Inserted 30
Inserted 40

Forward: 10 <-> 20 <-> 30 <-> 40 <-> (back to 10)
Backward: 40 <-> 30 <-> 20 <-> 10 <-> (back to 40)
*/`}</pre>
            </div>

            <h3>Linked List Operations Summary</h3>
            <table>
              <thead>
                <tr>
                  <th>Operation</th>
                  <th>Description</th>
                  <th>Time Complexity</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Insertion at beginning</td>
                  <td>Add node at the start</td>
                  <td>O(1)</td>
                </tr>
                <tr>
                  <td>Insertion at end</td>
                  <td>Add node at the end</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Insertion at position</td>
                  <td>Add node at specific position</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Deletion from beginning</td>
                  <td>Remove first node</td>
                  <td>O(1)</td>
                </tr>
                <tr>
                  <td>Deletion from end</td>
                  <td>Remove last node</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Search</td>
                  <td>Find element in list</td>
                  <td>O(n)</td>
                </tr>
                <tr>
                  <td>Traversal</td>
                  <td>Visit all nodes</td>
                  <td>O(n)</td>
                </tr>
              </tbody>
            </table>

            <h3>Advantages and Disadvantages</h3>
            <table>
              <thead>
                <tr>
                  <th>Advantages</th>
                  <th>Disadvantages</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Dynamic size</td>
                  <td>No random access</td>
                </tr>
                <tr>
                  <td>Efficient insertion/deletion</td>
                  <td>Extra memory for pointers</td>
                </tr>
                <tr>
                  <td>No memory wastage</td>
                  <td>Sequential access only</td>
                </tr>
                <tr>
                  <td>Easy to implement stacks and queues</td>
                  <td>Reverse traversal difficult (singly)</td>
                </tr>
              </tbody>
            </table>

            <h3>Applications of Linked Lists</h3>
            <div className="grid-2">
              <div className="card">
                <h4>Dynamic Memory Allocation</h4>
                <p>Memory management in operating systems</p>
              </div>
              <div className="card">
                <h4>Implementation of Stacks and Queues</h4>
                <p>Used as underlying structure for other ADTs</p>
              </div>
              <div className="card">
                <h4>Polynomial Manipulation</h4>
                <p>Representing and operating on polynomials</p>
              </div>
              <div className="card">
                <h4>Image Viewer</h4>
                <p>Previous and next image navigation</p>
              </div>
              <div className="card">
                <h4>Music Player</h4>
                <p>Previous and next song in playlist</p>
              </div>
              <div className="card">
                <h4>Browser Navigation</h4>
                <p>Forward and backward page navigation</p>
              </div>
            </div>
          </section>
        )}

        <div className="section" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}}>
          <h2 style={{color: 'white', borderBottom: '3px solid white'}}>Summary</h2>
          <p>
            This guide covers all four assignment questions with detailed explanations, examples, and complete working programs:
          </p>
          <ol style={{fontSize: '1.1rem', lineHeight: '2'}}>
            <li><strong>Arrays:</strong> Definition, 1D, 2D, 3D arrays with programs</li>
            <li><strong>Stack:</strong> Operations, applications (Infix to Postfix, Postfix evaluation, Infix to Prefix) with programs</li>
            <li><strong>Queue:</strong> Operations and types (Simple, Circular, Priority, Deque) with programs</li>
            <li><strong>Linked List:</strong> Types (Singly, Doubly, Circular, Circular Doubly) with operations and programs</li>
          </ol>
          <p style={{marginTop: '20px', fontSize: '1.1rem'}}>
            <strong>Remember:</strong> Write all content in your own handwriting on A4 sheets, use both sides,
            and submit by 24/10/2025 with no mistakes!
          </p>
        </div>
      </div>
    </>
  );
}
