## ES6 合集
::: tip 主要考察点
let 和 const 的作用域、箭头函数、解构赋值、模板字符串、Promise、迭代器与生成器、模块化导入与导出、类与继承以及 Set 和 Map 数据结构的使用。
:::

### ES6 箭头函数和普通函数有什么区别 ?
#### 定义方式
- 箭头函数使用箭头(=>)语法，省略了 function 关键字
- 括号与箭头之间不能换行
::: details 代码示例
::: code-group
```js [example.js]
// 普通函数
let fun = function (a) {
  return `我是普通函数 ${a}`;
};
// 箭头函数
let fun2 = (a) => {
  return `我是箭头函数 ${a}`;
};
```
```js [example.js]
// 执行报错：SyntaxError: Unexpected token '=>'
let fun3 = (a)
  => {  // [!code error]
  return `我是箭头函数 ${a}`;  
}; 

```
:::
#### 参数处理
- 没有参数，直接写一个空括号
- 如果参数只有一个，可以不写括号
- 如果有多个参数，就用逗号隔开，放在括号里面
::: details 代码示例
::: code-group
```js [example.js]
let fun = () => {
  console.log("没有参数");
};
```
```js [example.js]
let fun = name => {
  console.log(`只有一个参数${name}`);
};
```
```js [example.js]
let fun = (var1, var2, var3) => {
  console.log(var1, var2, var3);
};
```
:::
#### 函数体
- 如果箭头函数的函数体只需返回某个变量或者一个简单的 JS 表达式，可以省略函数体的大括号和 return 关键字。
- 如果箭头函数的函数体只有一条语句并且不需要返回值（最常见是调用一个函数），可以给这条语句前面加一个 void 关键字。
- 箭头函数最常见的用法就是用来简化回调函数，它的语法比一般的函数更简洁、清晰、快捷。
::: details 代码示例
::: code-group
```js [example.js]
// 普通函数
let sum = function (num1, num2) {
  return num1 + num2;
};
// 箭头函数：可省略大括号和return
let sum = (num1, num2) => num1 + num2;
```
```js [example.js]
let fun = () => void doesNotReturn();
```
```js [example.js]
// 正常函数
[3, 1, 9, 7, 5].sort(function (a, b) {
  return a - b;
});
// 箭头函数
[3, 1, 9, 7, 5].sort((a, b) => a - b);
```
:::
#### 箭头函数没有自己的 this 对象
> [!IMPORTANT] 箭头函数不会创建自己的 this，所以它没有自己的 this，它只会从自己的作用域链的上一层继承 this。
箭头函数捕获的是自己在定义时所处的外层执行环境的 this。所以，箭头函数中 this 的指向在它被定义的时候就已经确定了，之后永远不会改变。
::: details 代码示例
```js
var id = "GLOBAL";
let obj = {
  id: "OBJ",
  // 普通函数
  a: function () {
    console.log(this.id);
  },
  // 箭头函数
  b: () => {
    console.log(this.id);
  },
};
obj.a(); //'OBJ'--普通函数作为对象的方法调用时，this 指向它所属的对象  // [!code highlight]  
obj.b(); //"GLOBAL" --箭头函数的 this 继承它定义时所处的全局环境中的 this  // [!code highlight]
```
:::
#### call()、apply()、bind() 也无法改变箭头函数中 this 的指向
::: details 代码示例
```js
var id = "Global";
let fun1 = () => {
  console.log(this.id);
};
fun1(); //"GLOBAL"
fun1.call({ id: "obj" }); //"GLOBAL"
fun1.apply({ id: "obj" }); //"GLOBAL"
fun1.bind({ id: "obj" })(); //"GLOBAL"
```
:::
#### 箭头函数不可以当作构造函数，不可以对箭头函数使用 new 命令
箭头函数没有自己的 this 且 this 指向外层的执行环境，所以不能当作构造函数使用，如果使用 new 关键字调用则会抛出错误。
::: details 代码示例
```js
let fun = (a) => {
  return `我是箭头函数 ${a}`;
};
let newFun = new fun(1)； //报错：TypeError: fun is not a constructor // [!code error]
```
:::
#### 其他特性
- 箭头函数没有自己的 arguments 对象
  - 在箭头函数中访问 arguments 实际上获得的是它外层函数的 arguments 值。
  - 如果要用，可以用 rest 参数代替来访问箭头函数的参数列表。
  - ::: details 代码示例
    ```js
    // 普通函数
    function logArguments() {
      console.log(arguments);
    }
    // 箭头函数
    const logArguments = (...args) => {
      console.log(args);
    };
    ```
    :::
- 头函数没有原型 prototype
  - 由于箭头函数不能作为构造函数，它们也没有 prototype 属性
  - ::: details 代码示例
    ```js
    let fun = (a) => {
      return `我是箭头函数 ${a}`;
    };
    console.log(fun.prototype); // undefined
    ```
    :::
- 箭头函数不能用作 Generator 函数，不能使用 yeild 关键字
- 箭头函数没有 super 绑定在类的继承中，在类的继承中，‌普通函数可以使用 super 关键字调用父类的方法，而箭头函数不能。

### ES6 箭头函数能当构造函数吗 ?
<mark>不能。箭头函数没有自己的 this 对象，没有 argument、caller、prototype 属性，且无法通过 new 关键字调用。</mark>

#### 补充
##### 箭头函数与构造函数对比
> [!TIP] 构造函数的定义
> 在 JavaScript 中，用 new 关键字来调用的函数，称为构造函数。构造函数首字母一般大写。

创建一个构造函数：首先会创建一个新的对象，将新建的对象设置给函数中 this，在构造函数中可以使用 this 来引用新建的对象。**构造函数内部的 this 指向当前对象的实例**。<br>
而**箭头函数的 this 的指向是在定义时确定的，‌不是在调用时确定**。 从这个特性可以看出箭头函数不能作为构造函数使用。因为它们无法正确地创建和初始化新的对象实例。‌

```js
// 箭头函数
let fun = () => {
  console.log("我是箭头函数")
}
// 构造函数
function cFun(){
  console.log("我是构造函数")
}
console.dir(fun);
// fun()
//  length: 0
//  name: "fun"
//  arguments: (...)
//  caller: (...)
//  [[FunctionLocation]]: VM1569:1
//  [[Prototype]]: ƒ () 箭头函数有 Prototype (__proto__) 属性，存在原型链，有构造函数，但它没有 prototype 属性 // [!code highlight]
//  [[Scopes]]: Scopes[2]
console.dir(cFun);
// ƒ cFun()
//  arguments: null  // [!code highlight]
//  caller: null    // [!code highlight]
//  length: 0
//  name: "cFun"
//  prototype: {}  箭头函数没有 prototype 属性，无法让实例 Prototype (__proto__) 属性指向，所以箭头函数无法作为构造函数使用 // [!code highlight]
//  [[FunctionLocation]]: VM1569:5
//  [[Prototype]]: ƒ ()
//  [[Scopes]]: Scopes[2]
```
##### 箭头函数无法通过 new 关键字调用
```js
// 箭头函数
let fun = () => {
  console.log("我是箭头函数")
}
new fun(); // 报错：TypeError: fun is not a constructor // [!code error]
```

### ES6 有哪些新特性 ?
- <mark>let 和 const</mark>：具有块级作用域，`let` 用来声明变量可重新赋值，`const` 用来声明常量不可再次赋值。
- <mark>箭头函数</mark>：新的函数声明方式，语法简洁。
- <mark>模版字符串</mark>：字符串插值功能，可定义多行字符串。
- <mark>解构赋值</mark>：是一种 JavaScript 表达式，‌它允许从数组或对象中提取属性或值，‌并将这些值赋给其他变量。‌
- <mark>默认参数</mark>：函数参数可设置默认值。
- <mark>扩展运算符</mark>：可以将数组展开为逗号分隔的参数序列，或者合并多个对象或数组。
- <mark>类与模块</mark>：通过 `class` 关键字定义类，使用 `import` 和 `export` 来导入和导出模块。
- <mark>Promise</mark>：用于处理异步操作。
- <mark>Symbol 和迭代器</mark>：提供了一种新的原始数据类型和自定义迭代行为的方式。
- <mark>新的数据结构</mark>：Map、Set。
- <mark>其他</mark>：对象属性简写，属性和方法简写，提升了 JavaScript 的编码效率和可读性。
::: details 代码详解
##### let 和 const
- let 和 const 具有块级作用域，‌这意味着它们只在声明所在的代码块内有效。
  ```js
  if (true) {
    let variable = "let variable";
    const constantVariable = "const variable";
    // 正常输出
    console.log(variable); // let variable
    console.log(constantVariable); // const variable
  }
  // 写在代码块外就会报错：
  console.log(variable); // ReferenceError: variable is not defined // [!code error]
  console.log(constantVariable); //ReferenceError: constantVariable is not defined // [!code error]
  ```
- let 声明的变量可以被修改；const 声明的变量是常量，‌一旦声明后就不能被重新赋值或修改。‌
  ```js
  let variable = 'let variable';
  variable = 'new let variable'; // 允许重新赋值

  const constantVariable = 'const variable';
  // 不允许重新赋值，会报错：
  constantVariable = 'new const variable'; // TypeError: Assignment to constant variable. // [!code error]
  ```
##### 箭头函数
箭头函数提供了更简洁的语法来定义函数，并且会继承当前上下文的 this。
```js
const add = (a, b) => a + b;
console.log(add(2, 3)); // 输出 5
```
##### 模版字符串
- 用反引号 ` 包裹字符串，支持插值表达式 ${}
  ```js
  const name = 'World';
  const greeting = `Hello, ${name}!`;
  console.log(greeting); // 输出 Hello, World!
  ```
- 支持多行字符串
  ```js
  console.log(`string text line 1
  string text line 2`);
  // 正常输出：
  // string text line 1
  // string text line 2
  ```
##### 解构赋值
- 对于数组解构赋值，数组的元素是按次序排列的，变量的取值由它的位置决定。
  ```js
  const [a, b] = [1, 2];
  console.log(a, b); // 输出 1 2
  ```
- 对于对象解构赋值，如果对象中有与变量同名的属性，那么该属性值就会被赋给对应的变量。
  ```js
  const { name, age } = { name: 'John', age: 25 };
  console.log(name, age); // 输出 John 25
  ```
##### 默认参数
当定义函数时，可以为参数指定一个默认值。<br>
如果调用函数时没有为该参数提供值，那么就会使用这个默认值。<br>
如果调用函数时传了新的参数，则会使用新的值。
```js
const greet = (name = 'Guest') => `Hello, ${name}!`;
console.log(greet()); // 输出 Hello, Guest!
console.log(greet('Alice')); // 输出 Hello, Alice!
```
##### 扩展运算符
用于将数组或对象展开成一系列参数或合并多个参数为一个数组的语法特性。它由三个点号（...）表示。
```js
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];
console.log(combined); // 输出 [1, 2, 3, 4]

const obj1 = {a: 1};
const obj2 = {b: 2};
const merged = {...obj1, ...obj2};
console.log(merged); // 输出 {a: 1, b: 2}
```
##### 类与模块
- 引入了类的概念，通过 `class` 关键字定义类，支持面向对象编程。
  ```js
  class Person {
    constructor(name) {
      this.name = name;
    }
    greet() {
      console.log(`Hello, ${this.name}!`);
    }
  }
  const person = new Person('John');
  person.greet(); // 输出 Hello, John!
  ```
- 引入模块的语法，使用 `import` 和 `export` 来导入和导出模块。
  ```js
  // module.js
  export const name = 'John';
  export const greet = () => console.log('Hello, John!');

  // main.js
  import {name, greet} from './module.js';
  console.log(name); // 输出 John
  greet(); // 输出 Hello, John!
  ```
##### Promise
Promise 是 ES6 中用于处理异步操作的新特性。<br>
它是一个对象，具有三种状态：初始状态（pending）、已完成（fulfilled）和已失败（rejected）。<br>
当状态从 pending 变为 fulfilled 或 rejected 时，会触发相应的回调函数。<br>
Promise 提供了两种处理错误的方式：在 then 方法中传递两个回调，其中第二个是错误回调；或者使用 catch 方法来捕获异常。
```js
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve('Done!'), 1000);
});
promise.then(result => console.log(result)); // 输出 Done!（一秒后）
```
##### Symbol 和迭代器
引入了 Symbol 数据类型和迭代器协议，提供了一种新的原始数据类型和自定义迭代行为的方式。
```js
const symbol = Symbol('unique');
console.log(symbol); // 输出 Symbol(unique)

const iterable = {
  [Symbol.iterator]: function* () {
    yield 1;
    yield 2;
    yield 3;
  }
};
for (const value of iterable) {
  console.log(value); // 输出 1 2 3
}
```
##### Map、Set 等新的数据结构
- Map 对象是键值对的集合。Map 中的一个键只能出现一次。
  ```js
  const map = new Map();
  map.set('key', 'value');
  console.log(map.get('key')); // 输出 value
  ```
- Set 是 ES6 中引入的一种数据结构，用于存储不重复的元素。
  ```js
  const set = new Set([1, 2, 3]);
  set.add(2); // 重复添加无效
  console.log(set); // 输出 Set { 1, 2, 3 }
  ```
##### 对象属性简写，属性和方法简写
提升了 JavaScript 的编码效率和可读性
```js
const x = 1;
const y = 2;
const obj = {x, y}; // 属性简写
console.log(obj); // 输出 {x: 1, y: 2}

const method = () => console.log('method');
const obj2 = {
  method // 方法简写
};
obj2.method(); // 输出 method
```
:::

### ES6 新增的 Symbol 基础数据类型有什么作用 ?
> [!TIP] Symbol 含义
> ES6中的Symbol是一种新的基本数据类型 ，表示独一无二的值。Symbol的值是唯一且不可变的，可以用作对象属性的键，以防止属性名冲突。
#### 用作对象属性名
::: details 代码示例
::: code-group
```js [定义对象的唯一属性.js]
// 用于定义对象的唯一属性名，‌以避免属性名冲突。
let mySymbol = Symbol('mySymbol');
let obj = {
  [mySymbol]: 'value' // 当属性名是变量时，用中括号括起来。// [!code highlight]
};
console.log(obj[mySymbol]); // 'value' 访问的时候也是使用中括号访问。 // [!code highlight]
```
```js [对象属性获取.js]
// 使用 Symbol 定义的对象属性不会出现在普通的遍历中 // [!code highlight]
//  如 for...in、for...of 循环或 Object.keys()、Object.getOwnPropertyNames() 中。
// 它们可以通过 Object.getOwnPropertySymbols() 获取。// [!code highlight]
let mySymbol = Symbol('hidden');
let obj = {
  [mySymbol]: 'hiddenValue',
  visible: 'visibleValue'
};

console.log(Object.keys(obj)); // ['visible'] // [!code highlight]
console.log(Object.getOwnPropertySymbols(obj)); // [Symbol(hidden)] // [!code highlight]
```
:::
#### 防止属性冲突
::: details 代码示例
```js
// 可以避免在不同模块不同库之间发生属性命名冲突。 // [!code highlight]
// text1.js
export const mySymbol = Symbol('mySymbol');

//text2.js
import { mySymbol } from "./text1.js";
const obj = {
  [mySymbol]: 'value' // 是一个唯一的属性
};
```
:::
#### 内置 Symbol
- `Symbol.iterator` 为每个对象定义了默认的迭代器。该迭代器可以被 `for...of` 循环使用。
- `Symbol.match` 指定了匹配的是正则表达式而不是字符串。
- `Symbol.species` 是个函数值属性，其被构造函数用以创建派生对象。
- `Symbol.toPrimitive` 用于将对象转换为基本值（如数字、字符串或布尔值）。
#### 全局注册表
::: details 代码示例
```js
// 使用 Symbol()
let sym1 = Symbol('foo');
let sym2 = Symbol('foo');
console.log(sym1 === sym2); // false

// 使用 Symbol.for()
let sym3 = Symbol.for('foo');  // 用 Symbol.for() 方法创建的 Symbol 会被放入一个全局注册表中。 // [!code highlight]
let sym4 = Symbol.for('foo');   // [!code highlight]
console.log(sym3 === sym4); // true

// 使用 Symbol.keyFor() 检测值是否有被注册过  // [!code highlight]
console.log(Symbol.keyFor(sym1)); // undefined -- 没有被注册过

console.log(Symbol.keyFor(sym3)); // 'foo' -- 被注册过
```
:::
#### 迭代器和生成器
```js
// Symbol 可以用于自定义对象的迭代行为，如：Symbol.iterator 方法，可以使对象可迭代。
let obj = {
  [Symbol.iterator]: function* () { // [!code highlight]
    yield 1;
    yield 2;
    yield 3;
  }
}

for (let value of obj) {
  console.log(value); // 分别输出 1, 2, 3
}
```

### ES Module 与 CommonJS 模块方案有什么异同 ?
#### 相同点: 两者都是 JavaScript 的模块化规范，都可以用来导入导出模块。
#### 不同点：
- ES Module (ESM) 是 ES6 引入的标准化模块系统，支持动态导入，在编译时加载，可以异步加载模块。
- CommonJS (CJS) 出现在 ES6 之前，不支持动态导入，在运行时加载，采取的是同步加载模块的方式。
#### 补充
##### 使用语法
::: details 代码示例
::: code-group
```js [ESModule.js]
// module.js
export const esFun = () => {  // 导出的是绑定的引用，模块外部能够实时观察到模块内部的变化。 // [!code highlight]
  console.log("ES Module");
};

// app.js
import { esFun } from "./module.js"; // 需要文件后缀，遵循URL语法。 // [!code highlight]
esFun(); // 输出 "ES Module"
```
```js [CommonJS.js]
// module.js
const cjsFun = () => {
  console.log("CommonJS");
};
exports.cjsFun = cjsFun;  // 导出的是值的拷贝，当导入模块执行完毕，模块内部的变化不会影响这个值。// [!code highlight]
// 也可以是 module.exports = { cjsFun } // [!code highlight]

// app.js
const myModule = require("./module.js"); // 可以省略文件后缀或指向文件夹。 // [!code highlight]
myModule.cjsFun(); // 输出 "CommonJS"
```
:::
##### 加载机制
- ES Modules 在编译时加载，采用异步加载模块方式，支持动态导入（按需加载导入模块），会更适合在浏览器环境中使用。
- CommonJS 在运行时加载，采用同步加载模块方式，所以不支持动态导入；同步加载是等模块加载完毕后才会执行代码。这种加载方式通常在服务端使用，因为服务端文件都在本地，不会引起明显的延迟问题，但不适合客户端（如浏览器），因为会导致浏览器在等待模块下载和解析期间暂停执行。
##### 运行环境
- ES Modules 是 ES6 引入的官方标准化模块系统，支持异步加载，‌被现代浏览器广泛支持，‌Node.js 现在也支持 ES Modules。‌
- CommonJS 主要用于 Node.js 环境。
##### 变量作用域
- ES Modules 的顶层 this 是 undefined，因为 ESM 模块在严格模式下执行，并且每个模块都有自己的顶层作用域，模块内部的变量默认不会被全局共享。
- CommonJS 每个文件都是其模块的顶层作用域，因为 CJS 不会使用严格模式，它们的导入导出基于对象的引用，所以可以共享模块内部的变量。
##### 使用场景
- ES Modules 更适合现代 JavaScript 开发，因为 ESM 是 JavaScript 官方的模块系统，现代浏览器原生支持，支持静态分析、异步加载、严格模式等特性，有利于前端代码拆分，以懒加载方式优化加载性能。
- ES Modules 更适合需要利用静态分析来进行 Tree Shaking（树摇优化）优化的项目：Tree Shaking 是一种只打包必要模块代码的方法，依赖于 ESM 的静态结构可以移除未被使用的代码。
- CommonJS 更适合 Node.js 服务端开发，模块加载是同步的，方便变量共享。
- 混合场景：当需要在同一个项目中混合使用两种模块系统时，可以通过设置Webpack或其他模块打包工具来处理。

### 如果 new 一个箭头函数会怎么样 ?
**会报错**<br>
<mark>因为箭头函数设计上并不具备构造函数的特性，没有 `prototype` 属性，且箭头函数的 `this` 的指向在它被定义的时候就已经确定了且不会改变，所以无法 `new` 一个箭头函数。</mark>
```js
let fun = () => {console.log("是一个箭头函数")}；
new fun(); // TypeError: fun is not a constructor // [!code error]
```
#### 补充
##### 当我们 new 一个构造函数后
- 会创建一个新的对象
- 将函数的作用域赋给新对象，也就是将对象的 `__proto__` 属性指向 `prototype` 属性
- 将新建的对象设置给函数中 `this`
- 如果函数没有返回对象则返回 `this`

### ES6 箭头函数的 this 指向哪⾥ ?
- ES6 箭头函数的 this 指向定义它时所处上下文的对象的 this。
- 箭头函数的 this 指向是固定的，‌在函数定义时就确定了，之后不会再改变。
#### 补充
箭头函数和普通函数不同，普通函数的 this 是在调用时决定的。
##### 箭头函数的 this 绑定
箭头函数没有自己的 this 值，它会捕获上下文中的 this 作为自己的 this。无论箭头函数是如何调用的，它的 this 始终保持不变。
##### 普通函数的 this 绑定
普通函数的 this 是动态的，取决于函数的调用方式。它可能指向全局对象、调用它的对象或显式绑定的对象（通过 call、apply、bind）。
::: details 代码示例
```js
function Outer() {
  this.name = 'Outer';

  // 普通函数
  function InnerFunc() {
    console.log(this.name); // 这里的 `this` 取决于 InnerFunc 的调用方式 // [!code highlight]
  }

  // 箭头函数
  const InnerArrow = () => {
    console.log(this.name); // 这里的 `this` 始终指向 Outer 的实例 // [!code highlight]
  };

  this.innerFunc = InnerFunc;
  this.innerArrow = InnerArrow;
}

const obj = new Outer();
obj.innerFunc();  // "Outer": 指向全局对象的 `name`（在非严格模式下）; undefined:（在严格模式下） // [!code highlight]
obj.innerArrow(); // "Outer"
```
:::
##### 箭头函数在处理回调函数时特别有用，因为它避免了常见的 this 绑定问题。
```js
function Timer() {
  this.seconds = 0;

  setInterval(() => {
    this.seconds++;
    console.log(this.seconds); // 这里的 `this` 始终指向 Timer 的实例
  }, 1000);
}

const timer = new Timer();
```
::: tip 总结
箭头函数的 this 在定义时就被绑定到它所在的上下文，而不是在调用时决定。这使得箭头函数在处理嵌套回调函数时特别有用，避免了复杂的 this 绑定问题。
:::

### 说说 ES6 扩展运算符的作用及使用场景
#### 作用
扩展运算符（…）允许一个可迭代的表达式如数组或者字符串被展开为一系列的参数。
#### 常见的使用场景
- 数组操作：合并数组、复制数组、将数组作为参数传递给函数等。
- 函数参数：将不定数量的参数收集为一个数组，或者将数组解构为函数的参数。
- 对象操作：合并对象、创建新的对象副本。
- 字符串操作：将字符串转换为字符数组，方便遍历和操作每个字符。
#### 补充
::: details 数组的展开
将数组展开后可以方便地合并数组、复制数组，或者作为函数的参数传递。
```js
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];
const combinedArray = [...array1, ...array2]; // [1, 2, 3, 4, 5, 6]
```
:::
::: details 对象的展开
可以方便地合并对象的属性，创建新的对象。
```js
const obj1 = { foo: 'bar', x: 42 };
const obj2 = { baz: 'qux', y: 13 };
const mergedObj = { ...obj1, ...obj2 }; // { foo: 'bar', x: 42, baz: 'qux', y: 13 }
```
:::
::: details 字符串的展开
将字符串转换为字符数组，使得每个字符都成为数组中的一个元素。
```js
const str = 'Hello';
const letters = [...str]; // ['H', 'e', 'l', 'l', 'o']
```
:::
::: details 函数调用中的参数
可以将数组或类数组对象（拥有 length 属性和索引元素的对象）的元素作为函数的参数传递。
```js
function myFunction(x, y, z) {
  console.log(x, y, z);
}
const args = [1, 2, 3];
myFunction(...args); // 等同于 myFunction(1, 2, 3)
```
:::
::: details 函数参数的收集
使用 rest 参数语法 ...args，将传入函数的所有参数收集到一个数组中，便于处理不定数量的参数。
```js
function myFunction(x, y, z) {
  console.log(x, y, z);
}
const args = [1, 2, 3];
myFunction(...args); // 等同于 myFunction(1, 2, 3)
```
:::
::: details 使用 Math 函数获取数组中特定的值
```js
const numbers = [9, 4, 7, 1];
Math.min(...numbers); // 1
Math.max(...numbers); // 9
```
:::
::: details 在结构赋值中使用扩展运算符
```js
// 使用扩展运算符解构数组
const [first, ...rest] = [1, 2, 3];
console.log(first); // 输出：1
console.log(rest);  // 输出：[2, 3]
```
:::

### ES6 的 Proxy 可以实现什么功能 ?
#### 含义
ES6 的 Proxy 是一个强大的工具，可以用来创建虚拟化的对象，通过自定义基本操作（如属性查找、赋值、枚举、函数调用等）的行为来实现各种高级功能。
#### 主要功能包括
- 拦截和定义对象的基本操作，比如属性访问、赋值、删除、函数调用等。
- 实现自定义的行为，比如数据验证、属性保护、自动填充默认值等。
- 实现观察者模式，可以轻松实现对象的监听和变化追踪。
- 创建虚拟属性和方法，使得代码更灵活和动态。
- 代理外部接口，可以将 API 调用封装为本地对象的属性访问操作。
#### 补充
##### 数据验证
::: details 代码示例
假设我们有一个对象，它的某些属性需要进行特定的验证（比如数值范围、数据类型等）。利用 Proxy，我们可以在设置属性值时拦截并执行验证逻辑。
```js
const handler = {
  set(target, property, value) {
    if (property === 'age') {
        if (!Number.isInteger(value) || value < 0) {
            throw new TypeError('The age must be a non-negative integer'); // [!code highlight]
          }
        }
      target[property] = value;
    return true;
  }
};

const person = new Proxy({}, handler);
person.age = 25; // 正常
person.age = -5; // 会抛出异常  // [!code error]
```
:::
##### 属性保护
我们可以使用 Proxy 来保护对象的某些属性不被修改或删除。比如定义一个只读属性。
::: details 代码示例
```js
const handler = {
  set(target, property, value) {
    // 在赋值属性之前判断是不是修改id
    if (property === 'id') {
      throw new Error('Cannot modify read-only property "id"');
    }
    target[property] = value;
    return true;
  },
  deleteProperty(target, property) {
    // 在删除属性之前判断是不是删除id
    if (property === 'id') {
      throw new Error('Cannot delete read-only property "id"');
    }
    delete target[property];
    return true;
  }
};

const user = new Proxy({ id: 12345 }, handler);
user.id = 67890; // 会抛出异常
delete user.id; // 会抛出异常
```
:::
##### 观察者模式
::: details 代码示例
Proxy 可以用来轻松地实现观察者模式，监听对象属性的变化并触发相应的回调函数。
```js
const handler = {
  set(target, property, value) {
    console.log(`Property ${property} set to ${value}`);
    target[property] = value;
    return true;
  }
};

const obj = new Proxy({}, handler);
obj.name = "John"; // 控制台输出：Property name set to John
obj.age = 30;      // 控制台输出：Property age set to 30
```
:::
##### 虚拟属性和方法
::: details 代码示例
Proxy 可以为对象添加虚拟属性和方法，让我们能更灵活地处理复杂的逻辑。
```js
const handler = {
  get(target, property) {
    if (property === 'greet') {
      return function(name) {
        return `Hello, ${name}!`;
      };
    }
    return target[property];
  }
};

const person = new Proxy({}, handler);
console.log(person.greet("Alice")); // 输出：Hello, Alice!
```
:::

### 什么是 ES6 的数组解构和对象解构 ?
ES6 引入了数组解构和对象解构语法，这些功能让我们能够直接从数组或对象中提取值并赋予变量，从而减少代码冗长度和提升可读性。<br>
数组解构允许你按顺序获取数组中的元素，而对象解构让你可以直接获取对象中的属性值。
::: details 代码示例
::: code-group
```js [数组解构.js]
const [a, b, c] = [1, 2, 3];
console.log(a); // 输出 1
console.log(b); // 输出 2
console.log(c); // 输出 3
```
```js [对象解构.js]
const user = { name: 'Alice', age: 25 };
const { name, age } = user;
console.log(name); // 输出 'Alice'
console.log(age); // 输出 25
```
:::
#### 补充
##### 更复杂的解构
解构不仅限于简单的一层，还可以处理更复杂的场景，譬如嵌套解构和默认值。
::: details 代码示例
::: code-group
```js [嵌套解构.js]
const person = {
  name: 'Bob',
  address: {
    city: 'New York',
    zip: '10001'
  }
};
const { name, address: { city, zip } } = person;
console.log(city); // 输出 'New York'
console.log(zip); // 输出 '10001'
```
```js [默认值.js]
const [x = 10, y = 5] = [undefined];
console.log(x); // 输出 10
console.log(y); // 输出 5

const {a = 3, b = 4} = {a: undefined};
console.log(a); // 输出 3
console.log(b); // 输出 4
```
:::
##### 交换变量值
解构赋值让交换两个变量的值变得更加简洁
::: details 代码示例
```js
let m = 1, n = 2;
[m, n] = [n, m];
console.log(m); // 输出 2
console.log(n); // 输出 1
```
:::
##### 函数参数解构
解构还可以用于函数参数，使函数参数更加清晰和易用
::: details 代码示例
```js
function greet({name, age}) {
  console.log(`Hello, my name is ${name} and I am ${age} years old.`);
}
const user = { name: 'Charlie', age: 30 };
greet(user); // 输出 'Hello, my name is Charlie and I am 30 years old.'
```
:::
::: tip 总结
数组解构和对象解构是 ES6 中非常强大的工具，极大地方便了变量的赋值和函数参数的处理，提高了代码的可读性和简洁性。<br>
如果你习惯了这些语法，你会发现日常 JavaScript 编程变得更加高效和愉快。
:::


### ES6 中，如何提取深度嵌套的对象中的指定属性 ?
在 ES6 中，我们可以使用**对象解构赋值**来提取深度嵌套的对象属性。<br>
这种方式不仅语法简洁，而且代码可读性提高了很多。
```js
const deepObject = {
  level1: {
    level2: {
      level3: {
        targetProp: 'desired value'
      }
    }
  }
};

const { level1: { level2: { level3: { targetProp } } } } = deepObject; // [!code highlight]
console.log(targetProp); // 输出 'desired value'
```
#### 补充
##### 默认值
解构赋值时，我们可以提供默认值，以防嵌套属性不存在。
::: details 代码示例
```js
const deepObject = {
  level1: {
    level2: {
      level3: {}
    }
  }
};

const { level1: { level2: { level3: { targetProp = 'default value' } } } } = deepObject;
console.log(targetProp); // 输出 'default value'
```
:::
##### 函数参数解构
我们可以在函数参数中直接进行对象解构，这在处理深度嵌套的 API 响应或配置对象时非常方便。
::: details 代码示例
```js
const fetchData = ({ data: { user: { profile: { name } } } }) => {
  console.log(name);
}

const response = {
  data: {
    user: {
      profile: {
        name: 'Alice'
      }
    }
  }
};

fetchData(response); // 输出 'Alice'
```
:::
##### 嵌套对象结合 Rest 操作符
ES6 的 Rest 操作符可以用于提取对象的其余部分，与嵌套对象解构结合使用时特别有用。
::: details 代码示例
```js
const deepObject = {
  level1: {
    level2: {
      level3: {
        targetProp: 'desired value',
        otherProp: 'other value'
      }
    }
  }
};

const { level1: { level2: { level3: { targetProp, ...rest } } } } = deepObject;
console.log(targetProp); // 输出 'desired value'
console.log(rest); // 输出 { otherProp: 'other value' }
```
:::
##### 以变量重命名
在解构时，我们可以为提取出的值指定一个新的变量名，这样避免与现有变量冲突。
::: details 代码示例
```js
const deepObject = {
  level1: {
    level2: {
      level3: {
        targetProp: 'desired value'
      }
    }
  }
};

const { level1: { level2: { level3: { targetProp: renamedProp } } } } = deepObject;
console.log(renamedProp); // 输出 'desired value'
```
:::

### 说说你对 ES6 中 rest 参数的理解 ?
#### 含义
rest 参数是 ES6 中新增的一项语法，用于表示不确定数量的参数。
#### 用法
我们可以在函数定义中使用 rest 参数，将传入的多个参数包装成一个数组。
#### 作用
通过 rest 参数，我们可以方便地处理不定数量的函数参数，而不需要使用复杂的技巧。
#### 注意
在函数参数列表中，rest 参数必须是最后一个参数，并且只能有一个。
::: details 代码示例
```js
function sum(...numbers) { // ...numbers => [1, 2, 3, 4] 此时 numbers 相当于 rest // [!code highlight]
  return numbers.reduce((acc, curr) => acc + curr, 0);
}
console.log(sum(1, 2, 3, 4)); // 输出: 10
```
:::
#### 使用场景
::: details 函数重载
在有些语言中，我们可以通过定义多个同名、不同参数的函数来实现函数重载。<br>
虽然 JavaScript 不支持这种方式，但我们可以通过 rest 参数来模拟。
```js
function multiply(multiplier, ...nums) {
  return nums.map(num => num * multiplier);
}
console.log(multiply(2, 1, 2, 3)); // 输出: [2, 4, 6]
```
:::
::: details 参数解构
有时候，我们需要将对象或数组进行解构，并将剩余部分使用 rest 参数来接收。
```js
const fullName = {
  firstName: 'John',
  lastName: 'Doe',
  age: 25,
  country: 'USA'
};

const { firstName, lastName, ...rest } = fullName;
console.log(firstName); // 输出: John
console.log(lastName);  // 输出: Doe
console.log(rest);      // 输出: { age: 25, country: 'USA' }
```
:::
::: details 与箭头函数结合
rest 参数与箭头函数结合使用，可以使代码更加简洁和清晰。
```js
const concatenateStrings = (...strings) => strings.join(' ');
console.log(concatenateStrings('Hello', 'world!')); // 输出: Hello world!
```
:::
::: details 代码示例
在处理函数的组合运算时，rest 参数可以帮助我们轻松处理不定数量的输入参数。
```js
const add = (...nums) => nums.reduce((acc, curr) => acc + curr, 0);
const multiply = (...nums) => nums.reduce((acc, curr) => acc * curr, 1);

function compose(...fns) {
  return (...initialArgs) => {
    return fns.reduceRight((acc, fn) => [fn(...acc)], initialArgs)[0];
  };
}

const addAndMultiply = compose(multiply, add);
console.log(addAndMultiply(1, 2, 3, 4)); // 输出: 120 ((1+2+3+4) * 1 * 2 * 3 * 4)
```
:::

### 什么是 ES6 新增的模板语法 ?
ES6（ECMAScript 2015）新增的模板语法是模板字符串（Template Strings）。<br>
主要特性是使用反引号（``）代替传统的单引号或双引号，并且可以在字符串内嵌入表达式。<br>
这种方式使字符串操作变得更加灵活和简洁。
```js
// 基本语法
const name = "Alice";
const greeting = `Hello, ${name}!`;
console.log(greeting);  // 输出: Hello, Alice!
```
#### 其他实用特性
::: details 多行字符串
以前要实现多行字符串，需要用到 \n 或者字符拼接，模板字符串直接用反引号就能实现多行。
```js
const multiLine = `This is a
multi-line
string.`;
console.log(multiLine);
// 输出:
// This is a
// multi-line
// string.
```
:::
::: details 表达式嵌入
可以在模板字符串中嵌入任何JavaScript表达式，使用 ${} 进行包裹。
```js
const a = 5;
const b = 10;
console.log(`The sum of a and b is ${a + b}`);
// 输出: The sum of a and b is 15
```
:::
::: details 函数调用
可以嵌入函数调用返回的结果。
```js
function upperCase(str) {
  return str.toUpperCase();
}

const name = "alice";
console.log(`Hello, ${upperCase(name)}!`);
// 输出: Hello, ALICE!
```
:::
::: details 标签模板
标签模板允许你解析模板字符串，可以在模板字符串前面加上一个函数名称，该函数会接收到字符串及其嵌入的表达式部分。
```js
function tag(strings, ...values) {
  console.log(strings);
  console.log(values);
}

const user = "Alice";
const age = 25;
tag`Name: ${user}, Age: ${age}`;
// 输出:
// [ 'Name: ', ', Age: ', '' ]
// [ 'Alice', 25 ]
```
:::
::: details 原始字符串
String.raw 方法可以获得模板字符串的原始形态，包括原始的转义字符。
```js
const filePath = `C:\temp\newfile.txt`;
console.log(filePath); // 实际输出的路径可能不如预期
console.log(String.raw`C:\temp\newfile.txt`); // 这个时候才是我们期望的输出
```
:::