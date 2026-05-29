{
  "name": "Expense",
  "type": "object",
  "properties": {
    "projectId": {
      "type": "string",
      "description": "Associated project ID (optional)"
    },
    "projectName": {
      "type": "string",
      "description": "Associated project name for display"
    },
    "description": {
      "type": "string",
      "description": "Expense description"
    },
    "amount": {
      "type": "number",
      "description": "Expense amount in INR"
    },
    "category": {
      "type": "string",
      "enum": [
        "Materials",
        "Tools",
        "Transport",
        "Other"
      ],
      "default": "Materials"
    },
    "date": {
      "type": "string",
      "format": "date"
    },
    "receiptUrl": {
      "type": "string",
      "description": "Receipt photo URL"
    },
    "notes": {
      "type": "string",
      "description": "Additional notes"
    }
  },
  "required": [
    "description",
    "amount",
    "category",
    "date"
  ]
}