import { User, MCQ, DSAProblem, QuizCategory } from '../types';


const oopsMcqsData: Omit<MCQ, 'id' | 'category'>[] = [
    { question: "Which of the following is not an OOPS concept?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Compilation"], correctAnswer: "Compilation" },
    { question: "Which concept allows you to define a new class based on an existing class?", options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"], correctAnswer: "Inheritance" },
    { question: "What is the mechanism of binding code and data together into a single unit?", options: ["Encapsulation", "Inheritance", "Polymorphism", "Abstraction"], correctAnswer: "Encapsulation" },
    { question: "Which OOPS concept is about having many forms?", options: ["Inheritance", "Encapsulation", "Polymorphism", "Abstraction"], correctAnswer: "Polymorphism" },
    { question: "What is an object?", options: ["A blueprint for a class", "An instance of a class", "A function", "A data type"], correctAnswer: "An instance of a class" },
    { question: "Which keyword is used to create an instance of a class?", options: ["new", "create", "instance", "object"], correctAnswer: "new" },
    { question: "What is a constructor?", options: ["A method to destroy an object", "A special method to initialize an object", "A regular method of a class", "A keyword"], correctAnswer: "A special method to initialize an object" },
    { question: "Which principle is about hiding implementation details and showing only functionality?", options: ["Encapsulation", "Inheritance", "Abstraction", "Polymorphism"], correctAnswer: "Abstraction" },
    { question: "Method Overloading is an example of:", options: ["Runtime Polymorphism", "Compile-time Polymorphism", "Inheritance", "Encapsulation"], correctAnswer: "Compile-time Polymorphism" },
    { question: "Method Overriding is an example of:", options: ["Runtime Polymorphism", "Compile-time Polymorphism", "Abstraction", "Encapsulation"], correctAnswer: "Runtime Polymorphism" },
    { question: "A class that cannot be instantiated is called?", options: ["Parent Class", "Abstract Class", "Final Class", "Subclass"], correctAnswer: "Abstract Class" },
    { question: "Which access modifier provides the widest accessibility?", options: ["private", "protected", "public", "default"], correctAnswer: "public" },
    { question: "An interface can contain:", options: ["Only method implementations", "Only abstract methods and final variables", "Only final variables", "Only public methods"], correctAnswer: "Only abstract methods and final variables" },
    { question: "Which relationship is represented by Inheritance?", options: ["Is-A", "Has-A", "Part-of", "Uses-A"], correctAnswer: "Is-A" },
    { question: "Which relationship is represented by Composition?", options: ["Is-A", "Has-A", "Belongs-To", "Is-Like"], correctAnswer: "Has-A" },
    { question: "What is a destructor used for?", options: ["To initialize an object", "To delete a file", "To release resources held by an object", "To create a copy of an object"], correctAnswer: "To release resources held by an object" },
    { question: "What is dynamic binding?", options: ["Method call resolved at compile time", "Method call resolved at run time", "Variable declaration", "Object creation"], correctAnswer: "Method call resolved at run time" },
    { question: "Which of these is not a pillar of OOP?", options: ["Inheritance", "Encapsulation", "Concurrency", "Polymorphism"], correctAnswer: "Concurrency" },
    { question: "A class that is inherited by another class is called a:", options: ["Subclass", "Superclass", "Derived class", "Child class"], correctAnswer: "Superclass" },
    { question: "Can we have more than one constructor in a class?", options: ["No", "Yes", "Only if they have different names", "Only one is allowed per class"], correctAnswer: "Yes" }
];

const dsaMcqsData: Omit<MCQ, 'id' | 'category'>[] = [
    { question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], correctAnswer: "O(log n)" },
    { question: "Which data structure uses LIFO (Last-In, First-Out)?", options: ["Queue", "Stack", "Heap", "Linked List"], correctAnswer: "Stack" },
    { question: "Which data structure uses FIFO (First-In, First-Out)?", options: ["Stack", "Queue", "Tree", "Graph"], correctAnswer: "Queue" },
    { question: "What is a leaf node in a tree?", options: ["The root node", "A node with at least one child", "A node with no children", "The node with the highest value"], correctAnswer: "A node with no children" },
    { question: "Which sorting algorithm has O(n log n) average and worst-case time complexity?", options: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Merge Sort"], correctAnswer: "Merge Sort" },
    { question: "What is the worst-case time complexity of Quick Sort?", options: ["O(n log n)", "O(n^2)", "O(n)", "O(log n)"], correctAnswer: "O(n^2)" },
    { question: "Which of the following is a non-linear data structure?", options: ["Array", "Stack", "Queue", "Tree"], correctAnswer: "Tree" },
    { question: "A hash table has a worst-case search time complexity of:", options: ["O(1)", "O(log n)", "O(n)", "O(n^2)"], correctAnswer: "O(n)" },
    { question: "In a pre-order traversal of a binary tree, the root is visited:", options: ["First", "Last", "In-between left and right subtrees", "Twice"], correctAnswer: "First" },
    { question: "Which data structure is best for implementing a priority queue?", options: ["Array", "Linked List", "Stack", "Heap"], correctAnswer: "Heap" },
    { question: "What is the space complexity of an in-place sorting algorithm?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], correctAnswer: "O(1)" },
    { question: "A directed graph with no directed cycles is called a:", options: ["Complete Graph", "Directed Acyclic Graph (DAG)", "Bipartite Graph", "Tree"], correctAnswer: "Directed Acyclic Graph (DAG)" },
    { question: "Which of the following algorithms is a 'divide and conquer' algorithm?", options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"], correctAnswer: "Merge Sort" },
    { question: "Dijkstra's algorithm is used to solve:", options: ["All pairs shortest path problem", "Single source shortest path problem", "Minimum spanning tree problem", "Maximum flow problem"], correctAnswer: "Single source shortest path problem" },
    { question: "What is a 'stable' sorting algorithm?", options: ["It works for any type of data", "It maintains the relative order of equal elements", "It has O(n log n) complexity", "It does not use extra space"], correctAnswer: "It maintains the relative order of equal elements" },
    { question: "Which of the following is not a stable sorting algorithm?", options: ["Merge Sort", "Bubble Sort", "Insertion Sort", "Heap Sort"], correctAnswer: "Heap Sort" },
    { question: "The operation of processing each element in a list is known as:", options: ["Sorting", "Merging", "Traversal", "Searching"], correctAnswer: "Traversal" },
    { question: "In a max-heap, the parent node is always:", options: ["Less than or equal to its children", "Greater than or equal to its children", "Equal to its left child", "Equal to its right child"], correctAnswer: "Greater than or equal to its children" },
    { question: "What is the best-case time complexity for finding an element in a hash table?", options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], correctAnswer: "O(1)" },
    { question: "Adjacency matrix representation of a graph with V vertices requires space of:", options: ["O(V+E)", "O(V*E)", "O(V^2)", "O(E^2)"], correctAnswer: "O(V^2)" }
];

const oopsMcqs: MCQ[] = oopsMcqsData.map((mcq, i) => ({ ...mcq, id: `oops-${i + 1}`, category: QuizCategory.OOPs }));
const dsaMcqs: MCQ[] = dsaMcqsData.map((mcq, i) => ({ ...mcq, id: `dsa-${i + 1}`, category: QuizCategory.DSA }));


const generateDsaProblems = (count: number): DSAProblem[] => {
    const topics = ['Arrays', 'Strings', 'Linked List', 'Trees', 'Graphs', 'Dynamic Programming'];
    const difficulties: ('Easy' | 'Medium' | 'Hard')[] = ['Easy', 'Medium', 'Hard'];
    return Array.from({ length: count }, (_, i) => ({
        id: `dsa-problem-${i + 1}`,
        title: `Problem ${i + 1}: ${topics[i % topics.length]} Challenge`,
        topic: topics[i % topics.length],
        difficulty: difficulties[i % difficulties.length],
        link: `https://leetcode.com/problems/two-sum/`, 
    }));
};

let users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
let mcqs: MCQ[] = [...oopsMcqs, ...dsaMcqs];
let dsaProblems: DSAProblem[] = generateDsaProblems(500);

const saveUsers = () => {
    localStorage.setItem('users', JSON.stringify(users));
};


const simulateDelay = <T,>(data: T): Promise<T> => {
    return new Promise(resolve => setTimeout(() => resolve(data), 500));
};

export const api = {
    register: async (username: string, email: string, password: string): Promise<{ user: User; token: string }> => {
        if (users.find(u => u.email === email)) {
            throw new Error('User with this email already exists.');
        }
        const newUser: User = {
            id: `user-${Date.now()}`,
            username,
            email,
            score: 0,
            mcqsSolved: 0,
            dsaSolved: 0,
        };
        users.push(newUser);
        saveUsers();
        const token = `mock-jwt-token-for-${newUser.id}`;
        return simulateDelay({ user: newUser, token });
    },

    login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
        const user = users.find(u => u.email === email);
        if (!user) {
            throw new Error('Invalid email or password.');
        }
        const token = `mock-jwt-token-for-${user.id}`;
        return simulateDelay({ user, token });
    },

    getProfile: async (token: string): Promise<User> => {
        const userId = token.replace('mock-jwt-token-for-', '');
        const user = users.find(u => u.id === userId);
        if (!user) {
            throw new Error('User not found.');
        }
        return simulateDelay(user);
    },

    getMcqs: async (category: QuizCategory, page: number, limit: number): Promise<{ questions: MCQ[], total: number }> => {
        const categoryMcqs = mcqs.filter(mcq => mcq.category === category);
        const shuffled = [...categoryMcqs].sort(() => 0.5 - Math.random());
        const paginated = shuffled.slice((page - 1) * limit, page * limit);
        return simulateDelay({ questions: paginated, total: categoryMcqs.length });
    },

    getDsaProblems: async (page: number, limit: number): Promise<{ problems: DSAProblem[], total: number }> => {
        const paginatedProblems = dsaProblems.slice((page - 1) * limit, page * limit);
        return simulateDelay({ problems: paginatedProblems, total: dsaProblems.length });
    },

    updateScore: async (userId: string, points: number, type: 'mcq' | 'dsa'): Promise<User> => {
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex === -1) {
            throw new Error('User not found.');
        }
        users[userIndex].score += points;
        if (type === 'mcq') {
            users[userIndex].mcqsSolved += 1;
        } else {
            users[userIndex].dsaSolved += 1;
        }
        saveUsers();
        return simulateDelay(users[userIndex]);
    },

    getLeaderboard: async (): Promise<User[]> => {
        const sortedUsers = [...users].sort((a, b) => b.score - a.score);
        return simulateDelay(sortedUsers);
    },
};
