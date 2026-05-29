{
  "name": "Invoice",
  "type": "object",
  "properties": {
    "projectId": {
      "type": "string",
      "description": "Associated project ID"
    },
    "projectName": {
      "type": "string"
    },
    "invoiceNumber": {
      "type": "string",
      "description": "Invoice number e.g. INV-001"
    },
    "clientName": {
      "type": "string"
    },
    "clientEmail": {
      "type": "string"
    },
    "clientAddress": {
      "type": "string"
    },
    "lineItems": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "description": {
            "type": "string"
          },
          "quantity": {
            "type": "number"
          },
          "unitPrice": {
            "type": "number"
          },
          "total": {
            "type": "number"
          }
        }
      }
    },
    "subtotal": {
      "type": "number"
    },
    "taxPercent": {
      "type": "number",
      "default": 0
    },
    "taxAmount": {
      "type": "number",
      "default": 0
    },
    "total": {
      "type": "number"
    },
    "splits": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "name": {
            "type": "string"
          },
          "percent": {
            "type": "number"
          },
          "amount": {
            "type": "number"
          }
        }
      }
    },
    "status": {
      "type": "string",
      "enum": [
        "Draft",
        "Sent",
        "Paid",
        "Overdue"
      ],
      "default": "Draft"
    },
    "issuedDate": {
      "type": "string",
      "format": "date"
    },
    "dueDate": {
      "type": "string",
      "format": "date"
    },
    "paidDate": {
      "type": "string",
      "format": "date"
    },
    "notes": {
      "type": "string"
    }
  },
  "required": [
    "invoiceNumber",
    "clientName",
    "total",
    "status",
    "issuedDate",
    "dueDate"
  ]
}