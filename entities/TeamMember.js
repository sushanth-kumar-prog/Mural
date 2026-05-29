{
  "name": "TeamMember",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Full name"
    },
    "phone": {
      "type": "string",
      "description": "Phone number"
    },
    "email": {
      "type": "string",
      "description": "Email address"
    },
    "roles": {
      "type": "array",
      "description": "Roles/specialties",
      "items": {
        "type": "string"
      }
    },
    "defaultSplit": {
      "type": "number",
      "description": "Default payment split percentage",
      "default": 50
    },
    "upiId": {
      "type": "string",
      "description": "UPI payment ID"
    },
    "bankAccount": {
      "type": "object",
      "properties": {
        "number": {
          "type": "string"
        },
        "ifsc": {
          "type": "string"
        },
        "bankName": {
          "type": "string"
        }
      }
    },
    "isActive": {
      "type": "boolean",
      "default": true
    },
    "joinDate": {
      "type": "string",
      "format": "date"
    },
    "avatarUrl": {
      "type": "string"
    }
  },
  "required": [
    "name",
    "phone",
    "email"
  ]
}