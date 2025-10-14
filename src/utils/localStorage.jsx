const employees = [
  {
    "id": 1,
    "firstName": "Rohan",
    "lastName": "Sharma",
    "email": "employee1@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Update website banner",
        "description": "Change the homepage banner image and update the tagline.",
        "category": "Design",
        "taskDate": "2025-09-20"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Fix login bug",
        "description": "Resolve issue where users cannot log in with correct credentials.",
        "category": "Development",
        "taskDate": "2025-09-15"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Test payment gateway",
        "description": "Verify payment flow and ensure gateway returns correct statuses.",
        "category": "Testing",
        "taskDate": "2025-09-10"
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 2,
    "firstName": "Ananya",
    "lastName": "Iyer",
    "email": "employee2@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Write blog post",
        "description": "Create a blog post about new features in our app.",
        "category": "Content",
        "taskDate": "2025-09-18"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Update database schema",
        "description": "Add new columns for analytics data.",
        "category": "Database",
        "taskDate": "2025-09-14"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Optimize image loading",
        "description": "Reduce image sizes without losing quality.",
        "category": "Performance",
        "taskDate": "2025-09-09"
      },
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Client feedback meeting",
        "description": "Attend the meeting and document client's feedback.",
        "category": "Meeting",
        "taskDate": "2025-09-21"
      }
    ],
    "taskCount": {
      "active": 3,
      "newTask": 2,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 3,
    "firstName": "Arjun",
    "lastName": "Mehta",
    "email": "employee3@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Design new icon set",
        "description": "Create a set of icons for the mobile app.",
        "category": "Design",
        "taskDate": "2025-09-19"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Update user guide",
        "description": "Revise the user guide for version 2.0 of the app.",
        "category": "Documentation",
        "taskDate": "2025-09-13"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "API testing",
        "description": "Test the new endpoints for bugs and performance.",
        "category": "Testing",
        "taskDate": "2025-09-16"
      }
    ],
    "taskCount": {
      "active": 3,
      "newTask": 1,
      "completed": 1,
      "failed": 0
    }
  },
  {
    "id": 4,
    "firstName": "Priya",
    "lastName": "Nair",
    "email": "employee4@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Setup analytics dashboard",
        "description": "Install and configure analytics tools for data tracking.",
        "category": "Analytics",
        "taskDate": "2025-09-17"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Fix CSS issues",
        "description": "Resolve layout problems in mobile view.",
        "category": "Development",
        "taskDate": "2025-09-12"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Database backup",
        "description": "Ensure backups are running nightly without errors.",
        "category": "Maintenance",
        "taskDate": "2025-09-08"
      }
    ],
    "taskCount": {
      "active": 2,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  },
  {
    "id": 5,
    "firstName": "Vikram",
    "lastName": "Reddy",
    "email": "employee5@example.com",
    "password": "123",
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Prepare monthly report",
        "description": "Compile statistics for monthly performance review.",
        "category": "Reporting",
        "taskDate": "2025-09-22"
      },
      {
        "active": true,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Code review",
        "description": "Review pull requests and provide feedback.",
        "category": "Development",
        "taskDate": "2025-09-14"
      },
      {
        "active": true,
        "newTask": false,
        "completed": false,
        "failed": false,
        "title": "Customer support",
        "description": "Resolve support tickets for premium customers.",
        "category": "Support",
        "taskDate": "2025-09-19"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Server maintenance",
        "description": "Check server logs and fix downtime issues.",
        "category": "Maintenance",
        "taskDate": "2025-09-11"
      }
    ],
    "taskCount": {
      "active": 3,
      "newTask": 1,
      "completed": 1,
      "failed": 1
    }
  }
];



const admin = [
  {
    "id": 1,
    "firstName": "Kiran",
    "lastName": "Patel",
    "email": "admin@example.com",
    "password": "123"
  }
];




export const  setLocalStorage=()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}    
export const  getLocalStorage=()=>{
    const employees=JSON.parse(localStorage.getItem('employees'))
    const admin=JSON.parse(localStorage.getItem('admin'))
    
    return {employees,admin}
}