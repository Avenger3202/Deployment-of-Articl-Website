# 📊 Sample Data for Google Sheets

Copy and paste this data into your Google Sheets to test the frontend.

## Sheet 1: `articles`

### Headers (Row 1):
```
id	title	summary	content	imageUrl	category	tags	sourceUrl	status	author	slug	readingTime	publishedAt	createdAt	updatedAt	featured
```

### Sample Data (Rows 2-4):

**Row 2:**
```
1	AI Revolution: GPT-4 Changes Everything	Discover how GPT-4 is transforming the tech industry with unprecedented capabilities in natural language processing and reasoning.	# AI Revolution: GPT-4 Changes Everything\n\nArtificial Intelligence has taken a massive leap forward with the release of GPT-4. This groundbreaking model demonstrates remarkable improvements in understanding context, generating human-like text, and solving complex problems.\n\n## Key Features\n\n- Enhanced reasoning capabilities\n- Multimodal understanding (text and images)\n- Improved accuracy and reliability\n- Better context retention\n\n## Impact on Industries\n\nGPT-4 is already making waves across multiple sectors:\n\n1. **Healthcare**: Assisting in diagnosis and treatment planning\n2. **Education**: Personalized learning experiences\n3. **Business**: Automated customer service and content creation\n4. **Research**: Accelerating scientific discoveries\n\n## The Future\n\nAs AI continues to evolve, we can expect even more impressive capabilities. The key is to harness this technology responsibly while addressing ethical concerns.\n\nStay tuned for more updates on this exciting development!	https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800	AI	["ai","gpt","machine-learning"]	https://openai.com	published	Tech Editor	ai-revolution-gpt4	5	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z	TRUE
```

**Row 3:**
```
2	Web3 and Blockchain: The Future of Internet	Explore how Web3 and blockchain technology are reshaping the internet, creating new opportunities for decentralization and user ownership.	# Web3 and Blockchain: The Future of Internet\n\nWeb3 represents the next evolution of the internet, built on blockchain technology and emphasizing decentralization, user ownership, and transparency.\n\n## What is Web3?\n\nWeb3 is a vision for a new iteration of the World Wide Web based on blockchain technology, incorporating concepts such as decentralization and token-based economics.\n\n## Key Components\n\n- **Decentralization**: No single entity controls the network\n- **Cryptocurrency**: Native digital currencies for transactions\n- **Smart Contracts**: Self-executing contracts with terms directly written into code\n- **NFTs**: Unique digital assets representing ownership\n\n## Real-World Applications\n\n1. Decentralized Finance (DeFi)\n2. Digital Identity Management\n3. Supply Chain Tracking\n4. Gaming and Virtual Worlds\n\n## Challenges Ahead\n\nWhile promising, Web3 faces challenges including scalability, energy consumption, and regulatory uncertainty. However, ongoing innovations continue to address these issues.\n\nThe future of the internet is being built today!	https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800	Blockchain	["web3","blockchain","crypto"]	https://ethereum.org	published	Crypto Analyst	web3-blockchain-future	7	2024-01-14T14:30:00Z	2024-01-14T14:30:00Z	2024-01-14T14:30:00Z	TRUE
```

**Row 4:**
```
3	Quantum Computing Breakthrough	Scientists achieve major milestone in quantum computing, bringing us closer to solving previously impossible problems.	# Quantum Computing Breakthrough\n\nResearchers have announced a significant breakthrough in quantum computing that could revolutionize fields from cryptography to drug discovery.\n\n## The Achievement\n\nA team of scientists has successfully demonstrated quantum supremacy with a 1000-qubit quantum computer, performing calculations that would take classical computers thousands of years.\n\n## Why It Matters\n\nQuantum computers leverage quantum mechanics to process information in fundamentally different ways:\n\n- **Superposition**: Qubits can exist in multiple states simultaneously\n- **Entanglement**: Qubits can be correlated in ways impossible for classical bits\n- **Quantum Interference**: Amplifying correct answers while canceling wrong ones\n\n## Potential Applications\n\n1. **Drug Discovery**: Simulating molecular interactions\n2. **Cryptography**: Breaking current encryption methods\n3. **Optimization**: Solving complex logistics problems\n4. **Climate Modeling**: More accurate weather predictions\n\n## Timeline\n\nExperts predict practical quantum computers for specific applications within 5-10 years, though general-purpose quantum computing may take longer.\n\nThis is just the beginning of the quantum revolution!	https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800	Quantum	["quantum","computing","science"]	https://research.ibm.com	published	Science Writer	quantum-computing-breakthrough	6	2024-01-13T09:00:00Z	2024-01-13T09:00:00Z	2024-01-13T09:00:00Z	FALSE
```

---

## Sheet 2: `learning_paths`

### Headers (Row 1):
```
id	slug	title	description	skillLevel	icon	color	totalLessons	estimatedHours	published	order	createdAt	updatedAt
```

### Sample Data (Rows 2-4):

**Row 2:**
```
1	intro-to-react	Introduction to React	Master the fundamentals of React and build modern web applications with confidence.	beginner	Code	blue	5	10	TRUE	1	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 3:**
```
2	python-basics	Python Programming Basics	Learn Python from scratch and start your programming journey with one of the most popular languages.	beginner	Terminal	green	8	15	TRUE	2	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 4:**
```
3	advanced-javascript	Advanced JavaScript	Deep dive into advanced JavaScript concepts including closures, promises, and async programming.	advanced	Zap	purple	10	20	TRUE	3	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

---

## Sheet 3: `lessons`

### Headers (Row 1):
```
id	slug	title	description	skillLevel	estimatedTime	pathId	order	content	objectives	prerequisites	nextLessonId	published	publishedAt	imageUrl	createdAt	updatedAt
```

### Sample Data (Rows 2-6):

**Row 2:**
```
1	react-intro	What is React?	Learn what React is and why it's one of the most popular JavaScript libraries for building user interfaces.	beginner	30	1	1	# What is React?\n\nReact is a JavaScript library for building user interfaces, particularly single-page applications. It was developed by Facebook and is now maintained by Facebook and a community of developers.\n\n## Key Concepts\n\n### Components\nReact applications are built using components - reusable pieces of UI that can be composed together.\n\n### Virtual DOM\nReact uses a virtual DOM to efficiently update the actual DOM, making applications fast and responsive.\n\n### JSX\nJSX is a syntax extension that allows you to write HTML-like code in JavaScript.\n\n## Why React?\n\n1. **Component-Based**: Build encapsulated components that manage their own state\n2. **Declarative**: Design simple views for each state in your application\n3. **Learn Once, Write Anywhere**: Use React for web, mobile (React Native), and more\n\n## Getting Started\n\nIn the next lesson, we'll set up your development environment and create your first React component!	["Understand what React is","Learn about components","Understand the Virtual DOM","Know why React is popular"]	[]	2	TRUE	2024-01-15T10:00:00Z	https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 3:**
```
2	react-setup	Setting Up React	Set up your development environment and create your first React application using Create React App.	beginner	45	1	2	# Setting Up React\n\nLet's get your development environment ready for React development.\n\n## Prerequisites\n\nYou'll need:\n- Node.js (version 14 or higher)\n- npm or yarn package manager\n- A code editor (VS Code recommended)\n\n## Installation Steps\n\n### 1. Install Node.js\nDownload and install Node.js from nodejs.org\n\n### 2. Create React App\nRun this command in your terminal:\n```bash\nnpx create-react-app my-first-app\ncd my-first-app\nnpm start\n```\n\n### 3. Project Structure\nYour new React app will have this structure:\n```\nmy-first-app/\n├── node_modules/\n├── public/\n├── src/\n│   ├── App.js\n│   ├── index.js\n│   └── ...\n├── package.json\n└── README.md\n```\n\n## Understanding the Files\n\n- **src/index.js**: Entry point of your application\n- **src/App.js**: Main component\n- **public/index.html**: HTML template\n\n## Next Steps\n\nNow that your environment is set up, we'll create your first component in the next lesson!	["Install Node.js and npm","Create a React application","Understand project structure","Run the development server"]	["1"]	3	TRUE	2024-01-15T10:00:00Z	https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 4:**
```
3	python-intro	Introduction to Python	Discover Python, one of the most versatile and beginner-friendly programming languages in the world.	beginner	30	2	1	# Introduction to Python\n\nPython is a high-level, interpreted programming language known for its simplicity and readability.\n\n## Why Python?\n\n### Easy to Learn\nPython's syntax is clear and intuitive, making it perfect for beginners.\n\n### Versatile\nUse Python for:\n- Web development\n- Data science\n- Machine learning\n- Automation\n- Game development\n\n### Powerful Libraries\nPython has extensive libraries for almost any task you can imagine.\n\n## Your First Python Program\n\n```python\nprint("Hello, World!")\n```\n\nThat's it! This simple line prints text to the screen.\n\n## Python Basics\n\n### Variables\n```python\nname = "Alice"\nage = 25\nheight = 5.6\n```\n\n### Data Types\n- Strings: `"Hello"`\n- Integers: `42`\n- Floats: `3.14`\n- Booleans: `True`, `False`\n\n## What's Next?\n\nIn the following lessons, we'll dive deeper into Python's features and build real projects!	["Understand what Python is","Learn basic syntax","Write your first program","Understand data types"]	[]	4	TRUE	2024-01-15T10:00:00Z	https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=800	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 5:**
```
4	javascript-closures	Understanding Closures	Master one of JavaScript's most powerful features - closures and lexical scope.	advanced	60	3	1	# Understanding Closures\n\nClosures are one of the most powerful and often misunderstood features in JavaScript.\n\n## What is a Closure?\n\nA closure is a function that has access to variables in its outer (enclosing) lexical scope, even after the outer function has returned.\n\n## Example\n\n```javascript\nfunction outer() {\n  const message = "Hello";\n  \n  function inner() {\n    console.log(message); // Can access 'message'\n  }\n  \n  return inner;\n}\n\nconst myFunction = outer();\nmyFunction(); // Prints: "Hello"\n```\n\n## Why Closures Matter\n\n### 1. Data Privacy\n```javascript\nfunction createCounter() {\n  let count = 0;\n  \n  return {\n    increment: () => ++count,\n    decrement: () => --count,\n    getCount: () => count\n  };\n}\n\nconst counter = createCounter();\ncounter.increment(); // 1\ncounter.increment(); // 2\n```\n\n### 2. Function Factories\n```javascript\nfunction multiplier(factor) {\n  return (number) => number * factor;\n}\n\nconst double = multiplier(2);\nconst triple = multiplier(3);\n\ndouble(5); // 10\ntriple(5); // 15\n```\n\n## Common Pitfalls\n\nBe careful with closures in loops - they can capture variables in unexpected ways!\n\n## Practice\n\nTry creating your own closures to solidify your understanding!	["Understand what closures are","Learn lexical scope","Create private variables","Build function factories"]	[]	5	TRUE	2024-01-15T10:00:00Z	https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

**Row 6:**
```
5	react-components	Creating Components	Learn how to create and use React components to build reusable UI elements.	beginner	40	1	3	# Creating Components\n\nComponents are the building blocks of React applications.\n\n## Function Components\n\nThe modern way to create components:\n\n```javascript\nfunction Welcome(props) {\n  return <h1>Hello, {props.name}!</h1>;\n}\n```\n\n## Using Components\n\n```javascript\nfunction App() {\n  return (\n    <div>\n      <Welcome name="Alice" />\n      <Welcome name="Bob" />\n    </div>\n  );\n}\n```\n\n## Props\n\nProps (properties) are how you pass data to components:\n\n```javascript\nfunction UserCard({ name, email, avatar }) {\n  return (\n    <div className="card">\n      <img src={avatar} alt={name} />\n      <h2>{name}</h2>\n      <p>{email}</p>\n    </div>\n  );\n}\n```\n\n## Component Composition\n\nBuild complex UIs by composing simple components:\n\n```javascript\nfunction UserList({ users }) {\n  return (\n    <div>\n      {users.map(user => (\n        <UserCard key={user.id} {...user} />\n      ))}\n    </div>\n  );\n}\n```\n\n## Best Practices\n\n1. Keep components small and focused\n2. Use descriptive names\n3. Extract reusable logic\n4. Follow the single responsibility principle\n\n## Next Up\n\nIn the next lesson, we'll learn about state and how to make components interactive!	["Create function components","Use props effectively","Compose components","Follow best practices"]	["1","2"]		TRUE	2024-01-15T10:00:00Z	https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800	2024-01-15T10:00:00Z	2024-01-15T10:00:00Z
```

---

## Sheet 4: `newsletter_subscribers`

### Headers (Row 1):
```
id	email	subscribedAt	status	unsubscribedAt
```

### Sample Data (Rows 2-3):

**Row 2:**
```
1	test@example.com	2024-01-15T10:00:00Z	active	
```

**Row 3:**
```
2	demo@example.com	2024-01-14T15:30:00Z	active	
```

---

## 📝 How to Add This Data

### Method 1: Copy-Paste (Recommended)

1. **For each sheet:**
   - Copy the headers row
   - Paste into row 1 of the sheet
   - Copy each data row
   - Paste into rows 2, 3, 4, etc.

2. **Important:** Make sure to paste as **plain text** (not formatted)
   - In Google Sheets: Edit → Paste special → Paste values only
   - Or use: Cmd+Shift+V (Mac) or Ctrl+Shift+V (Windows)

### Method 2: Type Manually

If copy-paste doesn't work well, you can type the data manually. The most important fields are:
- **id**: Just use 1, 2, 3, etc.
- **title**: Any title you want
- **status/published**: Must be "published" or "TRUE"
- **slug**: lowercase-with-dashes

### After Adding Data

1. **Test the API:**
   ```bash
   curl http://localhost:3000/api/articles
   curl http://localhost:3000/api/learning-paths
   curl http://localhost:3000/api/lessons
   ```

2. **Refresh the frontend:**
   - Homepage: http://localhost:8080
   - Learning: http://localhost:8080/learn

3. **You should see:**
   - 3 articles on the homepage
   - 3 learning paths on /learn page
   - Lessons when you click on a learning path

## 🎨 Customization Tips

Feel free to customize:
- **Images**: Replace URLs with your own images
- **Content**: Edit the markdown content
- **Titles**: Make them more relevant to your needs
- **Categories**: Add your own categories

## ⚠️ Important Notes

1. **Tab-separated**: The data above is tab-separated (use Tab key between columns)
2. **Line breaks**: In content, use `\n` for line breaks
3. **JSON arrays**: Tags and objectives use JSON format: `["item1","item2"]`
4. **Dates**: Use ISO format: `2024-01-15T10:00:00Z`

## 🆘 Troubleshooting

If data doesn't show:
- Check that `status` is "published" (for articles)
- Check that `published` is "TRUE" (for learning paths and lessons)
- Make sure there are no empty rows between header and data
- Verify sheet names are exactly: `articles`, `learning_paths`, `lessons`, `newsletter_subscribers`
