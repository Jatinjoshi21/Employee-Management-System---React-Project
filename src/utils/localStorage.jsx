const employees = [
  {
    "employeeId": "EMP001",
    "name": "Arjun",
    "email": "u@u.com",
    "password": "123",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Create Landing Page",
        "description": "Design UI mockups for landing page.",
        "taskDate": "2025-01-15",
        "category": "design"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failedTask": false,
        "title": "Write Copy for CTA",
        "description": "Draft copy variations for hero CTA.",
        "taskDate": "2025-01-16",
        "category": "content"
      }
    ]
  },

  {
    "employeeId": "EMP002",
    "name": "Priya",
    "email": "emma.smith@example.com",
    "password": "emmaSecure45",
    "taskCounts": {
      "active": 0,
      "newTask": 0,
      "completed": 2,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Develop Login API",
        "description": "Implement JWT-based authentication.",
        "taskDate": "2025-01-10",
        "category": "dev"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Write Unit Tests",
        "description": "Add unit tests for authentication module.",
        "taskDate": "2025-01-13",
        "category": "dev"
      }
    ]
  },

  {
    "employeeId": "EMP003",
    "name": "Rohan",
    "email": "liam.jones@example.com",
    "password": "liamPass789",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 0,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Dashboard Chart Update",
        "description": "Add new metric charts for analytics.",
        "taskDate": "2025-01-18",
        "category": "dev"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failedTask": false,
        "title": "Coordinate Data Source",
        "description": "Confirm metrics and endpoints with backend.",
        "taskDate": "2025-01-17",
        "category": "dev"
      }
    ]
  },

  {
    "employeeId": "EMP004",
    "name": "Ananya",
    "email": "olivia.wilson@example.com",
    "password": "olivia@2025",
    "taskCounts": {
      "active": 0,
      "newTask": 0,
      "completed": 0,
      "failedTask": 2
    },
    "tasks": [
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failedTask": true,
        "title": "Fix Footer Alignment",
        "description": "Resolve alignment bugs across browsers.",
        "taskDate": "2025-01-09",
        "category": "design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failedTask": true,
        "title": "Rework Grid System",
        "description": "Adjust CSS grid to match new specs.",
        "taskDate": "2025-01-08",
        "category": "design"
      }
    ]
  },

  {
    "employeeId": "EMP005",
    "name": "Kabir",
    "email": "noah.brown@example.com",
    "password": "brownSecure!",
    "taskCounts": {
      "active": 1,
      "newTask": 1,
      "completed": 1,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Create API Documentation",
        "description": "Document all endpoints for frontend team.",
        "taskDate": "2025-01-20",
        "category": "dev"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failedTask": false,
        "title": "Collect Endpoint Examples",
        "description": "Gather example requests/responses.",
        "taskDate": "2025-01-19",
        "category": "dev"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Review API Spec",
        "description": "Review spec with backend lead.",
        "taskDate": "2025-01-14",
        "category": "dev"
      }
    ]
  },

  {
    "employeeId": "EMP006",
    "name": "Isha",
    "email": "ava.miller@example.com",
    "password": "avaPass321",
    "taskCounts": {
      "active": 0,
      "newTask": 0,
      "completed": 2,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Brand Color Update",
        "description": "Update UI elements with new brand palette.",
        "taskDate": "2025-01-11",
        "category": "design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Icon Set Refresh",
        "description": "Replace legacy icons with vector set.",
        "taskDate": "2025-01-12",
        "category": "design"
      }
    ]
  },

  {
    "employeeId": "EMP007",
    "name": "Aditya",
    "email": "william.moore@example.com",
    "password": "wm2025secure",
    "taskCounts": {
      "active": 2,
      "newTask": 0,
      "completed": 0,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Optimize Database",
        "description": "Improve query performance and indexing.",
        "taskDate": "2025-01-22",
        "category": "dev"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Migrate Indexes",
        "description": "Move heavy indexes to optimized storage.",
        "taskDate": "2025-01-23",
        "category": "dev"
      }
    ]
  },

  {
    "employeeId": "EMP008",
    "name": "Sneha",
    "email": "sophia.taylor@example.com",
    "password": "sophia_987",
    "taskCounts": {
      "active": 0,
      "newTask": 1,
      "completed": 0,
      "failedTask": 1
    },
    "tasks": [
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failedTask": false,
        "title": "Redesign Icon Library",
        "description": "Plan improvements to SVG icons.",
        "taskDate": "2025-01-06",
        "category": "design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failedTask": true,
        "title": "Fix Icon Rendering",
        "description": "Resolve SVG rendering inconsistencies.",
        "taskDate": "2025-01-07",
        "category": "design"
      }
    ]
  },

  {
    "employeeId": "EMP009",
    "name": "Arnav",
    "email": "james.anderson@example.com",
    "password": "jamesStrong45",
    "taskCounts": {
      "active": 1,
      "newTask": 0,
      "completed": 1,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failedTask": false,
        "title": "Implement Notification System",
        "description": "Add push and email notification features.",
        "taskDate": "2025-01-21",
        "category": "dev"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Notification Design Spec",
        "description": "Finalize notification templates and cadence.",
        "taskDate": "2025-01-16",
        "category": "product"
      }
    ]
  },

  {
    "employeeId": "EMP010",
    "name": "Mira",
    "email": "mia.thomas@example.com",
    "password": "miaPass!2025",
    "taskCounts": {
      "active": 0,
      "newTask": 1,
      "completed": 2,
      "failedTask": 0
    },
    "tasks": [
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "UI Review",
        "description": "Perform quality check for UI components.",
        "taskDate": "2025-01-12",
        "category": "design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failedTask": false,
        "title": "Accessibility Audit",
        "description": "Fix accessibility issues found in components.",
        "taskDate": "2025-01-13",
        "category": "design"
      },
      {
        "active": false,
        "newTask": true,
        "completed": false,
        "failedTask": false,
        "title": "Create QA Checklist",
        "description": "Create checklist for UI QA process.",
        "taskDate": "2025-01-17",
        "category": "qa"
      }
    ]
  }
];


const admins = [
  {
    "adminId": "ADM001",
    "name":"Amit",
    "email": "admin.main@example.com",
    "password": "AdminMain@2025"
  },
  {
    "adminId": "ADM002",
    "name":"Namit",
    "email": "a@a.com",
    "password": "234"
  }
]

const setLocalStorage=()=>{
    localStorage.setItem("employees",JSON.stringify(employees));
    localStorage.setItem("admins",JSON.stringify(admins));
}


const getLocalStorage=()=>{
    const employee = JSON.parse(localStorage.getItem("employees"));
    const admin =  JSON.parse(localStorage.getItem("admins"));
    return {employee,admin};
}

export {setLocalStorage,getLocalStorage};