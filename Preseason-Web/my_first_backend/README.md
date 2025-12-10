# Welcome to My Spaceship
***

> A comprehensive Express.js server delivering Frank Sinatra's legacy through RESTful endpoints

---

## Task

This project implements a feature-rich Express.js server that serves Frank Sinatra's biographical information,
music catalog, and media resources. The API includes both public and authenticated endpoints,
showcasing modern backend development practices with proper authentication mechanisms.

## Description

I built a robust Express.js server with multiple endpoints serving Frank Sinatra data. The solution includes:

### ✨ Key Features

- **Random Song Generator** — Discover tracks from a curated collection of 23 classic Frank Sinatra songs
- **Biographical Endpoints** — Access detailed information about his life, birthplace, and personal history
- **Media Integration** — Seamless redirection to official imagery and resources
- **Secure Authentication** — HTTP Basic Auth implementation for protected routes
- **Custom Middleware** — Purpose-built authentication layer with proper status code handling

### Prerequisites

- Node.js (v12 or higher)
- npm or yarn package manager

---

## Installation

### 🚀 Getting Started


```bash
# Clone the repository
git clone https://git.us.qwasar.io/my_first_backend_189287_bhp636/my_first_backend.git

# Navigate to project directory
cd my_first_backend

# Install dependencies
npm install express

# Launch the server
node app.js
```

The server will start on `http://0.0.0.0:8080`

---

## 📡 API Reference

### Public Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/` | GET | Returns a random Frank Sinatra song |
| `/birth_date` | GET | Retrieves his birth date |
| `/birth_city` | GET | Returns his birthplace |
| `/wives` | GET | Lists his marriages |
| `/picture` | GET | Redirects to Wikipedia image |
| `/public` | GET | Public access test endpoint |

### Protected Endpoints

| Endpoint | Method | Authentication | Description |
|----------|--------|----------------|-------------|
| `/protected` | GET | Basic Auth | Secured endpoint requiring credentials |

**Authentication Credentials:**
- Username: `admin`
- Password: `admin`

---

## Usage 

### 💻 Fetch a Random Song
```bash
curl http://localhost:8080/
```

### Get Biographical Information
```bash
# Birth date
curl http://localhost:8080/birth_date

# Birthplace
curl http://localhost:8080/birth_city

# Marriage history
curl http://localhost:8080/wives
```

### Access Protected Content
```bash
# With authentication
curl -u admin:admin http://localhost:8080/protected

# Without authentication (returns 401)
curl http://localhost:8080/protected
```

---

### ⚙️ Configuration

| Setting | Value | Notes |
|---------|-------|-------|
| **Host** | `0.0.0.0` | Accessible from external networks |
| **Port** | `8080` | Configurable if port is in use |
| **Framework** | Express.js | Minimalist web framework |
| **Auth Method** | HTTP Basic Auth | Standard authentication protocol |

### Security Notes

The protected route implements proper HTTP Basic Authentication with:
- `401 Unauthorized` status for invalid credentials
- `WWW-Authenticate` header for browser prompt
- Secure credential validation via custom middleware

---

### 🏗️ Technical Implementation

#### Architecture Highlights

- **Modular Routing** — Clean separation of public and protected routes
- **Custom Middleware** — `HttpBasicAuth` handles authentication flow
- **Error Handling** — Proper HTTP status codes and headers
- **Scalable Design** — Easy to extend with additional endpoints


---

#### 📝 License

This project is part of the Qwasar curriculum.

---

#### 🤝 Contributing

This is an educational project, but suggestions and improvements are welcome through the Qwasar platform.

---

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><i>Made By <a href='https://www.linkedin.com/in/yassine-saber-84b919275/'>yassine SABER</a></i></span>
**Built with ❤️ as part of backend development learning journey**

<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
