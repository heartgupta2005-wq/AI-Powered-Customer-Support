# 🍅 TOMATO AI – AI-Powered Customer Support (made for learning purpose only)



TOMATO AI is an intelligent customer-support chatbot built using **Java, Spring Boot, Spring AI, and Groq LLM**. It helps customers with food-ordering issues, payments, refunds, order tracking, and related queries through a simple interactive chat interface.

## ✨ Features

- AI-powered customer support using Groq LLM.
- Handles food-order, payment, refund, and delivery-related queries.
- Maintains conversation context during the application runtime.
- Interactive frontend built with HTML, CSS, and JavaScript.
- REST API integration between frontend and backend.
- Supports API testing through Postman.
- Custom system prompt for customer-support responses.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Java | Backend development |
| Spring Boot | Backend framework |
| Spring AI | LLM integration |
| Groq API | AI model provider |
| HTML, CSS, JavaScript | Frontend |
| Postman | API testing |
| Maven | Dependency management |

## 🏗️ Architecture

```text
User
 |
 v
Frontend (HTML, CSS, JavaScript)
 |
 v
Spring Boot REST API
 |
 v
ChatController
 |
 v
ChatService
 |
 v
Spring AI
 |
 v
Groq LLM
 |
 v
AI Response
```

## 📂 Project Structure

```text
TOMATO-AI/
├── src/main/java/com/example/fdedemo/
│   ├── FdeApplication.java
│   ├── ChatController.java
│   └── ChatService.java
│
├── src/main/resources/
│   ├── static/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   └── application.properties
│
├── pom.xml
└── README.md
```

## ⚙️ Setup and Installation

**1. Clone the repository**

```bash
git clone https://github.com/heartgupta2005-wq/springboot-llm-integration
cd TOMATO-AI
```

**2. Configure your Groq API key**

Set the environment variable:

```text
GROQ_API_KEY=your_groq_api_key
```

**3. Configure `application.properties`**

```properties
spring.application.name=TOMATO-AI
spring.ai.openai.base-url=https://api.groq.com/openai/v1
spring.ai.openai.api-key=${GROQ_API_KEY}
spring.ai.openai.chat.model=openai/gpt-oss-20b
```

Use a model currently supported by your Groq account.

**4. Run the application**

```bash
mvn spring-boot:run
```

**5. Open in browser**

```text
http://localhost:8080
```

## 🔌 API Documentation

| Property | Value |
|---|---|
| Endpoint | `/api/chat` |
| Method | POST |
| Content-Type | `text/plain` |
| Request | Plain text |
| Response | Plain text |

**Example request:**

```text
My payment was deducted but my order was not confirmed.
```

Test the endpoint using Postman:

```text
POST http://localhost:8080/api/chat
```
** MADE FOR LEARNING PURPOSE ONLY..
