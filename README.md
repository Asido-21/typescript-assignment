## 1. Interface আর Type এর মধ্যে পার্থক্য

TypeScript এ `interface` আর `type`—দুটোই কোনো অবজেক্ট বা ডাটা কেমন হবে সেটা ঠিক করে দেয়। কিন্তু কিছু পার্থক্য আছে।

**Interface** সাধারণত ব্যবহার করা হয় যখন আমরা কোনো অবজেক্টের কাঠামো ঠিক করি।
মানে, ওই অবজেক্টে কোন কোন জিনিস থাকবে—`name`, `age` ইত্যাদি।
Interface পরে বাড়ানো যায় (extends করা যায়), আর ক্লাসও এটাকে implement করতে পারে।

উদাহরণ:

```ts
interface User {
  name: string;
  age: number;
}
```

**Type** একটু বেশি ফ্লেক্সিবল।
এটা দিয়ে শুধু অবজেক্ট না, বরং union, intersection, বা number/string এর মত type alias ও বানানো যায়।

উদাহরণ:

````ts
type Id = number | string;

type User = {
  name: string;
  age: number;
};


সহজভাবে বললে:
- অবজেক্টের গঠন ঠিক করতে হলে সাধারণত **interface**
- আর একটু ফ্লেক্সিবলভাবে type বানাতে হলে **type**


## 2. TypeScript এ enum কী কাজে লাগে? (সহজ উদাহরণসহ)

`enum` ব্যবহার করা হয় যখন আমাদের কিছু নির্দিষ্ট মান দরকার হয়—যেমন direction (উপর, নিচ), role (admin, user), status ইত্যাদি।

Enum এর সুবিধা হলো:
- কোড পড়া সহজ হয়
- ভুল string বা ভুল value লেখার সুযোগ কমে যায়

### ✔ Numeric enum
```ts
enum Direction {
  Up,
  Down,
  Left,
  Right,
}

let move: Direction = Direction.Up;
````

এখানে `Up = 0`, `Down = 1`—TypeScript নিজে থেকে সংখ্যা সেট করে।

### ✔ String enum

```ts
enum UserRole {
  Admin = 'admin',
  User = 'user',
  Guest = 'guest',
}

let role: UserRole = UserRole.Admin;


String enum এর সুবিধা:
- console এ দেখলে সরাসরি 'admin' বা 'user' দেখা যায়
- API বা database এর সাথে কাজ করা সহজ হয়

সংক্ষেপে:
- enum কোডকে অনেক গুছানো ও readable করে তোলে।

```
