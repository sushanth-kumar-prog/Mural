{
  "name": "Project",
  "type": "object",
  "properties": {
    "clientName": {
      "type": "string",
      "description": "Client name"
    },
    "location": {
      "type": "string",
      "description": "Project location/area"
    },
    "amount": {
      "type": "number",
      "description": "Project amount in INR"
    },
    "status": {
      "type": "string",
      "enum": [
        "Planning",
        "In Progress",
        "Completed"
      ],
      "default": "Planning"
    },
    "progress": {
      "type": "number",
      "description": "Progress percentage 0-100",
      "default": 0
    },
    "startDate": {
      "type": "string",
      "format": "date"
    },
    "endDate": {
      "type": "string",
      "format": "date"
    },
    "teamAssignments": {
      "type": "array",
      "description": "Team member assignments with split percentages",
      "items": {
        "type": "object",
        "properties": {
          "memberId": {
            "type": "string"
          },
          "name": {
            "type": "string"
          },
          "splitPercent": {
            "type": "number"
          },
          "splitAmount": {
            "type": "number"
          }
        }
      }
    },
    "photos": {
      "type": "array",
      "description": "Project photo URLs",
      "items": {
        "type": "string"
      }
    },
    "notes": {
      "type": "string",
      "description": "Project description and notes"
    }
  },
  "required": [
    "clientName",
    "location",
    "amount",
    "status",
    "startDate",
    "endDate"
  ]
}