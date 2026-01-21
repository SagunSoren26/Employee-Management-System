

const employees = [
  {
    id: 1,
    firstName: "Rohan",
    lastName: "Sharma",
    email: "employee1@example.com",
    password: "123",
    tasks: [
      {
        id: 101,
        title: "Update website banner",
        description: "Change the homepage banner image",
        category: "Design",
        taskDate: "2025-09-20",
        newTask: true,
        active: false,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 2,
    firstName: "Ananya",
    lastName: "Iyer",
    email: "employee2@example.com",
    password: "123",
    tasks: [
      {
        id: 102,
        title: "Write blog post",
        description: "Write an article about product launch",
        category: "Content",
        taskDate: "2025-09-18",
        newTask: false,
        active: true,
        completed: false,
        failed: false
      },
      {
        id: 103,
        title: "Update documentation",
        description: "Revise onboarding documentation",
        category: "Documentation",
        taskDate: "2025-09-10",
        newTask: false,
        active: false,
        completed: true,
        failed: false
      }
    ]
  },
  {
    id: 3,
    firstName: "Arjun",
    lastName: "Mehta",
    email: "employee3@example.com",
    password: "123",
    tasks: [
      {
        id: 104,
        title: "Fix login bug",
        description: "Resolve login issue on mobile devices",
        category: "Development",
        taskDate: "2025-09-14",
        newTask: false,
        active: false,
        completed: true,
        failed: false
      },
      {
        id: 105,
        title: "API testing",
        description: "Test new REST APIs",
        category: "Testing",
        taskDate: "2025-09-16",
        newTask: false,
        active: true,
        completed: false,
        failed: false
      }
    ]
  },
  {
    id: 4,
    firstName: "Priya",
    lastName: "Nair",
    email: "employee4@example.com",
    password: "123",
    tasks: [
      {
        id: 106,
        title: "Fix UI responsiveness",
        description: "Resolve layout issues on mobile",
        category: "Frontend",
        taskDate: "2025-09-12",
        newTask: false,
        active: false,
        completed: false,
        failed: true
      }
    ]
  },
  {
    id: 5,
    firstName: "Vikram",
    lastName: "Reddy",
    email: "employee5@example.com",
    password: "123",
    tasks: [
      {
        id: 107,
        title: "Prepare monthly report",
        description: "Compile performance metrics",
        category: "Reporting",
        taskDate: "2025-09-22",
        newTask: true,
        active: false,
        completed: false,
        failed: false
      },
      {
        id: 108,
        title: "Server maintenance",
        description: "Check logs and resolve downtime",
        category: "DevOps",
        taskDate: "2025-09-11",
        newTask: false,
        active: false,
        completed: false,
        failed: true
      }
    ]
  }
]


const admin = [
  {
    id: 1,
    firstName: "Kiran",
    lastName: "Patel",
    email: "admin@example.com",
    password: "123"
  }
]

export const setLocalStorage = () => {
  if (!localStorage.getItem("employees")) {
    localStorage.setItem("employees", JSON.stringify(employees))
  }
  if (!localStorage.getItem("admin")) {
    localStorage.setItem("admin", JSON.stringify(admin))
  }
}

export const getLocalStorage = () => {
  return {
    employees: JSON.parse(localStorage.getItem("employees")) || [],
    admin: JSON.parse(localStorage.getItem("admin")) || []
  }
}
