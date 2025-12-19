import { Icoding, Ifruits, Ipost, Iproducts } from "../models/posts";


export let codingLanguages: Array<Icoding> = [
    { id: 1, userId: 1, title: "JavaScript", content: "Used for building dynamic and interactive web applications." },
    { id: 2, userId: 1, title: "TypeScript", content: "A superset of JavaScript that adds static typing." },
    { id: 3, userId: 1, title: "Python", content: "Popular for data science, automation, and backend development." },
    { id: 4, userId: 1, title: "Java", content: "Widely used for enterprise-level and Android applications." },
    { id: 5, userId: 1, title: "C", content: "A low-level language used for system programming." },
    { id: 6, userId: 2, title: "C++", content: "Supports object-oriented programming with high performance." },
    { id: 7, userId: 2, title: "C#", content: "Used for Windows applications and .NET development." },
    { id: 8, userId: 2, title: "Go", content: "Designed for scalable and concurrent applications." },
    { id: 9, userId: 2, title: "Rust", content: "Focused on memory safety and performance." },
    { id: 10, userId: 2, title: "Kotlin", content: "Official language for Android development." },
    { id: 11, userId: 3, title: "Swift", content: "Used for iOS and macOS application development." },
    { id: 12, userId: 3, title: "PHP", content: "Commonly used for server-side web development." },
    { id: 13, userId: 3, title: "Ruby", content: "Known for simplicity and the Ruby on Rails framework." },
    { id: 14, userId: 3, title: "R", content: "Used for statistical computing and data analysis." },
    { id: 15, userId: 3, title: "MATLAB", content: "Used for numerical computing and simulations." },
    { id: 16, userId: 4, title: "Scala", content: "Combines functional and object-oriented programming." },
    { id: 17, userId: 4, title: "Dart", content: "Used with Flutter for cross-platform applications." },
    { id: 18, userId: 4, title: "Objective-C", content: "Legacy language for Apple platforms." },
    { id: 19, userId: 4, title: "Groovy", content: "A dynamic language for the JVM." },
    { id: 20, userId: 4, title: "Perl", content: "Known for text processing and scripting." },
    { id: 21, userId: 5, title: "Haskell", content: "A purely functional programming language." },
    { id: 22, userId: 5, title: "Lua", content: "Lightweight language often used in game development." },
    { id: 23, userId: 5, title: "Elixir", content: "Built on Erlang VM for scalable applications." },
    { id: 24, userId: 5, title: "Erlang", content: "Used for distributed and fault-tolerant systems." },
    { id: 25, userId: 5, title: "Julia", content: "Designed for high-performance numerical analysis." },
    { id: 26, userId: 6, title: "Assembly", content: "Low-level language closely related to machine code." },
    { id: 27, userId: 6, title: "Bash", content: "Used for scripting in Unix-based systems." },
    { id: 28, userId: 6, title: "PowerShell", content: "Automation and configuration tool for Windows." },
    { id: 29, userId: 6, title: "Scratch", content: "Visual language for beginners and education." },
    { id: 30, userId: 6, title: "COBOL", content: "Used in legacy banking and business systems." },
    { id: 31, userId: 7, title: "Fortran", content: "Used in scientific and engineering calculations." },
    { id: 32, userId: 7, title: "Solidity", content: "Smart contract language for Ethereum blockchain." },
    { id: 33, userId: 7, title: "VBA", content: "Used for automation in Microsoft Office." },
    { id: 34, userId: 7, title: "Hack", content: "A language developed by Meta for HHVM." },
    { id: 35, userId: 7, title: "Nim", content: "Statically typed language with Python-like syntax." },
    { id: 36, userId: 8, title: "Crystal", content: "Ruby-inspired language with compiled performance." },
    { id: 37, userId: 8, title: "F#", content: "Functional-first language on the .NET platform." },
    { id: 38, userId: 8, title: "OCaml", content: "Used in academic and financial applications." },
    { id: 39, userId: 8, title: "Zig", content: "System programming language focused on simplicity." },
    { id: 40, userId: 8, title: "Prolog", content: "Logic programming language used in AI research." },
    { id: 41, userId: 9, title: "Scheme", content: "Minimalist dialect of Lisp." },
    { id: 42, userId: 9, title: "Lisp", content: "One of the oldest high-level programming languages." },
    { id: 43, userId: 9, title: "Smalltalk", content: "Pure object-oriented programming language." },
    { id: 44, userId: 9, title: "Red", content: "Designed for full-stack programming." },
    { id: 45, userId: 9, title: "KornShell", content: "Unix shell scripting language." },
    { id: 46, userId: 10, title: "Awk", content: "Pattern scanning and text processing language." },
    { id: 47, userId: 10, title: "PostScript", content: "Page description language for printing." },
    { id: 48, userId: 10, title: "WebAssembly", content: "Binary instruction format for web execution." },
    { id: 49, userId: 10, title: "ReasonML", content: "Functional language that compiles to JavaScript." },
    { id: 50, userId: 10, title: "Monkey C", content: "Used for Garmin device applications." },
    { id: 51, userId: 11, title: "Ring", content: "General-purpose language for simplicity." },
    { id: 52, userId: 11, title: "FoxPro", content: "Database-oriented programming language." },
    { id: 53, userId: 11, title: "Modula-2", content: "System programming language developed by Niklaus Wirth." },
    { id: 54, userId: 11, title: "ABAP", content: "Used in SAP enterprise software." },
    { id: 55, userId: 11, title: "GDScript", content: "Scripting language for Godot game engine." },
    { id: 56, userId: 12, title: "Q#", content: "Quantum programming language by Microsoft." },
    { id: 57, userId: 12, title: "Chapel", content: "Designed for parallel computing." },
    { id: 58, userId: 12, title: "Monkey", content: "Cross-platform game programming language." },
    { id: 59, userId: 12, title: "Io", content: "Prototype-based programming language." },
    { id: 60, userId: 12, title: "NATURAL", content: "Used with Adabas databases." },
    { id: 61, userId: 13, title: "OpenCL C", content: "Language for heterogeneous computing." },
    { id: 62, userId: 13, title: "ActionScript", content: "Used in Adobe Flash development." },
    { id: 63, userId: 13, title: "REBOL", content: "Language for data exchange and messaging." },
    { id: 64, userId: 13, title: "X++", content: "Used in Microsoft Dynamics AX." },
    { id: 65, userId: 13, title: "Oz", content: "Multiparadigm programming language." },
    { id: 66, userId: 14, title: "Squirrel", content: "Lightweight scripting language." },
    { id: 67, userId: 14, title: "Haxe", content: "Cross-platform language compiling to many targets." },
    { id: 68, userId: 14, title: "Powerscript", content: "Used in PowerBuilder applications." },
    { id: 69, userId: 14, title: "LiveScript", content: "Compiles to JavaScript with functional features." },
    { id: 70, userId: 14, title: "UnrealScript", content: "Game scripting language for Unreal Engine." },
    { id: 71, userId: 15, title: "RingScript", content: "Scripting extension of Ring language." },
    { id: 72, userId: 15, title: "SuperCollider", content: "Used for audio synthesis and music programming." },
    { id: 73, userId: 15, title: "Idris", content: "Dependently typed functional programming language." },
    { id: 74, userId: 15, title: "Janus", content: "Reversible programming language." },
    { id: 75, userId: 15, title: "MonkeyTalk", content: "Automation scripting language." },
    { id: 76, userId: 16, title: "Vala", content: "Designed to bring modern features to C." },
    { id: 77, userId: 16, title: "Euphoria", content: "Simple and easy-to-learn programming language." },
    { id: 78, userId: 16, title: "Korn", content: "Shell language for Unix systems." },
    { id: 79, userId: 16, title: "ColdFusion", content: "Rapid web application development language." },
    { id: 80, userId: 16, title: "OpenEdge ABL", content: "Business application programming language." },
    { id: 81, userId: 17, title: "RingVM", content: "Virtual machine for Ring language." },
    { id: 82, userId: 17, title: "Pawn", content: "Embedded scripting language." },
    { id: 83, userId: 17, title: "Groovy++", content: "Statically typed version of Groovy." },
    { id: 84, userId: 17, title: "Mercury", content: "Logic and functional programming language." },
    { id: 85, userId: 17, title: "Forth", content: "Stack-based programming language." },
    { id: 86, userId: 18, title: "Karel", content: "Educational language for beginners." },
    { id: 87, userId: 18, title: "Alice", content: "Object-based language for learning programming." },
    { id: 88, userId: 18, title: "RingPlus", content: "Extended version of Ring language." },
    { id: 89, userId: 18, title: "Icon", content: "High-level programming language for text processing." },
    { id: 90, userId: 18, title: "IoTScript", content: "Used for IoT device programming." },
    { id: 91, userId: 19, title: "MonkeyX", content: "Game programming language for multiple platforms." },
    { id: 92, userId: 19, title: "Seed7", content: "High-level extensible programming language." },
    { id: 93, userId: 19, title: "Nemerle", content: "Hybrid functional and object-oriented language." },
    { id: 94, userId: 19, title: "RingLang", content: "General-purpose programming language." },
    { id: 95, userId: 19, title: "OpenVMS DCL", content: "Command language for OpenVMS systems." },
    { id: 96, userId: 20, title: "SPL", content: "Stream processing language." },
    { id: 97, userId: 20, title: "IoLang", content: "Minimalist prototype-based language." },
    { id: 98, userId: 20, title: "MonkeyScript", content: "Scripting language for automation." },
    { id: 99, userId: 20, title: "RingSharp", content: "C# binding for Ring language." },
    { id: 100, userId: 20, title: "PseudoCode", content: "Used for algorithm design and learning." }
];

export let posts: Array<Ipost> = [
  {
    userId: 1,
    id: 1,
    title: "sunt aut facere repellat provident occaecati",
    body: "quia et suscipit suscipit recusandae consequuntur expedita"
  },
  {
    userId: 1,
    id: 2,
    title: "qui est esse",
    body: "est rerum tempore vitae sequi sint nihil reprehenderit"
  },
  {
    userId: 1,
    id: 3,
    title: "ea molestias quasi exercitationem",
    body: "et iusto sed quo iure voluptatem occaecati omnis nihil"
  },
  {
    userId: 1,
    id: 4,
    title: "eum et est occaecati",
    body: "ullam et saepe reiciendis voluptatem adipisci"
  },
  {
    userId: 1,
    id: 5,
    title: "nesciunt quas odio",
    body: "repudiandae veniam quaerat sunt sed alias aut"
  },
  {
    userId: 2,
    id: 6,
    title: "dolorem eum magni eos aperiam",
    body: "ut aspernatur corporis harum nihil quis provident"
  },
  {
    userId: 2,
    id: 7,
    title: "magnam facilis autem",
    body: "dolore placeat quibusdam ea quo vitae"
  },
  {
    userId: 2,
    id: 8,
    title: "dolorem dolore est ipsam",
    body: "dignissimos aperiam dolorem qui eum"
  },
  {
    userId: 2,
    id: 9,
    title: "nesciunt iure omnis dolorem tempora",
    body: "consectetur animi nesciunt iure dolore"
  },
  {
    userId: 2,
    id: 10,
    title: "optio molestias id quia eum",
    body: "quo et expedita modi cum officia vel magni"
  },
  {
    userId: 2,
    id: 11,
    title: "et ea vero quia laudantium autem",
    body: "delectus reiciendis molestiae occaecati non minima eveniet qui voluptatibus\naccusamus in eum beatae sit\nvel qui neque voluptates ut commodi qui incidunt\nut animi commodi"
  },
  {
    userId: 2,
    id: 12,
    title: "in quibusdam tempore odit est dolorem",
    body: "itaque id aut magnam\npraesentium quia et ea odit et ea voluptas et\nsapiente quia nihil amet occaecati quia id voluptatem\nincidunt ea est distinctio odio"
  },
  {
    userId: 2,
    id: 13,
    title: "dolorum ut in voluptas mollitia et saepe quo animi",
    body: "aut dicta possimus sint mollitia voluptas commodi quo doloremque\niste corrupti reiciendis voluptatem eius rerum\nsit cumque quod eligendi laborum minima\nperferendis recusandae assumenda consectetur porro architecto ipsum ipsam"
  },
  {
    userId: 2,
    id: 14,
    title: "voluptatem eligendi optio",
    body: "fuga et accusamus dolorum perferendis illo voluptas\nnon doloremque neque facere\nad qui dolorum molestiae beatae\nsed aut voluptas totam sit illum"
  },
  {
    userId: 2,
    id: 15,
    title: "eveniet quod temporibus",
    body: "reprehenderit quos placeat\nvelit minima officia dolores impedit repudiandae molestiae nam\nvoluptas recusandae quis delectus\nofficiis harum fugiat vitae"
  },
  {
    userId: 2,
    id: 16,
    title: "sint suscipit perspiciatis velit dolorum rerum ipsa laboriosam odio",
    body: "suscipit nam nisi quo aperiam aut\nasperiores eos fugit maiores voluptatibus quia\nvoluptatem quis ullam qui in alias quia est\nconsequatur magni mollitia accusamus ea nisi voluptate dicta"
  },
  {
    userId: 2,
    id: 17,
    title: "fugit voluptas sed molestias voluptatem provident",
    body: "eos voluptas et aut odit natus earum\naspernatur fuga molestiae ullam\ndeserunt ratione qui eos\nqui nihil ratione nemo velit ut aut id quo"
  },
  {
    userId: 2,
    id: 18,
    title: "voluptate et itaque vero tempora molestiae",
    body: "eveniet quo quis\nlaborum totam consequatur non dolor\nut et est repudiandae\nest voluptatem vel debitis et magnam"
  },
  {
    userId: 2,
    id: 19,
    title: "adipisci placeat illum aut reiciendis qui",
    body: "illum quis cupiditate provident sit magnam\nea sed aut omnis\nveniam maiores ullam consequatur atque\nadipisci quo iste expedita sit quos voluptas"
  },
  {
    userId: 2,
    id: 20,
    title: "doloribus ad provident suscipit at",
    body: "qui consequuntur ducimus possimus quisquam amet similique\nsuscipit porro ipsam amet\neos veritatis officiis exercitationem vel fugit aut necessitatibus totam\nomnis rerum consequatur expedita quidem cumque explicabo"
  }
];

export let fruits: Array<Ifruits> = [
  {
    name: "Apple",
    information: "Apples are rich in fiber and vitamin C and are good for heart health.",
    imageUrl: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce"
  },
  {
    name: "Banana",
    information: "Bananas are high in potassium and provide instant energy.",
    imageUrl: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGJhbmFuYXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Orange",
    information: "Oranges are an excellent source of vitamin C and antioxidants.",
    imageUrl: "https://images.unsplash.com/photo-1580052614034-c55d20bfee3b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8b3JhbmdlfGVufDB8fDB8fHww"
  },
  {
    name: "Mango",
    information: "Mangoes are known as the king of fruits and help improve digestion.",
    imageUrl: "https://images.unsplash.com/photo-1519096845289-95806ee03a1a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fG1hbmdvfGVufDB8fDB8fHww"
  },
  {
    name: "Strawberry",
    information: "Strawberries are rich in antioxidants and help control blood sugar.",
    imageUrl: "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2"
  },
  {
    name: "Grapes",
    information: "Grapes contain resveratrol which supports heart health.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1724250449759-f9bbb5fd4f63?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Z3JhcGVzfGVufDB8fDB8fHww"
  },
  {
    name: "Pineapple",
    information: "Pineapples aid digestion and are rich in vitamin C.",
    imageUrl: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba"
  },
  {
    name: "Watermelon",
    information: "Watermelon helps keep the body hydrated and is low in calories.",
    imageUrl: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2F0ZXJtZWxvbnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Papaya",
    information: "Papaya improves digestion and supports immune health.",
    imageUrl: "https://images.unsplash.com/photo-1526318472351-c75fcf070305?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFwYXlhfGVufDB8fDB8fHww"
  },
  {
    name: "Kiwi",
    information: "Kiwi is rich in vitamin C and helps improve digestion.",
    imageUrl: "https://plus.unsplash.com/premium_photo-1671379487961-0da655f63015?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGtpd2l8ZW58MHx8MHx8fDA%3D"
  }
];

export let products: Array<Iproducts> = [
  {
    name: "Wireless Headphones",
    information: "High-quality wireless headphones with noise cancellation and long battery life.",
    imageUrl: "https://images.unsplash.com/photo-1637780852590-8ab27248ec41?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww"
  },
  {
    name: "Smartphone",
    information: "Latest smartphone with high-resolution camera and fast performance.",
    imageUrl: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    name: "Laptop",
    information: "Lightweight laptop suitable for work, study, and entertainment.",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    name: "Smart Watch",
    information: "Smartwatch with health tracking, notifications, and fitness features.",
    imageUrl: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
  },
  {
    name: "Bluetooth Speaker",
    information: "Portable Bluetooth speaker with deep bass and waterproof design.",
    imageUrl: "https://images.unsplash.com/photo-1582978571763-2d039e56f0c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Ymx1ZXRvb3RoJTIwc3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "DSLR Camera",
    information: "Professional DSLR camera for high-quality photography and videos.",
    imageUrl: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHNsciUyMGNhbWVyYXxlbnwwfHwwfHx8MA%3D%3D"
  },
  {
    name: "Gaming Mouse",
    information: "Ergonomic gaming mouse with customizable buttons and RGB lighting.",
    imageUrl: "https://images.unsplash.com/photo-1616296425622-4560a2ad83de?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D"
  },
  {
    name: "Mechanical Keyboard",
    information: "Mechanical keyboard with tactile keys and durable build quality.",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    name: "Tablet",
    information: "Slim tablet ideal for reading, browsing, and multimedia consumption.",
    imageUrl: "https://images.unsplash.com/photo-1542751110-97427bbecf20"
  },
  {
    name: "Wireless Charger",
    information: "Fast wireless charger compatible with multiple devices.",
    imageUrl: "https://images.unsplash.com/photo-1603791440384-56cd371ee9a7"
  }
];