<div align="center">

# 🤖 OGEN-AI

### AI-Powered Text Generation API

*A lightweight Node.js REST API that seamlessly integrates with Google's Gemini AI*

[![Node.js](https://img.shields.io/badge/Node.js-v14%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v5.2-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-2.0%20Flash-4285F4?logo=google&logoColor=white)](https://deepmind.google/technologies/gemini/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[Features](#-features) • [Installation](#️-installation) • [Usage](#-usage) • [API Documentation](#-api-documentation) • [Examples](#-examples)

</div>

---

## 🚀 Features

<table>
<tr>
<td width="50%">

### 🎯 **Easy Integration**
Simple REST API endpoint for instant text generation

### 🤖 **Google Gemini AI**
Powered by Gemini 2.0 Flash model

### 🛡️ **Robust Error Handling**
Detailed error messages for easy debugging

</td>
<td width="50%">

### ✅ **Input Validation**
Ensures valid prompts are sent to the AI

### 🔄 **Hot Reload**
Development-ready with Nodemon auto-restart

### 📦 **Lightweight**
Minimal dependencies for optimal performance

</td>
</tr>
</table>

---

## 📋 Prerequisites

| Requirement | Version | Download |
|------------|---------|----------|
| **Node.js** | v14+ | [nodejs.org](https://nodejs.org/) |
| **npm** | (bundled with Node.js) | - |
| **Gemini API Key** | - | [Get API Key](https://makersuite.google.com/app/apikey) |

---

## 🛠️ Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/OGEN-AI.git
cd OGEN-AI
```

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the root directory:

```bash
# Windows PowerShell
New-Item -Path .env -ItemType File

# Linux/Mac
touch .env
```

Add your Gemini API key to `.env`:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

> 💡 **Tip:** Get your free API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

---

## 🎯 Usage

### Quick Start

| Mode | Command | Description |
|------|---------|-------------|
| 🔧 **Development** | `npm run dev` | Auto-reloads on file changes |
| 🚀 **Production** | `npm start` | Optimized for production |

```bash
npm run dev
```

```
Server listening on http://localhost:3000
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:3000
```

### Endpoints

#### `POST /prompt` - Generate AI Text

Sends a text prompt to Gemini AI and receives an intelligent response.

**Request:**

```http
POST /prompt
Content-Type: application/json
```

```json
{
  "text": "Your prompt here"
}
```

**Response (200 OK):**

```json
{
  "generated_message": "AI generated response based on your prompt..."
}
```

**Error Responses:**

| Status | Response | Description |
|--------|----------|-------------|
| `400` | `{"error": "Text is required"}` | Empty or missing text field |
| `500` | `{"error": "Failed to get response", "details": "..."}` | API/server error |

---

## 💡 Examples

### Using cURL (Linux/Mac/Git Bash)

```bash
curl -X POST http://localhost:3000/prompt \
  -H "Content-Type: application/json" \
  -d '{"text": "Write a haiku about programming"}'
```

### Using PowerShell (Windows)

```powershell
$headers = @{
    "Content-Type" = "application/json"
}
$body = @{
    text = "Explain machine learning in simple terms"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/prompt" `
  -Method POST `
  -Headers $headers `
  -Body $body | Select-Object -ExpandProperty generated_message
```

### Using JavaScript (Fetch API)

**Promise-based:**
```javascript
fetch('http://localhost:3000/prompt', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ text: 'What are the benefits of Node.js?' })
})
  .then(res => res.json())
  .then(data => console.log(data.generated_message))
  .catch(err => console.error('Error:', err));
```

**Async/Await:**
```javascript
async function generateText(prompt) {
  try {
    const response = await fetch('http://localhost:3000/prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: prompt })
    });
    
    const data = await response.json();
    console.log(data.generated_message);
    return data.generated_message;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
}

// Usage
generateText('Explain quantum computing in simple terms');
```

### Using Python (requests)

```python
import requests

url = "http://localhost:3000/prompt"
payload = {
    "text": "Write a motivational quote about coding"
}
headers = {
    "Content-Type": "application/json"
}

response = requests.post(url, json=payload, headers=headers)
data = response.json()
print(data["generated_message"])
```

### Using Postman

1. **Method:** `POST`
2. **URL:** `http://localhost:3000/prompt`
3. **Headers:** 
   - Key: `Content-Type`
   - Value: `application/json`
4. **Body:** Select `raw` and `JSON`
   ```json
   {
     "text": "Explain quantum computing in simple terms"
   }
   ```
5. **Click:** Send

---

## 📁 Project Structure

```
OGEN-AI/
├── app.js              # Main Express server
├── model/
│   └── gemini.js       # Gemini API integration
├── package.json        # Project dependencies
├── .env                # Environment variables (not tracked)
├── .gitignore          # Git ignore rules
└── README.md           # Project documentation
```

---

## 🔧 Technologies & Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **[Node.js](https://nodejs.org/)** | v14+ | JavaScript runtime environment |
| **[Express.js](https://expressjs.com/)** | ^5.2.1 | Fast, minimalist web framework |
| **[Axios](https://axios-http.com/)** | ^1.13.2 | Promise-based HTTP client |
| **[Dotenv](https://github.com/motdotla/dotenv)** | ^17.2.3 | Environment variable management |
| **[Google Gemini AI](https://deepmind.google/technologies/gemini/)** | 2.0 Flash | Advanced AI language model |
| **[Nodemon](https://nodemon.io/)** | ^3.1.11 | Development auto-reload tool |

---

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | ✅ Yes |

---

## 🐛 Error Handling

The API handles various error scenarios:

- **400 Bad Request**: Empty or missing text in request body
- **500 Internal Server Error**: Issues with Gemini API (invalid key, network errors, etc.)

All errors return detailed information to help with debugging.

---

## 🚦 Development Guide

### Project Architecture

This project uses **ES6 Modules** (`"type": "module"` in package.json).

| File | Responsibility |
|------|----------------|
| `app.js` | Express server setup, routing, middleware |
| `model/gemini.js` | Gemini API integration and request handling |
| `.env` | Environment configuration (git-ignored) |
| `package.json` | Dependencies and scripts |

### Available Gemini Models

You can switch models by editing `model/gemini.js`:

| Model | Speed | Capability | Best For |
|-------|-------|------------|----------|
| `gemini-2.0-flash` | ⚡ Fastest | High | Quick responses, real-time apps |
| `gemini-1.5-flash` | ⚡ Fast | Medium-High | General purpose, cost-effective |
| `gemini-1.5-pro` | 🐢 Slower | Highest | Complex reasoning, analysis |

### Making Changes

1. 🔄 Server auto-reloads with Nodemon on file save
2. 🧪 Test endpoints using Postman or cURL
3. 📊 Monitor console logs for debugging
4. ✨ Follow existing code patterns and style

---

## 🤝 Contributing

Contributions are welcome! Follow these steps:

```bash
# 1. Fork and clone the repository
git clone https://github.com/yourusername/OGEN-AI.git

# 2. Create a feature branch
git checkout -b feature/AmazingFeature

# 3. Make your changes and commit
git commit -m "Add some AmazingFeature"

# 4. Push to your fork
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

**Contribution Guidelines:**
- Write clear, descriptive commit messages
- Follow the existing code style
- Test your changes thoroughly
- Update documentation if needed

---

## 🔧 Troubleshooting

### Common Issues & Solutions

<details>
<summary><b>❌ 400 Bad Request</b></summary>

**Problem:** Request body is missing or invalid

**Solutions:**
- Ensure the request body contains a `text` field
- Check that `Content-Type` header is `application/json`
- Verify JSON syntax is correct

```json
// ✅ Correct
{ "text": "Your prompt here" }

// ❌ Incorrect
{ "prompt": "Your prompt here" }
```
</details>

<details>
<summary><b>❌ 500 Internal Server Error</b></summary>

**Problem:** Issues with Gemini API or server configuration

**Solutions:**
- Verify `GEMINI_API_KEY` in `.env` file
- Check that your API key is valid and active
- Ensure you have internet connectivity
- Review console logs for detailed error messages
</details>

<details>
<summary><b>❌ Port Already in Use</b></summary>

**Problem:** Port 3000 is occupied by another process

**Solutions:**

**Windows PowerShell:**
```powershell
# Find process using port 3000
netstat -ano | findstr :3000

# Kill the process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Linux/Mac:**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9
```

**Or change the port in `app.js`:**
```javascript
const PORT = 3001; // Use a different port
```
</details>

<details>
<summary><b>❌ Module Not Found</b></summary>

**Problem:** Dependencies are not installed

**Solution:**
```bash
# Clean install
rm -rf node_modules package-lock.json  # Linux/Mac
# Or
Remove-Item -Recurse -Force node_modules, package-lock.json  # PowerShell

npm install
```
</details>

<details>
<summary><b>❌ Invalid API Key</b></summary>

**Problem:** Gemini API key is invalid or expired

**Solutions:**
- Get a new API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- Ensure no extra spaces in `.env` file
- Restart the server after updating `.env`

```env
# ✅ Correct format
GEMINI_API_KEY=AIzaSyC...your_actual_key

# ❌ Incorrect (has spaces)
GEMINI_API_KEY = AIzaSyC...your_actual_key
```
</details>

### Debug Checklist

- [ ] Check console error messages
- [ ] Verify API key is valid and active
- [ ] Confirm all dependencies are installed
- [ ] Ensure server is running on correct port
- [ ] Test with a simple prompt first
- [ ] Check internet connection
- [ ] Review `.env` file formatting
- [ ] Restart the server after config changes

### Getting Help

| Resource | Link |
|----------|------|
| 📖 **Documentation** | [Google Gemini API Docs](https://ai.google.dev/docs) |
| 💬 **Report Issues** | [GitHub Issues](https://github.com/yourusername/OGEN-AI/issues) |
| 🌟 **API Key** | [Google AI Studio](https://makersuite.google.com/app/apikey) |

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- 🤖 **Google** - For providing the powerful Gemini AI API
- ⚡ **Express.js Community** - For excellent documentation and support
- 💚 **Node.js Community** - For the incredible JavaScript runtime
- 🌟 **Open Source Contributors** - For inspiration and shared knowledge

---

## 📊 Project Stats

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)

---

<div align="center">

### 🌟 Star this repo if you find it helpful!

**Built with ❤️ by developers learning Node.js**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/yourusername/OGEN-AI)

---

### 🚀 Happy Coding! 🎉

*Made possible by the power of AI and Open Source*

</div>

