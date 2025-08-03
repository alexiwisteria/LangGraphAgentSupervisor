// Chart data structure
export class ChartData {
  constructor(label, value) {
    this.label = label;
    this.value = value;
  }
}

// Message types
export class Message {
  constructor(content, role = "user") {
    this.content = content;
    this.role = role;
    this.timestamp = new Date();
  }
}

export class ChatMessage extends Message {
  constructor(content, role = "user", name = null) {
    super(content, role);
    this.name = name;
  }
} 