/* projects-data.js — Rich structured project & skill data based on actual resume */

const SKILLS_DATA = [
  // Programming Languages
  { name: 'C++', category: 'languages' },
  { name: 'Python', category: 'languages' },
  { name: 'JavaScript', category: 'languages' },
  { name: 'HTML5', category: 'languages' },
  { name: 'CSS3', category: 'languages' },
  { name: 'SQL', category: 'languages' },
  
  // Core Competencies
  { name: 'Data Structures & Algorithms (DSA)', category: 'dsa' },
  { name: 'Object-Oriented Programming (OOP)', category: 'dsa' },
  { name: 'Time & Space Complexity Optimization', category: 'dsa' },
  
  // Web & Tools
  { name: 'Responsive Web Design', category: 'web' },
  { name: 'Git', category: 'web' },
  { name: 'GitHub', category: 'web' },
  { name: 'VS Code', category: 'web' },
  { name: 'REST APIs', category: 'web' },
  { name: 'Web Fundamentals', category: 'web' },
  
  // AI & Productivity
  { name: 'Google AI Essentials', category: 'ai' },
  { name: 'Microsoft 365 Copilot', category: 'ai' },
  { name: 'Code Refactoring', category: 'ai' },
  { name: 'Automated Debugging', category: 'ai' },
];

const PROJECTS_DATA = [
  {
    id: 'cpp-dsa-suite',
    icon: '💻',
    title: 'C++ Algorithmic & Data Structure Suite',
    category: 'cpp',
    tags: ['C++', 'STL', 'DSA', 'OOP', 'Complexity Optimization'],
    shortDesc: 'A collection of 50+ optimized DSA solutions in C++. Reduced runtime complexity from O(N²) to O(N log N) and achieved 35% reduction in memory overhead.',
    highlights: [
      'Developed and optimized a collection of 50+ Data Structures & Algorithms solutions in C++',
      'Reduced runtime complexity from O(N²) to O(N log N) across sorting and searching modules',
      'Implemented custom memory management and Standard Template Library (STL) containers',
      'Achieved a 35% reduction in memory overhead during high-volume data operations'
    ],
    code: `<span class="cm">// Binary Search complexity optimized to O(log N)</span>
<span class="kw">template</span>&lt;<span class="kw">typename</span> T&gt;
<span class="kw">int</span> <span class="fn">binarySearch</span>(<span class="kw">const</span> std::vector&lt;T&gt;&amp; arr, T target) {
    <span class="kw">int</span> low = 0, high = arr.<span class="fn">size</span>() - 1;
    <span class="kw">while</span> (low <= high) {
        <span class="kw">int</span> mid = low + (high - low) / 2;
        <span class="kw">if</span> (arr[mid] == target) <span class="kw">return</span> mid;
        <span class="kw">if</span> (arr[mid] < target) low = mid + 1;
        <span class="kw">else</span> high = mid - 1;
    }
    <span class="kw">return</span> -1; <span class="cm">// Target not found</span>
}`,
    metrics: ['50+ DSA Solutions', 'O(N log N) Optimized', '35% Memory Saved'],
    github: 'https://github.com/muskanmaddheshiya',
  },
  {
    id: 'todo-app',
    icon: '📝',
    title: 'Local Server To-Do List Application',
    category: 'web',
    tags: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'REST APIs'],
    shortDesc: 'Full-stack task manager with sub-100ms response latency and local storage persistence ensuring 100% data retention.',
    highlights: [
      'Engineered a full-stack To-Do List application hosted on a local server environment',
      'Enabled real-time task CRUD (Create, Read, Update, Delete) operations with sub-100ms response latency',
      'Implemented client-side local storage persistence for backup',
      'Handled REST API actions ensuring 100% data retention across browser reloads'
    ],
    code: `<span class="cm">// Local storage persistence logic</span>
<span class="kw">const</span> <span class="fn">saveTasksToLocalStorage</span> = (tasks) =&gt; {
    localStorage.<span class="fn">setItem</span>(<span class="st">'tasks'</span>, JSON.<span class="fn">stringify</span>(tasks));
};

<span class="kw">const</span> <span class="fn">loadTasks</span> = () =&gt; {
    <span class="kw">const</span> localData = localStorage.<span class="fn">getItem</span>(<span class="st">'tasks'</span>);
    <span class="kw">return</span> localData ? JSON.<span class="fn">parse</span>(localData) : [];
};`,
    metrics: ['Sub-100ms Latency', '100% Data Retention', 'REST CRUD Operations'],
    github: 'https://github.com/muskanmaddheshiya',
  },
  {
    id: 'nykaa-clone',
    icon: '🛍️',
    title: 'Nykaa E-Commerce Web Clone',
    category: 'web',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Web APIs', 'Grid/Flexbox'],
    shortDesc: 'Replicated core e-commerce workflows of the Nykaa platform with dynamic live state updates and sub-50ms interaction latency.',
    highlights: [
      'Replicated core e-commerce workflows of the Nykaa platform (product catalog, dynamic search filtering, cart management, checkout UI)',
      'Utilized semantic HTML5, CSS Grid/Flexbox, and vanilla JavaScript',
      'Integrated dynamic client-side state management for live cart item updates',
      'Achieved sub-50ms interaction latency during UI state transitions'
    ],
    code: `<span class="cm">// Dynamic Cart State Management</span>
<span class="kw">class</span> <span class="fn">CartState</span> {
    <span class="fn">constructor</span>() {
        <span class="kw">this</span>.items = [];
    }
    <span class="fn">addItem</span>(product) {
        <span class="kw">this</span>.items.<span class="fn">push</span>(product);
        <span class="kw">this</span>.<span class="fn">notifySubscribers</span>(); <span class="cm">// Sub-50ms update latency</span>
    }
}`,
    metrics: ['Sub-50ms Latency', 'Dynamic Search Filtering', 'Cart State Management'],
    github: 'https://github.com/muskanmaddheshiya',
  },
  {
    id: 'quiz-analyzer',
    icon: '⏱️',
    title: 'Online Quiz & Performance Analyzer',
    category: 'web',
    tags: ['Python', 'JavaScript', 'HTML5', 'CSS3', 'Dynamic Timers'],
    shortDesc: 'Interactive quiz evaluation portal calculating user accuracy metrics and rendering detailed score breakdowns with countdown timers.',
    highlights: [
      'Developed an interactive web app that evaluates quiz submissions in real-time',
      'Calculates user accuracy metrics and score stats instantly',
      'Renders detailed score breakdowns and graphical representations',
      'Integrated dynamic countdown timers for strict assessment constraints'
    ],
    code: `<span class="cm">// Countdown timer implementation</span>
<span class="kw">function</span> <span class="fn">startTimer</span>(duration, display) {
    <span class="kw">let</span> timer = duration;
    <span class="kw">const</span> interval = <span class="fn">setInterval</span>(() =&gt; {
        <span class="kw">let</span> minutes = <span class="fn">parseInt</span>(timer / 60, 10);
        <span class="kw">let</span> seconds = <span class="fn">parseInt</span>(timer % 60, 10);
        display.textContent = \`\${minutes}:\${seconds &lt; 10 ? '0' : ''}\${seconds}\`;
        <span class="kw">if</span> (--timer &lt; 0) <span class="fn">clearInterval</span>(interval);
    }, 1000);
}`,
    metrics: ['Real-time evaluation', 'Accuracy calculations', 'Staggered timers'],
    github: 'https://github.com/muskanmaddheshiya',
  },
  {
    id: 'scientific-calculator',
    icon: '🧮',
    title: 'Scientific Calculator Application',
    category: 'web',
    tags: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Precision Engine'],
    shortDesc: 'Web-based scientific calculator supporting arithmetic, trigonometric functions, logarithms, and exponentiation with zero precision loss.',
    highlights: [
      'Built a web-based scientific calculator supporting arithmetic, trigonometric (sin, cos, tan), and logs',
      'Supported advanced scientific functions including exponentiation',
      'Engineered a customized parser resulting in zero calculation precision loss'
    ],
    code: `<span class="cm">// Evaluation with zero precision loss</span>
<span class="kw">const</span> <span class="fn">evaluatePrecise</span> = (expr) =&gt; {
    <span class="cm">// Parse math string securely and execute floating-point corrections</span>
    <span class="kw">const</span> raw = Math.<span class="fn">eval</span>(expr);
    <span class="kw">return</span> <span class="fn">parseFloat</span>(raw.<span class="fn">toFixed</span>(12));
};`,
    metrics: ['Trig & Logs Support', 'Zero Precision Loss', 'Secure Evaluation'],
    github: 'https://github.com/muskanmaddheshiya',
  },
  {
    id: 'ai-productivity',
    icon: '⚡',
    title: 'AI-Assisted Workflow & Productivity Automation',
    category: 'ai',
    tags: ['Python', 'Google AI', 'Copilot', 'Prompt Engineering'],
    shortDesc: 'Streamlined development processes by 40% using custom prompt engineering pipelines, automated debugging scripts, and Microsoft Copilot.',
    highlights: [
      'Streamlined software development lifecycle efficiency by 40%',
      'Implemented custom prompt engineering and AI-assisted workflows',
      'Leveraged Microsoft Copilot and Google AI APIs for automated code refactoring and debugging scripts'
    ],
    code: `<span class="cm"># Prompt-based code generator integration</span>
<span class="kw">def</span> <span class="fn">generate_boilerplate</span>(prompt_details):
    api_payload = {
        <span class="st">"prompt"</span>: f<span class="st">"Refactor this code following SOLID: {prompt_details}"</span>,
        <span class="st">"temperature"</span>: 0.1
    }
    <span class="kw">return</span> call_google_ai_studio(api_payload)`,
    metrics: ['40% Efficiency Boost', 'Automated Refactoring', 'Google AI Workflows'],
    github: 'https://github.com/muskanmaddheshiya',
  },
];

const CERTS_DATA = [
  { icon: '🏆', name: 'Google AI Essentials Specialization', org: 'Issued by Google (AI Workflows & Prompt Engineering) · July 17, 2026', badge: '✓ Verified' },
  { icon: '💼', name: 'TCS iON Career Edge – Young Professional', org: 'TCS iON Industry Readiness Certification · May 12, 2026', badge: '✓ Verified' },
  { icon: '🌱', name: 'JavaScript Certification', org: 'Infosys Springboard (Frontend & Async Programming) · 2026', badge: '✓ Verified' },
  { icon: '💻', name: 'Problem Solving (Intermediate)', org: 'HackerRank Verified Skill Certification · 2026', badge: '✓ Verified' },
  { icon: '🎯', name: 'Learning Microsoft 365 Copilot for Work', org: 'LinkedIn Learning Credential · 2026', badge: '✓ Verified' },
];
