---
title: TS合集
description: 原型继承, this 关键字的绑定, 事件循环与任务队列, Promise 和 async/await, 函数式编程, 模块化机制, 内存管理以及性能调优技巧
keywords: [原型继承, this 关键字的绑定, 事件循环与任务队列, Promise 和 async/await, 函数式编程, 模块化机制, 内存管理以及性能调优技巧]
---

## TypeScript 合集
::: tip 主要考察点
原型继承、this 关键字的绑定、事件循环与任务队列、Promise 和 async/await、函数式编程、模块化机制、内存管理以及性能调优技巧。
:::

### TypeScript 有哪些常用类型 ?
#### 基础类型
::: details 查看详细
- `string`：表示字符串。例如：`let name: string = "John"`
- `number`：表示数字数据，包括整数和浮点数。例如：`let age: number = 30`
- `boolean`：表示布尔值，只有 true 和 false 两种取值。例如：`let isActive: boolean = true`
- `null`：表示空值，通常与 `undefined` 一起使用
- `undefined`：表示未定义的值
- `symbol`：表示独一无二的值，主要用于对象属性的唯一标识。例如：`let sym: symbol = Symbol()`
- `bigint`：表示任意精度的整数。例如 `12345678901234567890123456`
- 数组 `[]`
- 元组 `Tuple`
:::
#### 复杂类型
::: details array 数组
表示元素类型固定的列表。
```typescript
// 1、在元素类型后面接上[]，表示由此类型元素组成的一个数组
let numbers: number[] = [1, 2, 3];
// 2、使用数组泛型，Array<元素类型>
let numbers: Array<number> = [1, 2, 3];
```
:::
::: details tuple 元组
表示已知数量和类型的数组。
```typescript
let x: [string, number] = ["hello", 10]; // [!code highlight]

// 当访问一个已知索引的元素，会得到正确的类型：
console.log(x[0].substr(1)); // OK
console.log(x[1].substr(1)); // Error, 'number' does not have 'substr'

// Typescript 2.7 以后 Tuple 的定义已经变成了有限制长度的数组了 // [!code highlight]
// Typescript 2.7 之前 当访问一个越界的元素，会使用联合类型替代 // [!code highlight]
x[3] = 'world'; // OK, 字符串可以赋值给(string | number)类型
console.log(x[5].toString()); // OK, 'string' 和 'number' 都有 toString
x[6] = true; // Error, 布尔不是(string | number)类型
```
:::
::: details enum 枚举
enum 类型是对 JavaScript 标准数据类型的一个补充。 像 C# 等其它语言一样，使用枚举类型可以为一组数值赋予友好的名字。
::: code-group
```typescript [基本用法]
enum Color {
  Red,
  Green,
  Blue
}
let c: Color = Color.Red;  // c => 0 默认情况下，从 0 开始为元素编号。 // [!code highlight]
```
```typescript [成员赋值]
// 1、手动的指定成员的数值
enum Color {Red = 1, Green, Blue}
let c: Color = Color.Green;

// 2、全部都采用手动赋值
enum Color {Red = 1, Green = 2, Blue = 4}
let c: Color = Color.Green;
```
:::
::: details object
表示非原始类型的值，例如对象、数组等。
```typescript
let person: { name: string; age: number } = { name: "John", age: 30 };
```
:::
#### 特殊类型
::: details any
表示任意类型，允许任何类型的值。通常用于处理动态内容或逐步迁移到 TypeScript 的项目。
```typescript
let anything: any = "hello";
anything = 10;
```
:::
::: details unknown
表示未知类型，与 `any` 类似，但更安全，必须在使用之前进行类型检查。
```typescript
let notSure: unknown = 4;
if (typeof notSure === "number") {
  let sure: number = notSure;
}
```
:::
::: details never
表示不会发生的值，通常用于标识函数从不会返回（如抛出异常）或永远不会有结果的情况。
```typescript
function error(message: string): never {
  throw new Error(message);
}
```
:::
::: details void
表示没有返回值的函数。
```typescript
function warnUser(): void {
  console.log("This is a warning message");
}
```
:::
#### 高级类型和类型操作
::: details 代码示例
::: code-group
```typescript [联合、交叉类型]
let id: string | number;
let person: Person & Serializable;
```
```typescript [type 类型别名]
// 用于为类型创建别名
type Point = { x: number; y: number; };
```
```typescript [interface 接口]
interface Person {
  name: string;
  age: number;
}
let john: Person = { name: "John", age: 30 };
```
:::

### 什么是 TypeScript 的对象类型 ? 怎么定义对象类型 ?
#### 含义
在 TypeScript 中，对象类型用于描述非原始类型的值，比如具有特定结构的对象、数组和函数等。
#### 定义对象类型
::: details 匿名对象
可以直接用类 JavaScript 的语法定义对象属性。
```typescript
function greet(person: { name: string; age: number }) {
  return "Hello " + person.name;
}
```
该函数接受包含属性 `name`（必须是 `string`）和 `age`（必须是 `number`）的对象。
:::
::: details 类型别名
通过 type 关键字来创建，它为一个特定的对象类型创建了一个新名称。
```typescript
type Person = {
  name: string;
  age: number;
};

function greet(person: Person) {
  return "Hello " + person.name;
}
```
类型别名适用于复杂的类型组合，如联合类型、交叉类型或条件类型。
:::
::: details 接口
通过 `interface` 关键字定义。
::: code-group
```typescript [基本用法]
interface Person {
  name: string;
  age: number;
}

function greet(person: Person) {
  return "Hello " + person.name;
}
```
```typescript [接口继承]
interface Employee extends Person {
  employeeId: number;
}

let jane: Employee = {
  name: "Jane",
  age: 25,
  employeeId: 1234
};
```
```typescript [描述函数类型]
interface SearchFunc {
  (source: string, subString: string): boolean;
}

let mySearch: SearchFunc;
mySearch = function(source: string, subString: string) {
  return source.search(subString) !== -1;
};
```
:::
#### 其他实用特性
::: details 属性修饰符
对象类型中的每个属性都可以指定一些内容：类型、属性是否可选、属性是否可以写入。
::: code-group
```typescript [可选属性.js]
interface Person {
  name: string;
  age?: number;  // age 是可选的  // [!code highlight]
}

let john: Person = {
  name: "John"
};
```
```typescript [只读属性]
interface Point {
  readonly x: number; // [!code highlight]
  readonly y: number; // [!code highlight]
}

let p1: Point = { x: 10, y: 20 };  // [!code error]
// p1.x = 5; // 错误，x 是只读属性
```
```typescript [索引签名]
// 有时你无法提前知道对象属性的所有名称（key），但你可以明确 key 的类型，就可以使用索引签名。
// 索引签名允许对象具有未知数量的属性
interface StringArray {
  [index: number]: string;
}

let myArray: StringArray = ["Bob", "Fred"];
let first: string = myArray[0];  // Bob
```
:::
::: details 类型扩展
::: code-group
```typescript [继承]
interface Colorful {
  color: string;
}
 
interface Circle {
  radius: number;
}

// 接口是支持继承的，便于扩展对象类型，而且支持多继承
interface ColorfulCircle extends Colorful, Circle {} // [!code highlight]
 
const cc: ColorfulCircle = {
  color: "red",
  radius: 42,
};
```
```typescript [交叉类型]
interface Colorful {
  color: string;
}

interface Circle {
  radius: number;
}

type ColorfulCircle = Colorful & Circle; // 交叉类型是使用 & 运算符定义的 // [!code highlight]
// ColorfulCircle => { color: string; radius: number; };
```
:::
::: details 泛型对象类型
TypeScript 还支持泛型对象类型，通过泛型，可以编写能够适用于多种类型的函数、类和接口，而无需在编写代码时指定具体的类型，能够使代码更具通用性和复用性。

常见的使用场景包括泛型接口、泛型类、泛型函数、泛型约束等。
::: code-group
```typescript [泛型接口]
// 泛型接口允许定义可以适用于多种类型的接口。
// Array<T> 类型就是一个 TypeScript 内置的泛型接口。
interface Container<T> {
  value: T;
}

let stringContainer: Container<string> = { value: "Hello, TypeScript" };
let numberContainer: Container<number> = { value: 42 };
```
```typescript [泛型类]
// 泛型类与泛型接口类似，允许定义可以操作多种类型数据的类。
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }
}

let stringStack = new Stack<string>();
stringStack.push("Hello");
console.log(stringStack.pop()); // "Hello"

let numberStack = new Stack<number>();
numberStack.push(42);
console.log(numberStack.pop()); // 42
```
```typescript [泛型函数]
// 可以灵活地定义函数的参数和返回值类型。
// 实际开发中对 axios 二次封装时可以用到。
function identity<T>(arg: T): T {
  return arg;
}

let output1 = identity<string>("myString");
let output2 = identity<number>(100);
```
```typescript [泛型约束]
// 有时希望泛型类型满足某些条件，这时候可以使用泛型约束。
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength("Hello"); // 输出: 5
logLength([1, 2, 3]); // 输出: 3
logLength(42); // 错误: number 没有 length 属性 // [!code error]
```
:::

### 什么是 TypeScript 的类型别名 ? 怎么定义类型别名 ?
::: details 类型别名（Type Alias）
- 是 TypeScript 中用来给某种特定类型创建一个新的名字的功能。
- 主要用于简化或提高代码的可读性，特别是在处理复杂类型时。
- 定义类型别名使用 `type` 关键字。
```typescript
type Name = string; // 为 string 类型创建一个别名叫 Name
type Point = {      // 为对象类型创建一个别名叫 Point
  x: number;
  y: number;
};
type ID = number | string; // 为联合类型创建一个别名叫 ID
```
:::
#### 补充
::: details 类型别名的复杂性
类型别名可以用于复杂类型组合，比如联合类型和交叉类型。
```typescript
type Animal = {
  name: string;
  age: number;
};

type Cat = Animal & {  // 交叉类型
  meow: () => void;
};

type ID = string | number;  // 联合类型
```
:::
::: details 泛型中的类型别名
类型别名同样可以与泛型一起使用，使其更加灵活和具有表达力。
```typescript
type Response<T> = {
  code: number;
  data: T;
  message: string;
};

const userResponse: Response<{ name: string; age: number }> = {
  code: 200,
  data: { name: "John", age: 30 },
  message: "Success"
};
```
:::
::: details 与接口的对比
类型别名和接口（Interface）在某些情况下是可以互换使用的，但它们也有区别。

比如，接口可以被扩展，而类型别名通常更能适应复杂类型和联合类型。
::: code-group
```typescript [接口扩展]
interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  employeeId: number;
}
```
```typescript [类型别名扩展]
type Person = {
  name: string;
  age: number;
};

type Employee = Person & {
  employeeId: number;
};
```
:::
::: details 局限性
类型别名虽然方便，但在一些情况下不如接口灵活。比如，接口可以进行声明合并，而类型别名不行。
::: code-group
```typescript [接口声明合并]
interface Person {
  name: string;
}
interface Person {
  age: number;
}
// 结果：{ name: string, age: number }
```
```typescript [类型别名不能声明合并]
type Person = {
  name: string;
};

type Person = {
  age: number;
}; // 错误：标识符重复
```
:::

### 什么是 TypeScript 的接口 ? 怎么定义接口 ?
::: details 接口（Interface）
**含义：** 接口（Interface）是 TypeScript 中用于定义对象结构的工具。

它允许描述对象的形状，比如对象有哪些属性以及属性的类型。

这有助于在代码中提高类型检查的精确度，让代码更为严谨。

简单来说，接口就是一种声明，但不会在编译后生成任何代码。

**定义接口：** 使用 `interface` 关键字来声明接口，然后在大括号 `{}` 内描述属性和类型。
```typescript
interface Person {
  name: string;
  age: number;
  greet: () => void;
}
```
在这个例子中，定义了一个名为 `Person` 的接口，它有三个属性：`name` 和 `age` 是字符串和数字类型，`greet` 是一个没有参数且返回值为 `void` 的函数。
:::
#### 补充
::: details 接口的可选属性
有时候，某个属性可能并不是必须的。可以使用问号 `?` 来标记该属性为可选属性。
```typescript
interface Person {
  name: string;
  age?: number;  // 可选属性，可能存在也可能不存在
  greet: () => void;
}
```
:::
::: details 只读属性
如果你希望某些属性在对象创建后不可更改，可以使用 `readonly` 修饰符。
```typescript
interface Person {
  readonly id: number;  // 只读属性 // [!code highlight]
  name: string;
  greet: () => void;
}
```
若做为变量使用的话用 `const`，若做为属性则使用 `readonly`。
:::
::: details 混合类型
接口不仅可以描述对象的属性，也可以描述函数的类型。
```typescript
interface Counter {
  (start: number): string;  // 描述作为函数的类型
  interval: number;  // 描述作为对象的属性
  reset(): void;  // 描述作为对象的函数
}
```
:::
::: details 继承接口
接口之间可以互相继承，继承可以在大型系统中复用代码。
```typescript
interface Named {
  name: string;
}

interface Person extends Named {
  age: number;
  greet: () => void;
}
```
:::
::: details 接口 vs 类型别名
接口和类型别名（`type`）在很多情况下可以互换使用，但接口更适合用于定义对象结构，而类型别名更灵活，甚至可以表示一个联合类型（Union Types）或交叉类型（Intersection Types）。
```typescript
type StringOrNumber = string | number;  // 联合类型
type PersonWithAddress = Person & { address: string };  // 交叉类型
```
:::

### TypeScript 的类型别名和接口有什么区别 ?
::: details 用途不同
- 类型别名（Type Aliases）可以用于定义原始类型、联合类型、元组以及复杂对象等各种类型。
- 接口（Interfaces）则主要用于定义对象类型。
:::
::: details 扩展方式不同
- 接口可以通过 `extends` 关键字进行扩展。
- 类型别名则需要使用交叉类型 `&` 来进行组合。
:::
::: details 合并机制不同
- 接口支持声明合并，即可以多次声明同一个接口名称，它们会自动合并。
- 类型别名不支持这一点，重复声明同名的别名会导致编译错误。
:::
#### 补充
::: details 定义基本类型和联合类型
类型别名可以定义简单的类型别名以及联合类型，这是接口所不能直接实现的。
```typescript
type Primitive = string | number;
type PersonTuple = [string, number];
```
:::
::: details 接口的声明合并
接口的声明合并特性在大型项目中非常有用，特别是当你使用第三方库且需要为其添加额外的属性时。
```typescript
interface User {
  name: string;
}

// Later, in another location:
interface User {
  age: number;
}

// Resulting type: { name: string; age: number; }
```
:::
::: details 继承和交叉类型
接口通过 `extends` 进行继承，而类型别名使用交叉类型 `&` 来实现组合。
```typescript
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

type Animal2 = { name: string };
type Dog2 = Animal2 & { breed: string };
```
:::
::: details 函数与类的类型
类型别名可以用于定义函数类型和类类型，接口也可以做到这一点，但类型别名更简洁。
```typescript
type Log = (message: string) => void;

interface Log2 {
  (message: string): void;
}
```
:::

### TypeScript 中如何定义和导入模块 ?
::: details 定义模块
可以将变量、函数、类以及接口等导出，使用 `export` 关键字。
```typescript
// myModule.ts
export const myVariable = 42;

export function myFunction() {
  console.log('Hello, TypeScript!');
}

export class MyClass {
  greet() {
    console.log('Greetings!');
  }
}
```
:::
::: details 导入模块
可以使用 `import` 关键字来导入一个模块中的内容。
```typescript
// main.ts
import { myVariable, myFunction, MyClass } from './myModule';

console.log(myVariable);  // 输出：42
myFunction();  // 输出：Hello, TypeScript!
const myClassInstance = new MyClass();
myClassInstance.greet();  // 输出：Greetings!
```
:::
#### 补充
::: details 默认导出
除了命名导出之外，TypeScript 还支持默认导出。使用 `export default` 导出某一内容，不需要大括号直接导入。
```typescript
// defaultModule.ts
export default function defaultFunction() {
  console.log('This is the default function');
}

// main.ts
import defaultFunction from './defaultModule';

defaultFunction();  // 输出：This is the default function
```
:::
::: details 命名空间
命名空间（以前被称为内部模块）提供了另一种将相关代码分组的方法，可以使用 `namespace` 关键字。虽然现在使用较少了，因为 ES6 的模块更为普及，但在某些场景下仍有用处。
```typescript
namespace Validation {
  export function validateString(s: string): boolean {
    return s.length > 0;
  }
}

// main.ts
let isValid = Validation.validateString('test');
console.log(isValid);  // 输出：true
```
:::
::: details 类型导入导出
在 TypeScript 中，不仅可以导入导出具体的实现，还可以导入导出类型声明。这对于类型安全非常有帮助。
```typescript
// types.ts
export type User = {
  name: string;
  age: number;
};

// main.ts
import { User } from './types';

let user: User = { name: 'Alice', age: 30 };
console.log(user);
```
:::

### TypeScript 的类有哪些成员可见性 ?
- `public`: 默认的修饰符，表示类成员可以在任何地方访问，没有限制。
- `private`: 表示类成员只能在声明它的类内部访问，不能在类的实例以及子类中访问。
- `protected`: 表示类成员可以在声明它的类及其子类中访问，但不能在类的实例中访问。
#### 补充
::: details public
默认情况下，所有的类成员都是 `public`。这意味着你不写任何修饰符的时候，成员就是 `public` 的。它们可以在类的外部被访问和修改。
```typescript
class Person {
  public name: string;
  constructor(name: string) {
    this.name = name;
  }
}

let john = new Person("John");
console.log(john.name); // 输出 "John"
```
:::
::: details private
使用 `private` 修饰符，类成员只能在声明它的类内部访问。这在需要隐藏类的内部实现细节时非常有用。
```typescript
class Person {
  private age: number;
  constructor(age: number) {
    this.age = age;
  }

  getAge() {
    return this.age;
  }
}

let john = new Person(30);
console.log(john.age); // 错误: 属性“age”是私有的
console.log(john.getAge()); // 正确: 输出 30
```
:::
::: details protected
使用 `protected` 修饰符，类成员可以在声明它的类及其子类中访问，但不能在类的实例中访问。这在需要保护某些成员，但又允许子类访问时很有用。
```typescript
class Person {
  protected age: number;
  constructor(age: number) {
    this.age = age;
  }
}

class Employee extends Person {
  constructor(age: number) {
    super(age);
  }

  getAge() {
    return this.age;
  }
}

let john = new Employee(30);
console.log(john.age); // 错误: 属性“age”受保护
console.log(john.getAge()); // 正确: 输出 30
```
还有一个特别的标记是 `readonly`，其作用是使类成员只能在声明时或在构造函数中赋值，随后变为只读。它可以与 `public`、`private` 或 `protected` 一起使用。
```typescript
class Person {
  public readonly name: string;
  constructor(name: string) {
    this.name = name;
  }
    
  setName(newName: string) {
    // 错误: 无法为只读属性赋值
    this.name = newName;
  }
}

let john = new Person("John");
// 错误: 无法为只读属性赋值
john.name = "Jack";
```
:::

### TypeScript 的关键字 static 有什么作用 ?
::: details `static` 关键字在 TypeScript 中用于定义类的静态成员。
- 静态成员属于类本身，而不是类的实例。
- 你可以在不创建类的实例的情况下，直接通过类名来访问静态成员。
- 这对需要共享数据或方法，而不依赖于特定对象实例的场景尤为有用。
:::
#### 补充
::: details 类和实例成员的区别
- 实例成员需要通过类的实例来访问和使用。每个实例都有自己独立的一份实例成员数据。
- 静态成员直接属于类本身，无需创建类的实例。例如，如果你有一个静态方法 ClassName.staticMethod()，你可以直接用类名来调用它，不需要实例化这个类。
:::
::: details 静态成员的初始化
静态成员可以在类内部直接用 `static` 关键字进行初始化，语法上和实例成员类似。
```typescript
class Example {
  static staticVariable: number = 42;
    
  static staticMethod() {
    return "Hello from static method!";
  }
}

console.log(Example.staticVariable); // 42
console.log(Example.staticMethod()); // "Hello from static method!"
```
:::
::: details 实际应用场景
- **工具类**：静态方法通常用于工具类（utility classes），比如数学计算类、时间处理类等。
- **全局状态**：某些场景下需要在应用中维护某些全局状态，静态成员可以很方便地实现这一点。
:::
::: details 继承中的静态成员
- 静态成员也会被子类继承。如果子类需要访问父类的静态成员，可以直接使用子类的类名或者父类的类名。
- 子类也可以重写静态成员。
```typescript
class Parent {
  static greet() {
    return "Hello from Parent";
  }
}

class Child extends Parent {
  static greet() {
    return "Hello from Child";
  }
}

console.log(Parent.greet()); // "Hello from Parent"
console.log(Child.greet()); // "Hello from Child"
```
:::
::: details 注意事项
静态成员和实例成员之间没有任何关系，即使它们的名字相同。访问静态成员时不要使用 `this` 关键字，因为 `this` 关键字指向类的实例。
:::

### TypeScript 类的 readonly 修饰符有什么作用 ?
::: details 作用
- TypeScript 的 readonly 修饰符用于确保类的属性在初始化之后不可修改。
- 它能够在编译期间捕捉到对只读属性的修改，从而增强代码的稳定性和可维护性。
:::
#### 补充
::: details 基本用法
在 TypeScript 中，可以使用 `readonly` 修饰符来声明一个类的属性为只读，这样的属性一旦在构造函数中初始化之后，就不能再被修改了。
```typescript
class Person {
  readonly name: string;  // [!code highlight]

  constructor(name: string) {
    this.name = name;
  }
}

const person = new Person("Alice");
// 尝试修改报错
person.name = "Bob"; // Error: Cannot assign to 'name' because it is a read-only property. // [!code error]
```
:::
::: details 接口和类型别名
```typescript
interface Car {
  readonly brand: string;
}

const myCar: Car = { brand: "Toyota" };
myCar.brand = "Honda"; // Error: Cannot assign to 'brand' because it is a read-only property. // [!code error]]
```
如果需要定义一个类或者接口，其中有某些属性在对象创建后可以被重新赋值，而有些属性则永远不能被修改，这时 `readonly` 就会非常实用。它可以确保对象在整个生命周期中维持其不可变的部分不被改变，从而避免意外错误。
:::
::: details const 与 readonly
`const` 用于变量不可以重新赋值，而 `readonly` 用于属性不可以被修改。例如，`const` 只是对引用的限制，但是它引用的对象的属性依然可以修改。
```typescript
const arr: number[] = [1, 2, 3];
arr[0] = 4; // This is allowed
arr = [4, 5, 6]; // Error: Cannot assign to 'arr' because it is a constant.
```
在比对的时候就能看出 `readonly` 的显著优势，特别是在维护数据完整性方面。许多高级编程实践，例如对不可变数据结构的需求，也会依赖 `readonly` 属性来保证对象的一部分不可变。
:::

### 什么是 TypeScript 的 void 类型 ?
::: details 含义
TypeScript 的 `void` 类型与 JavaScript 中的 `undefined` 稍有不同。
- void 类型通常表示一个函数没有返回值。
- 当一个函数类型的返回值被声明为 void 时，意味着该函数要么不返回任何值，要么返回 undefined。
```typescript
function logMessage(message: string): void {
  console.log(message);
}
```
:::
::: details 函数签名中的应用
`void` 类型最常见的应用场景就是在定义函数签名时。虽然 TypeScript 允许函数类型不显式声明返回类型，但明确标明返回类型为 `void` 有助于提高代码的可读性和可维护性。
:::
::: details 差异于 any 和 unknown
`void` 与 `any` 和 `unknown` 都是 TypeScript 中的特殊类型。
-  `any` 代表任何类型不同。
- `void` 特指没有返回值。
- `unknown` 表示未知类型，通常用在更严格的类型检查中。
:::
#### 补充
::: details 变量类型不建议使用
与函数返回值不同，通常不建议将 `void` 类型用作变量类型。因为它基本没有实际意义，且可能会混淆代码的可读性。
```typescript
let unusable: void = undefined; // 可行，但不推荐
```
:::
::: details 泛型和 void
在泛型中，`void` 有时会被用作一种占位符。比如，你可能有一个函数类型接口，它返回任何类型，因此需要一个占位符来表示没有指定具体类型的返回值。
```typescript
function genericFunction<T>(input: T): void {
  console.log(input);
}
```
:::
::: details 与 undefined 的区别
虽然在实践中经常会看到函数返回 `undefined` 或者没有返回值，但在 TypeScript 中，`void` 与 `undefined` 是不同的类型。
- `undefined` 是一种实际的值类型。
- `void` 更像是一种类型约束，规定了函数不会去返回任何有意义的值。
:::

### 什么是 TypeScript 的 object 类型 ?
::: details 含义
TypeScript 的 `object` 类型用于表示非原始类型，即不包括 `number`, `string`, `boolean`, `symbol`, `null`, 和 `undefined` 等基本类型的数据。它主要是用来描述对象类型，这些对象可以是任意形式的、拥有任意属性和方法的 JavaScript 对象。
:::
#### 补充
::: details 基本使用
声明一个变量类型为 `object`
```typescript
let myObject: object;
myObject = { name: "Alice", age: 30 }; // 合法
myObject = [1, 2, 3]; // 合法
myObject = function() {}; // 合法
myObject = 'string'; // 非法，类型 'string' 不能赋值给类型 'object'
```
`object` 可以包含任何 JavaScript 的对象类型，但不包括原始类型的值。
:::
::: details 与具体对象类型的区别
`object` 类型代表的对象类型是宽泛的，它允许任何形式的对象。若想更加精确地描述对象的结构和属性，你可以使用接口或类型别名。
```typescript
interface Person {
  name: string;
  age: number;
}

let person: Person = {
  name: "Alice",
  age: 30
};
```
这样便可以更好地利用 TypeScript 的类型检查和自动补全功能。
:::
::: details Object 与 object
- `Object` 是一种顶级类型（Top Type），包含所有类型，包括基础类型。
- `object` 是一种非原始类型，即更严格的类型，不允许基本类型（`number`, `string` 等）。
```typescript
let obj1: Object;
let obj2: object;

obj1 = 42; // 合法
obj2 = 42; // 非法
```
:::
::: details Object 和 {} 的差异
`Object` 和 `{}` 有时在 TypeScript 中也有一些细微的差距。 `{}` 表示任何类型的值（与 `any` 类似），但仍然进行些许类型检查，对于基本类型和对象类型皆可接受。
```typescript
let obj3: {};
obj3 = 42;  // 合法
obj3 = "text"; // 合法
obj3 = { name: "Alice" }; // 合法

let obj4: Object = 42; // 合法，因为 Object 可以是任何类型
```
:::
::: details 高级类型操作
`Record` 泛型创建具有特定键和值类型的对象类型。
```typescript
let user: Record<string, number> = { "Alice": 30, "Bob": 25 };
```
:::
::: details 类型断言
有时候，你可能需要将更精确的类型断言到 `object`，这可以通过类型断言来实现。
```typescript
let data: object = {};
(data as { isUser: boolean }).isUser = true;
```
这是确保在运行时访问对象的某些属性或方法的方式。
:::

### 什么是 TypeScript 的 never 类型 ?
::: details TypeScript 的 never 类型表示那些永不存在的值。
它是 TypeScript 中最严格的类型，通常用于表示函数永远不会返回值（要么抛出异常，要么无限循环）。当你确保某个变量永远不会触发其特定分支时，`never` 类型就显得尤为有用。
```typescript
function error(message: string): never {
  throw new Error(message);
}

function fail() {
  return error("Something went wrong!");
}

function infiniteLoop(): never {
  while (true) {}
}
```
在这个例子中，`error` 和 `infiniteLoop` 函数的返回类型都是 `never`，因为它们永远不会正常结束。
:::
#### 补充
::: details never 类型常见使用场景
- **抛出异常**：当函数抛出异常时，它不会返回任何值，因此其返回类型为 never。
- **无限循环**：当函数包含无限循环时，它也不会返回，因此返回类型是 never。
- **死代码检测**：当 TypeScript 检测到某个代码分支不可能被执行时，它会推断出该分支的类型是 never。
:::
::: details never 和 void 的区别
- **`void` 类型** 表示没有任何类型，通常用于函数没有返回值的情况。例如，函数可以正常结束但不返回值。
```typescript
function logMessage(message: string): void {
  console.log(message);
}
```
- **`never` 类型** 表示不可能到达的终点，通常用于函数永远不会有返回值的情况。换句话说，函数会执行到抛出异常或者无限循环中。
```typescript
function throwError(message: string): never {
  throw new Error(message);
}
```
`void` 和 `never` 在使用上的差别可以防止一些潜在的编程错误，提高代码的准确性和健壮性。
:::
::: details TypeScript 类型系统中的地位
`never` 是所有类型的子类型，可以赋值给任何类型，但反过来却不行。这个特性使得 `never` 类型特别适合错误处理和意外情况的处理。
:::

### 什么是 TypeScript 的 Function 类型 ?
::: details Function 类型是一种用于对函数签名进行类型约束的类型标注
它可以帮助开发者在代码中明确指定函数的参数类型以及返回值类型，从而提升代码的可读性、可维护性以及类型安全性。
:::
#### 补充
::: details Function 类型的基本用法
在 TypeScript 中，可以使用 `Function` 类型来约束一个变量，使这个变量只能赋值为符合指定签名的函数。
```typescript
let myFunction: (a: number, b: number) => number;
myFunction = function (x: number, y: number): number {
  return x + y;
};
```
`myFunction` 被声明为一个接受两个 `number` 类型参数并返回 `number` 类型结果的函数。赋值给 `myFunction` 的匿名函数正好符合这个签名。
:::
::: details 使用接口定义函数类型
TypeScript 还允许通过接口来定义函数类型。这在定义多个函数类型或更复杂类型时特别有用。
```typescript
interface MyFunction {
  (a: number, b: number): number;
}

let add: MyFunction = (x: number, y: number) => x + y;
```
这里，定义了一个名为 `MyFunction` 的接口，用于描述一个接受两个 `number` 类型参数并返回一个 `number` 类型结果的函数。
:::
::: details 函数类型中的可选参数和默认参数
TypeScript 允许在函数类型中指定可选参数和默认参数。
```typescript
let myFunction: (a: number, b?: number) => number;
myFunction = (x: number, y: number = 10): number => x + y;
```
这里，参数 `b` 被定义为可选参数，并且如果它未提供，默认为 `10`。
:::
::: details 混合类型
有时函数不仅是表达式，还可以有属性。TypeScript 允许这种情况出现。
```typescript
interface Counter {
  (start: number): string;
  interval: number;
  reset(): void;
}

function getCounter(): Counter {
  let counter = (function (start: number) { }) as Counter;
  counter.interval = 123;
  counter.reset = function () { };
  return counter;
}

let c = getCounter();
c(10);
c.reset();
c.interval = 5.0;
```
混合类型 Counter，它既是一个函数，也是一个具有属性和方法的对象。
:::
::: details 内置函数类型
TypeScript 还包含了一些内置的函数类型，如 `Function`、`CallableFunction` 和 `NewableFunction`。尽管通常使用显式的函数类型注解或接口，但了解它们仍有助于掌握 TypeScript 的类型系统。
:::

### 什么是 TypeScript 的 any 类型 ?
::: details TypeScript 的 `any` 类型是一个特殊的类型，用来表示可以是任何类型的值
当你不确定某个变量会是什么类型，或者你希望类型检查器不对某个变量进行类型检查时，可以使用 `any` 类型。
```typescript
let x: any;
x = 42;    // OK
x = "Hello"; // OK
x = true;   // OK
```
使用 any 类型可以暂时跳过 TypeScript 的类型检查，但是这也意味着你失去了类型系统带来的安全性和提示功能。
:::
#### 补充
::: details 使用场景
虽然 `any` 类型提供了灵活性，但它也会带来一定的风险，使用时应该慎重。通常在以下几种情况下使用 `any`：
- 从 JavaScript 迁移到 TypeScript 时，逐步进行类型标注。
- 遇到复杂的第三方库类型不明确时。
- 接口接收可能是多种类型的参数时。
:::
::: details 类型安全与开发体验
`any` 类型会使 TypeScript 失去其主要的优势——类型安全。比如，当某个变量被定义为 `any` 时，编译器不会对它进行类型检查，这可能导致在运行时出现错误。通常会尽量避免过度使用 `any`，以保持良好的代码质量。
:::
::: details 替代品
如果你想要兼具灵活性和类型安全，可以考虑使用 `unknown` 类型。`unknown` 类型相比 `any` 更加安全，因为你在使用 `unknown` 类型时必须进行类型检查，才能执行具体的操作。
```typescript
let value: unknown;
value = 42;
if (typeof value === 'number') {
  console.log(value.toFixed());
}
```
:::
::: details any vs unknown
- `any`：可以被赋任何值，使用时无任何检查。
- `unknown`：可以被赋任何值，但在使用时必须做好类型检查。
:::
::: details 逐步放宽
TypeScript 提供了一些工具帮助你逐步放宽类型检查，例如类型断言（Type Assertion）和类型守卫（Type Guards），可以在需要时应用更严格的类型检测，以确保代码的安全性。
:::

### 什么是 TypeScript 的 unknown 类型 ? 和 any 类型有什么区别 ?
TypeScript 的 **unknown 类型表示我们不知道的值**，它和 any 类型都能够表示所有值，但有本质区别。
- **any 类型** 可以对该类型的值进行任意操作，而不会有任何类型检查；
- **unknown 类型** 必须在执行大多数操作前先进行类型检查，它更加安全和严格，它要求你在使用值之前必须明确其类型。
#### 补充
::: details 为什么使用 unknown
- 用 unknown 代替 any 可以更好地利用 TypeScript 的类型系统，使代码更加健壮。
- unknown 可以明确数据流和类型检查，通过强制进行类型断言或检查减少错误。
```typescript
let value: any;
value = 42;
console.log(value.toFixed(2)); // 42.00，没有报错

let unknownValue: unknown;
unknownValue = 42;
// console.log(unknownValue.toFixed(2)); // 报错：对象的类型为 "unknown"

if (typeof unknownValue === "number") {
  console.log(unknownValue.toFixed(2)); // 42.00，只在类型为 number 时执行
}
```
:::
::: details 使用场景
- 接口的参数或返回值未知时优先使用 unknown，通过运行时的类型检查确保安全。
- 在一些通用函数中，可能需要处理不同类型的数据，通过 unknown 类型可以确保类型安全而不是盲目地使用 any。
:::
::: details 与其他类型的比较
- `any`: 最松散的类型，没有类型检查。
- `unknown`: 强制类型检查和类型断言，更加安全。
- `never`: 表示永不存在的值，可以作为永不返回或者抛出异常的函数返回类型。
- `void`: 用于函数无返回值的情况，与 unknown 和 any 无法直接比较。
:::
::: details 实践中的常见错误
- 使用 any 可能导致意想不到类型错误，因为缺少类型检查。
- 过度复杂的类型断言可能会使代码难以维护，需要权衡使用 unknown 带来的复杂性。
:::

### TypeScript 的关键字 extends 有什么作用 ?
::: details 类型继承
用来实现类的继承。通过 `extends`，一个类可以从另一个类继承属性和方法，让代码更加模块化和重用。
```typescript
class Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
    
  move(distance: number): void {
    console.log(`${this.name} moved ${distance} meters.`);
  }
}

class Dog extends Animal {
  bark(): void {
    console.log('Woof! Woof!');
  }
}

const dog = new Dog('Lucky');
dog.bark(); // 输出：Woof! Woof!
dog.move(10); // 输出：Lucky moved 10 meters.
```
:::
::: details 类型约束
用于泛型约束中，指定泛型参数必须继承某个类型，确保类型安全。
```typescript
interface Lengthwise {
  length: number;
}

function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength({ length: 10, value: 3 }); // 输出：10
```
:::
#### 补充
::: details 接口继承接口
不仅是类可以继承，接口也可以通过 `extends` 继承其他接口。这使得接口的定义更加灵活和复用。
```typescript
interface Shape {
  color: string;
}

interface Square extends Shape {
  sideLength: number;
}

const square: Square = {
  color: 'blue',
  sideLength: 10
};
```
:::
::: details 混入类
通过组合多个类型来创建更灵活的代码，这称为 `mixins`。虽然 TypeScript 没有直接支持多重继承，但可以使用 `mixin` 模式来实现类似功能。
```typescript
function applyMixins(derivedCtor: any, baseCtors: any[]) {
  baseCtors.forEach(baseCtor => {
    Object.getOwnPropertyNames(baseCtor.prototype).forEach(name => {
      derivedCtor.prototype[name] = baseCtor.prototype[name];
    });
  });
}

class CanEat {
  eat() {
    console.log('Eating');
  }
}

class CanWalk {
  walk() {
    console.log('Walking');
  }
}

class Person implements CanEat, CanWalk {
  eat: () => void;
  walk: () => void;
}

applyMixins(Person, [CanEat, CanWalk]);

const person = new Person();
person.eat(); // 输出：Eating
person.walk(); // 输出：Walking
```
:::
::: details 条件类型
TypeScript 提供了一种条件类型语法，通过 `extends` 实现条件分支，使得类型定义更有弹性和表达力。
```typescript
type IsString<T> = T extends string ? 'yes' : 'no';

type T1 = IsString<string>; // 'yes'
type T2 = IsString<number>; // 'no'
```
:::

### TypeScript 的关键字 infer 有什么作用 ?
::: details infer 关键字的主要作用就是“推断类型变量”
TypeScript 中的关键字 `infer` 通常与条件类型（conditional types）一起使用，用于在类型检查中过度复杂或者未知的类型结构中进行类型推断。它可以从类型中“提取”类型变量，可以在条件类型的 `extends` 分支中对其进行操作。这是在处理复杂类型转换和类型推断时非常强大且有用的工具。
:::
#### 补充
::: details 基本用法
- 条件类型通常写作 `T extends U ? X : Y`，表示如果类型 `T` 可以赋值给类型 `U`，则结果类型为 `X`，否则为 `Y`。
- `infer` 与条件类型结合使用时，可以用于在 `extends` 条件中进行模式匹配，并且可以提取出类型的一部分进行后续的使用。
```typescript
type ReturnType<T> = T extends (...args: any[]) => infer R ? R : any;
```
这里 `infer R` 意思是，如果 `T` 是一个函数类型，那么从 `T` 中提取其返回值类型 `R`。如果 `T` 不是函数类型，就返回 `any`。
:::
::: details 复杂用法
`infer` 关键字能处理复杂类型结构。比如，可以用它来获取数组元素的类型。
```typescript
type ElementType<T> = T extends (infer U)[] ? U : T;
```
在这段代码中，如果 `T` 是一个数组类型（例如 `number[]`），那么 `ElementType<number[]>` 推断为 `number`。
:::
::: details 递归类型推断
在更复杂的泛型编程中，`infer` 允许对类型进行递归推断。例如，从一个嵌套数组中推断出最内层的元素类型。
```typescript
type DeepElementType<T> = T extends (infer U)[] ? DeepElementType<U> : T;
```
如果有类型 `number[][]`，`DeepElementType<number[][]>`将递归推断结果为 `number`。
:::
::: details 实战应用
在实际工作中，经常需要使用 `infer` 类型进行复杂类型计算，如提取复杂对象中的嵌套类型结构、综合多个条件类型简化复杂类型判断等。
```typescript
type FunctionArgumentType<T> = T extends (arg: infer A) => any ? A : never;

type ArgumentType = FunctionArgumentType<(x: string) => void>; // ArgumentType 将被推断为 string
```
:::
::: details 类型安全和简化
使用 `infer` 可以提高代码的类型安全（type safety），在复杂系统中创建更加细致而准确的类型定义，避免显式类型声明所带来的复杂和冗长。
:::

### 什么是 TypeScript 的泛型 ?
::: details TypeScript 的泛型是一种让类型可以参数化的工具。
它不仅仅局限于某个特定的类型，而是可以接受任意的类型参数。泛型的主要目的是增强代码的复用性，同时保持良好的类型安全性。
:::
#### 补充
::: details 基本概念
泛型可以理解为类型的参数化。通过引入类型参数，编写更加通用的函数、接口和类，具备更好的复用性和灵活性。例如，创建一个接收任意类型的数组，然后返回数组第一个元素的函数。
```typescript
function getFirstElement<T>(arr: T[]): T {
  return arr[0];
}  
```
:::
::: details 泛型函数
函数可以通过使用类型参数，使得参数类型和返回类型都可以灵活变化。
```js
function identity<T>(arg: T): T {
  return arg;
}
```
这个 `identity` 函数能够接受任意类型的参数，并返回同样类型的结果。
:::
::: details 泛型接口
定义一个接口，使用泛型来确保各种实现都符合某个契约。
```typescript
interface GenericIdentityFn<T> {
  (arg: T): T;
}

function identity<T>(arg: T): T {
  return arg;
}

let myIdentity: GenericIdentityFn<number> = identity;
```
:::
::: details 泛型类
类也可以使用泛型参数来增强其通用性。例如，我们可以通过泛型来创建一个可以处理某种特定类型的队列。
```js
class GenericQueue<T> {
  private data: T[] = [];
  push(item: T) { 
    this.data.push(item); 
  }
  pop(): T | undefined { 
    return this.data.shift(); 
  }
} 
```
:::
::: details 类型约束
有时可能希望泛型是某种特定类型的子类型。这时可以使用“类型约束”来限制泛型参数的类型。
```typescript
interface Lengthwise {
  length: number;
}
function logLength<T extends Lengthwise>(arg: T): T {
  console.log(arg.length);
  return arg;
}
```
泛型 `T` 被约束为必须具有 `length` 属性，从而确保了类型的安全性。
:::
::: details 使用多个类型参数
泛型不仅可以接受单个类型参数，还可以接受多个。
```js
function merge<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
} 
```
这个 `merge` 函数能够将两个对象合并，并且它们的类型信息会被正确保留下来。
:::
::: details 默认类型参数
当定义泛型时，可以为类型参数指定一个默认类型，以提高灵活性。
```typescript
function createArray<T = string>(length: number, value: T): T[] {
  return Array(length).fill(value);
}
```
如果调用 `createArray(3)`，默认的类型 `string` 会被用上，而如果调用 `createArray<number>(3, 42)`，则指定的 `number` 类型会被使用。
:::

### 什么是 TypeScript 的索引访问类型 ?
::: details 用于获取对象属性类型的一种方式
TypeScript 的索引访问类型（Indexed Access Types），有时候也被称为查找类型（Lookup Type），是用于获取对象属性类型的一种方式。具体来说，它允许你在已知属性名的前提下，从类型中取出这个属性的类型。
```typescript
interface Person {
  name: string;
  age: number;
  isStudent: boolean;
}

// 可以用索引访问类型来获取某一个属性的类型
type NameType = Person['name'];  // NameType 是 string
type AgeType = Person['age'];    // AgeType 是 number
```
:::
#### 其他用法
::: details 可以与联合类型搭配使用
假设有一个包含多个属性名的联合类型，可以用索引访问类型来获取这些属性的类型。
```typescript
type PersonKeys = 'name' | 'age';

type PersonValues = Person[PersonKeys];  // PersonValues 是 string | number
```
:::
::: details 可以与条件类型一起使用
使用条件类型来进行更复杂的类型计算和约束。
```typescript
type IsString<T> = T extends string ? true : false;

type CheckName = IsString<Person['name']>;  // CheckName 是 true
type CheckAge = IsString<Person['age']>;    // CheckAge 是 false
```
:::
::: details 可以为泛型提供更强的灵活性
索引访问类型也可以在泛型中使用，使得函数或者组件具有更高的类型精确度。
```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: 'Alice', age: 25, isStudent: true };

const name = getProperty(person, 'name');  // name 的类型是 string
const age = getProperty(person, 'age');    // age 的类型是 number
```
:::

### 什么是 TypeScript 的条件类型 ?
::: details 根据一个条件来选择类型
条件类型是 TypeScript 中的一种高级类型工具，它允许我们根据一个条件来选择类型。条件类型的语法类似于 JavaScript 的三元运算符，用来根据某个条件来选择一个类型。其基本的形式是 `T extends U ? X : Y`，意思是如果 `T` 能赋值给 `U`，那么类型结果为 `X`，否则为 `Y`。
:::
#### 补充
::: details 实际应用
- **过滤类型**: 条件类型可以用来过滤一个联合类型的某些类型。
```typescript
type Filter<T, U> = T extends U ? never : T;
type Result = Filter<string | number | boolean, number>; // Result = string | boolean
```
- **检查类型**：条件类型还可以帮助我们在一些业务逻辑中根据类型选择不同的操作。
```typescript
type CheckType<T> = T extends string ? "string type" : "other type";
type Result1 = CheckType<string>;  // "string type"
type Result2 = CheckType<number>;  // "other type"
```
:::
::: details 分布式条件类型
一个条件类型如果作用于一个联合类型，会被分配到每个成员。
```typescript
type Example<T> = T extends string ? 'yes' : 'no';
type Result = Example<string | number>; // 'yes' | 'no'
```
:::
::: details 内置条件类型
TypeScript 提供了一些内置的条件类型，如 `Exclude<T, U>`, `Extract<T, U>`, `NonNullable<T>`, `ReturnType<T>` 等，这些都基于条件类型来实现，提供了各种便捷的类型操作工具。
:::
> [!WARNING] 使用注意事项
> 虽然条件类型非常强大，但在编写复杂条件时也要注意可读性。类型过于复杂可能会让代码变得难以理解和维护。

> [!WARNING] 避免误区
> 新手常常搞混条件类型的应用场景和基本语法，例如认为 `T extends U` 中的 `extends` 是类型继承（其实是类型约束）。这里需要注意明确两者在语义上的不同。

### 什么是 TypeScript 的映射类型 ?
::: details 根据已有类型生成新的类型
TypeScript 的映射类型是一种高级类型，它允许我们根据已有类型生成新的类型。
- 通过使用映射类型，可以将特定的变换应用到类型的属性上，生成一个新的类型。
- 假设我们有一个接口 Person，其中包含一些属性，现在我们想要创建一个新类型，将 Person 中所有属性都设为可选属性（Partial类型）；或者我们想要创建一个新类型，使 Person 中所有属性变为只读（Readonly类型）。这些操作都可以通过**映射类型**来实现。
```typescript
type MappedType<T> = {
  [P in keyof T]: T[P];
}
```
- 其中 `T` 是一个给定的类型，`keyof T` 会提取 `T` 中所有的键名，`P` 则是这些键名，`T[P]` 表示这些键名所对应的类型。
- 通过这种方式，我们可以遍历 `T` 中的所有属性，并生成一个新的类型。
:::
#### 补充
::: details 典型映射类型使用
- `Partial`: Partial 将类型中的每个属性变成可选的。
```typescript
type Partial<T> = {
  [P in keyof T]?: T[P];
}

interface Person {
  name: string;
  age: number;
}

type PartialPerson = Partial<Person>;

const person1: PartialPerson = { name: 'Alice' };
```
- `Readonly`: Readonly 将类型中的每个属性变为只读。
```typescript
type Readonly<T> = {
  [P in keyof T]: Readonly<T[P]>;
}

type ReadonlyPerson = Readonly<Person>;

const person2: ReadonlyPerson = {
  name: 'Bob',
  age: 30
};

// person2.name = 'Alice'; // Error: Cannot assign to 'name' because it is a read-only property.
```
:::
::: details 其他实用的映射类型
- `Pick`: Pick 类型可以从给定类型中选取一部分属性，构造一个新的类型。
```typescript
type Pick<T, K extends keyof T> = {
  [P in K]: T[P];
}

type PickedPerson = Pick<Person, 'name'>;

const person3: PickedPerson = { name: 'Charlie' };
```
- `Record`: Record 类型创建一个类型，其属性名是给定的属性名集，属性值是给定的类型。
```typescript
type Record<K extends keyof any, T> = {
  [P in K]: T;
}

type StringRecord = Record<'a' | 'b' | 'c', string>;

const stringRecord: StringRecord = {
  a: 'hello',
  b: 'world',
  c: '!'
};
```
:::

### 什么是 TypeScript 的模板字面量类型 ?
::: details 通过字符串模板字面量创建新的字符串类型
TypeScript 的模板字面量类型（Template Literal Types）是一种类型操作，它允许我们通过字符串模板字面量创建新的字符串类型。这是从 TypeScript 4.1 开始引入的特性，允许我们通过组合现有的字符串字面量类型来形成新的、更复杂的字符串类型。


你可以把模板字面量类型看作是 JavaScript 中字符串模板字面量（Template Literals）的类型版本。它能够动态地生成新的类型，基于现有的字符串类型进行匹配和替换。

```typescript
type Greeting = 'Hello';
type Entity = 'world';
type CompleteGreeting = `${Greeting}, ${Entity}!`;  // 'Hello, world!'
```
:::
#### 补充
::: details 动态生成类型
我们可以通过模板字面量类型生成更复杂的数据类型，比如生成 API 的路由、配置等。
```typescript
type Route = '/user';
type Action = 'create' | 'update' | 'delete';
type Method = `${Route}/${Action}`;
// Method -> '/user/create' | '/user/update' | '/user/delete'
```
:::
::: details 模式匹配和替换
TypeScript 模板字面量类型同样支持模式匹配（Pattern Matching）和替换。我们可以通过条件类型（Conditional Types）来实现这种效果。
```typescript
type Uppercase<S extends string> = S extends `${infer T}${infer U}` ? `${Uppercase<T>}${Uppercase<U>}` : S;
type UppercaseHello = Uppercase<'hello'>;  // 'HELLO'
```
:::
::: details 组合与类型检查
利用模板字面量类型，结合泛型和内置的条件类型，我们可以做到更多复杂的类型检查和组合。
```typescript
type ExtractRoute<T extends string> = T extends `${infer R}/${infer A}` ? R : never;
type RouteUser = ExtractRoute<'/user/create'>;  // '/user'
```
:::
::: details 实际应用场景
- **API 字符串路径定义**：保证 URL 的一致性和自动化；
- **前端框架中的状态管理、事件处理**：定义事件名称、状态属性等的类型，更精准地限制其合法值；
- **国际化处理**：使用模板字面量类型对字符串资源进行更严格的类型定义和检查。
:::

### TypeScript 的类型操作符 keyof 有什么作用 ?
::: details 获取某个对象类型的所有键（key）并生成一个联合类型
keyof 是 TypeScript 中非常重要的类型操作符。它的主要作用是用来获取某个对象类型的所有键（key）并生成一个联合类型。换句话说，keyof 操作符可以帮助我们从对象类型中提取出键的集合。
```typescript
type Person = {
  name: string;
  age: number;
  location: string;
};

type PersonKeys = keyof Person; // "name" | "age" | "location"
```
:::
#### 补充
::: details 类型约束
keyof 操作符非常适合用来约束一个函数的参数类型，使得函数参数必须是对象类型的某个合法键。这样可以增加代码的类型安全性。
```typescript
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const person: Person = { name: "John", age: 30, location: "NY" };
const name = getProperty(person, "name"); // 正常
// const invalid = getProperty(person, "invalidKey"); // TS编译错误
```
:::
::: details 结合映射类型
keyof 操作符还可以和映射类型一起使用，以便创建新的对象类型。在这种情况下，我们可以对某个键集合进行操作并生成新类型。
```typescript
type ReadonlyPerson = {
  readonly [K in keyof Person]: Person[K];
};
```
:::
::: details 联合类型的拆分
有时候，keyof 生成的联合类型还可以通过条件类型进一步拆分成单独的类型。
```typescript
type UnionToIntersection<U> = 
  (U extends any ? (k: U) => void : never) extends (k: infer I) => void ? I : never;

type PersonKeysIntersection = UnionToIntersection<keyof Person>; // "name" & "age" & "location"
```
:::

### TypeScript 的类型操作符 typeof 有什么作用 ?
::: details 获取变量或表达式的类型。
定义复杂类型和进行类型推断
- 在运行时，用来获取一个值的类型
```typescript
let num = 42;
console.log(typeof num); // 输出 "number"
```
- 在静态类型检查时，用来获取一个已有变量的类型，主要用于类型推断
```typescript
let num = 42;
type NumType = typeof num;  // NumType 被推断为 number
let anotherNum: NumType;    // 这里 anotherNum 的类型就是 number

anotherNum = 24;   // 这是合法的赋值
// anotherNum = "24" // 这会报错，因为字符串不是 number 类型
```
:::
#### 补充
::: details 与 keyof 联合使用
创建动态类型
```typescript
const colors = {
  red: "red",
  blue: "blue"
};

type ColorKeys = keyof typeof colors; // ColorKeys 被推断为 "red" | "blue"
let myColor: ColorKeys = "red";       // 合法赋值
// myColor = "green";  // 非法赋值，因为"green"不是ColorKeys之一
```
:::