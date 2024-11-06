## TypeScript 合集
::: tip 主要考察点
原型继承、this 关键字的绑定、事件循环与任务队列、Promise 和 async/await、函数式编程、模块化机制、内存管理以及性能调优技巧。
:::

### TypeScript 有哪些常用类型 ?
#### 基础类型
::: details 查看详细
- string：表示字符串。例如：let name: string = "John"
- number：表示数字数据，包括整数和浮点数。例如：let age: number = 30
- boolean：表示布尔值，只有 true 和 false 两种取值。例如：let isActive: boolean = true
- null：表示空值，通常与 undefined 一起使用
- undefined：表示未定义的值
- symbol：表示独一无二的值，主要用于对象属性的唯一标识。例如：let sym: symbol = Symbol()
- bigint：表示任意精度的整数。例如 12345678901234567890123456
- 数组 []
- 元组 Tuple
:::
#### 复杂类型
::: details array 数组
表示元素类型固定的列表。
```js
// 1、在元素类型后面接上[]，表示由此类型元素组成的一个数组
let numbers: number[] = [1, 2, 3];
// 2、使用数组泛型，Array<元素类型>
let numbers: Array<number> = [1, 2, 3];
```
:::
::: details tuple 元祖
表示已知数量和类型的数组。
```js
let x: [string, number] = ["hello", 10]; // [!code highlight]

// 当访问一个已知索引的元素，会得到正确的类型：
console.log(x[0].substr(1)); // OK
console.log(x[1].substr(1)); // Error, 'number' does not have 'substr'

// 当访问一个越界的元素，会使用联合类型替代
x[3] = 'world'; // OK, 字符串可以赋值给(string | number)类型
console.log(x[5].toString()); // OK, 'string' 和 'number' 都有 toString
x[6] = true; // Error, 布尔不是(string | number)类型
```
:::
::: details enum 枚举
enum 类型是对 JavaScript 标准数据类型的一个补充。 像 C# 等其它语言一样，使用枚举类型可以为一组数值赋予友好的名字。
::: code-group
```js [基本用法]
enum Color {
  Red,
  Green,
  Blue
}
let c: Color = Color.Red;  // c => 0 默认情况下，从 0 开始为元素编号。 // [!code highlight]
```
```js [成员赋值]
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
```js
let person: { name: string; age: number } = { name: "John", age: 30 };
```
:::
#### 特殊类型
::: details any
表示任意类型，允许任何类型的值。通常用于处理动态内容或逐步迁移到 TypeScript 的项目。
```js
let anything: any = "hello";
anything = 10;
```
:::
::: details unknown
表示未知类型，与 any 类似，但更安全，必须在使用之前进行类型检查。
```js
let notSure: unknown = 4;
if (typeof notSure === "number") {
  let sure: number = notSure;
}
```
:::
::: details never
表示不会发生的值，通常用于标识函数从不会返回（如抛出异常）或永远不会有结果的情况。
```js
function error(message: string): never {
  throw new Error(message);
}
```
:::
::: details void
表示没有返回值的函数。
```js
function warnUser(): void {
  console.log("This is a warning message");
}
```
:::
#### 高级类型和类型操作
::: details 代码示例
::: code-group
```js [联合、交叉类型]
let id: string | number;
let person: Person & Serializable;
```
```js [type 类型别名]
// 用于为类型创建别名
type Point = { x: number; y: number; };
```
```js [interface 接口]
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
```js
function greet(person: { name: string; age: number }) {
  return "Hello " + person.name;
}
```
该函数接受包含属性 name（必须是 string）和 age（必须是 number）的对象。
:::
::: details 类型别名
通过 type 关键字来创建，它为一个特定的对象类型创建了一个新名称。
```js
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
通过 interface 关键字定义。
::: code-group
```js [基本用法]
interface Person {
  name: string;
  age: number;
}

function greet(person: Person) {
  return "Hello " + person.name;
}
```
```js [接口继承]
interface Employee extends Person {
  employeeId: number;
}

let jane: Employee = {
  name: "Jane",
  age: 25,
  employeeId: 1234
};
```
```js [描述函数类型]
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
```js [可选属性.js]
interface Person {
  name: string;
  age?: number;  // age 是可选的  // [!code highlight]
}

let john: Person = {
  name: "John"
};
```
```js [只读属性]
interface Point {
  readonly x: number; // [!code highlight]
  readonly y: number; // [!code highlight]
}

let p1: Point = { x: 10, y: 20 };  // [!code error]
// p1.x = 5; // 错误，x 是只读属性
```
```js [索引签名]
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
```js [继承]
interface Colorful {
  color: string;
}
 
interface Circle {
  radius: number;
}

// 接口是支持继承的，便于我们扩展对象类型，而且支持多继承
interface ColorfulCircle extends Colorful, Circle {} // [!code highlight]
 
const cc: ColorfulCircle = {
  color: "red",
  radius: 42,
};
```
```js [交叉类型]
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
TypeScript 还支持泛型对象类型，通过泛型，可以编写能够适用于多种类型的函数、类和接口，而无需在编写代码时指定具体的类型，能够使代码更具通用性和复用性。<br>
常见的使用场景包括泛型接口、泛型类、泛型函数、泛型约束等。
::: code-group
```js [泛型接口]
// 泛型接口允许我们定义可以适用于多种类型的接口。
// Array<T> 类型就是一个 TypeScript 内置的泛型接口。
interface Container<T> {
  value: T;
}

let stringContainer: Container<string> = { value: "Hello, TypeScript" };
let numberContainer: Container<number> = { value: 42 };
```
```js [泛型类]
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
```js [泛型函数]
// 可以灵活地定义函数的参数和返回值类型。
// 实际开发中我们对 axios 二次封装时可以用到。
function identity<T>(arg: T): T {
  return arg;
}

let output1 = identity<string>("myString");
let output2 = identity<number>(100);
```
```js [泛型约束]
// 有时我们希望泛型类型满足某些条件，这时候可以使用泛型约束。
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
- 定义类型别名使用 type 关键字。
```js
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
```js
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
```js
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
类型别名和接口（Interface）在某些情况下是可以互换使用的，但它们也有区别。<br>
比如，接口可以被扩展，而类型别名通常更能适应复杂类型和联合类型。
::: code-group
```js [接口扩展]
interface Person {
  name: string;
  age: number;
}

interface Employee extends Person {
  employeeId: number;
}
```
```js [类型别名扩展]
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
```js [接口声明合并]
interface Person {
  name: string;
}
interface Person {
  age: number;
}
// 结果：{ name: string, age: number }
```
```js [类型别名不能声明合并]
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
它允许我们描述对象的形状，比如对象有哪些属性以及属性的类型。
这有助于在代码中提高类型检查的精确度，让代码更为严谨。
简单来说，接口就是一种声明，但不会在编译后生成任何代码。<br>
**定义接口：** 使用 `interface` 关键字来声明接口，然后在大括号 `{}` 内描述属性和类型。
```js
interface Person {
  name: string;
  age: number;
  greet: () => void;
}
```
在这个例子中，我们定义了一个名为 `Person` 的接口，它有三个属性：`name` 和 `age` 是字符串和数字类型，`greet` 是一个没有参数且返回值为 `void` 的函数。
:::
#### 补充
::: details 接口的可选属性
有时候，某个属性可能并不是必须的。我们可以使用问号 `?` 来标记该属性为可选属性。
```js
interface Person {
  name: string;
  age?: number;  // 可选属性，可能存在也可能不存在
  greet: () => void;
}
```
:::
::: details 只读属性
如果你希望某些属性在对象创建后不可更改，可以使用 `readonly` 修饰符。
```js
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
```js
interface Counter {
  (start: number): string;  // 描述作为函数的类型
  interval: number;  // 描述作为对象的属性
  reset(): void;  // 描述作为对象的函数
}
```
:::
::: details 继承接口
接口之间可以互相继承，继承可以帮助我们在大型系统中复用代码。
```js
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
```js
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
- 接口可以通过 extends 关键字进行扩展。
- 类型别名则需要使用交叉类型 & 来进行组合。
:::
::: details 合并机制不同
- 接口支持声明合并，即可以多次声明同一个接口名称，它们会自动合并。
- 类型别名不支持这一点，重复声明同名的别名会导致编译错误。
:::
#### 补充
::: details 定义基本类型和联合类型
类型别名可以定义简单的类型别名以及联合类型，这是接口所不能直接实现的。
```js
type Primitive = string | number;
type PersonTuple = [string, number];
```
:::
::: details 接口的声明合并
接口的声明合并特性在大型项目中非常有用，特别是当你使用第三方库且需要为其添加额外的属性时。
```js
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
```js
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
```js
type Log = (message: string) => void;

interface Log2 {
  (message: string): void;
}
```
:::