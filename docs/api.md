# SysMan API Documentation

## Overview

SysMan provides a RESTful API and WebSocket connection for real-time system management.

**Base URL:** `http://localhost:8000/api`

**WebSocket URL:** `ws://localhost:8000/ws`

## Authentication

All API endpoints (except login) require authentication via Bearer token.

### Login

```http
POST /auth/login
Content-Type: application/x-www-form-urlencoded

username=<username>&password=<password>
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIs...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIs...",
  "token_type": "bearer",
  "user": {
    "id": "uuid",
    "username": "admin",
    "email": null,
    "role": "admin",
    "is_active": true
  }
}
```

### Using Authentication

Include the access token in the Authorization header:

```http
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication

#### POST /auth/login
Authenticate user with PAM and receive JWT tokens.

**Request Body:**
- `username` (string, required): Linux username
- `password` (string, required): Linux password

**Response:** Token object with user data

#### POST /auth/logout
Logout current user.

**Response:**
```json
{ "message": "Successfully logged out" }
```

#### POST /auth/refresh
Refresh access token using refresh token.

**Request Body:**
```json
{
  "refresh_token": "eyJhbGciOiJIUzI1NiIs..."
}
```

**Response:** New token object

#### GET /auth/me
Get current user information.

**Response:** User object

---

### System

#### GET /system/metrics
Get real-time system metrics.

**Response:**
```json
{
  "cpu": {
    "percent": 12.5,
    "count": 8,
    "freq": {
      "current": 2400.0,
      "min": 400.0,
      "max": 4800.0
    }
  },
  "memory": {
    "total": 16777216000,
    "available": 8388608000,
    "percent": 50.0,
    "used": 8388608000,
    "free": 8388608000
  },
  "disk": {
    "total": 512000000000,
    "used": 128000000000,
    "free": 384000000000,
    "percent": 25.0
  },
  "network": {
    "bytes_sent": 1234567,
    "bytes_recv": 7654321,
    "packets_sent": 12345,
    "packets_recv": 54321
  },
  "boot_time": "2024-01-15T10:30:00",
  "load_average": [0.5, 0.8, 1.2]
}
```

#### GET /system/info
Get system information.

**Response:**
```json
{
  "platform": "Linux",
  "platform_release": "6.7.0-arch3-1",
  "platform_version": "#1 SMP PREEMPT_DYNAMIC",
  "architecture": "x86_64",
  "hostname": "arch-desktop",
  "processor": "Intel(R) Core(TM) i7-9700K"
}
```

#### GET /system/processes
Get top processes by CPU usage.

**Response:**
```json
[
  {
    "pid": 1234,
    "name": "chrome",
    "cpu_percent": 12.5,
    "memory_percent": 8.2,
    "status": "running"
  }
]
```

---

### Services

#### GET /services/
List all systemd services.

**Query Parameters:**
- `status` (string, optional): Filter by status (running, stopped, failed)
- `enabled` (boolean, optional): Filter by enabled state

**Response:**
```json
[
  {
    "name": "nginx.service",
    "description": "A high performance web server",
    "status": "running",
    "enabled": true,
    "loaded": true,
    "pid": 1234,
    "memory": "12.5M",
    "cpu": "2.3%",
    "uptime": "3 days, 2:14"
  }
]
```

#### GET /services/{service_name}
Get detailed information about a specific service.

**Response:** Service object with additional details

#### POST /services/{service_name}/start
Start a service.

**Response:**
```json
{ "message": "Service nginx.service started successfully" }
```

#### POST /services/{service_name}/stop
Stop a service.

**Response:**
```json
{ "message": "Service nginx.service stopped successfully" }
```

#### POST /services/{service_name}/restart
Restart a service.

**Response:**
```json
{ "message": "Service nginx.service restarted successfully" }
```

#### POST /services/{service_name}/enable
Enable a service to start on boot.

**Response:**
```json
{ "message": "Service nginx.service enabled" }
```

#### POST /services/{service_name}/disable
Disable a service from starting on boot.

**Response:**
```json
{ "message": "Service nginx.service disabled" }
```

---

### Storage

#### GET /storage/
Get storage overview.

**Response:**
```json
{
  "disks": [
    {
      "device": "/dev/nvme0n1",
      "model": "Samsung SSD 970 EVO",
      "size": "1TB",
      "type": "SSD"
    }
  ],
  "filesystems": [
    {
      "device": "/dev/nvme0n1p1",
      "mountpoint": "/",
      "fstype": "ext4",
      "total": 512000000000,
      "used": 128000000000,
      "free": 384000000000,
      "percent": 25
    }
  ]
}
```

#### GET /storage/disks
List all physical disks.

**Response:** Array of disk objects

#### GET /storage/mounts
List all mount points.

**Response:** Array of mount objects

---

### Network

#### GET /network/interfaces
List all network interfaces.

**Response:**
```json
[
  {
    "name": "eth0",
    "type": "ethernet",
    "status": "up",
    "ip_address": "192.168.1.100",
    "mac_address": "aa:bb:cc:dd:ee:ff",
    "rx_bytes": 1234567890,
    "tx_bytes": 987654321
  }
]
```

#### GET /network/stats
Get network statistics.

**Response:** Network statistics object

#### GET /network/firewall
Get firewall rules.

**Response:** Array of firewall rules

---

### Packages

#### GET /packages/installed
List installed packages.

**Query Parameters:**
- `search` (string, optional): Search by package name

**Response:**
```json
[
  {
    "name": "nginx",
    "version": "1.24.0-2",
    "description": "HTTP and reverse proxy server",
    "size": "1536000"
  }
]
```

#### GET /packages/updates
Check for available updates.

**Response:**
```json
[
  {
    "name": "linux",
    "current_version": "6.7.0-1",
    "new_version": "6.7.0-2",
    "size": "125829120"
  }
]
```

#### POST /packages/update
Update all packages.

**Response:**
```json
{
  "message": "System update started",
  "job_id": "uuid"
}
```

#### POST /packages/install/{package_name}
Install a package.

**Response:**
```json
{ "message": "Package nginx installed successfully" }
```

#### POST /packages/remove/{package_name}
Remove a package.

**Response:**
```json
{ "message": "Package nginx removed successfully" }
```

---

### Logs

#### GET /logs/
Get system logs.

**Query Parameters:**
- `service` (string, optional): Filter by service name
- `level` (string, optional): Filter by log level (debug, info, warning, error)
- `limit` (integer, optional): Number of logs to return (default: 100, max: 1000)
- `since` (string, optional): Start time (ISO 8601 format)
- `until` (string, optional): End time (ISO 8601 format)

**Response:**
```json
[
  {
    "timestamp": "2024-01-15T10:30:00Z",
    "service": "nginx",
    "level": "info",
    "message": "Server started"
  }
]
```

#### GET /logs/stream
Stream real-time logs via Server-Sent Events (SSE).

**Query Parameters:** Same as GET /logs/

---

## WebSocket

Connect to `ws://localhost:8000/ws` for real-time updates.

### Connection

```javascript
const ws = new WebSocket('ws://localhost:8000/ws')

ws.onopen = () => {
  console.log('Connected')
}

ws.onmessage = (event) => {
  const data = JSON.parse(event.data)
  console.log('Received:', data)
}

ws.onclose = () => {
  console.log('Disconnected')
}
```

### Message Types

#### System Metrics (Server → Client)

Sent every 5 seconds:

```json
{
  "type": "metrics",
  "timestamp": 1705312200,
  "data": {
    "cpu": 12.5,
    "memory": 50.0,
    "disk": 25.0
  }
}
```

#### Service Update (Server → Client)

Sent when a service status changes:

```json
{
  "type": "service_update",
  "data": {
    "name": "nginx.service",
    "status": "running",
    "pid": 1234
  }
}
```

#### Log Entry (Server → Client)

Sent for new log entries:

```json
{
  "type": "log",
  "data": {
    "timestamp": "2024-01-15T10:30:00Z",
    "service": "nginx",
    "level": "info",
    "message": "Server started"
  }
}
```

---

## Error Handling

All errors follow this format:

```json
{
  "detail": "Error message description"
}
```

### HTTP Status Codes

- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `422` - Validation Error
- `500` - Internal Server Error

### Common Errors

#### 401 - Unauthorized
```json
{
  "detail": "Could not validate credentials"
}
```

#### 403 - Forbidden
```json
{
  "detail": "Not enough permissions"
}
```

#### 404 - Not Found
```json
{
  "detail": "Service not found"
}
```

#### 422 - Validation Error
```json
{
  "detail": [
    {
      "loc": ["body", "username"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

---

## Rate Limiting

API requests are rate-limited to:
- 100 requests per minute for authenticated users
- 20 requests per minute for unauthenticated users

Rate limit headers are included in responses:

```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1705312260
```

---

## SDK Examples

### JavaScript/TypeScript

```typescript
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Authorization': `Bearer ${token}`
  }
})

// Get system metrics
const metrics = await api.get('/system/metrics')

// List services
const services = await api.get('/services/')

// Start a service
await api.post('/services/nginx.service/start')
```

### Python

```python
import requests

BASE_URL = "http://localhost:8000/api"
headers = {"Authorization": f"Bearer {token}"}

# Get system metrics
response = requests.get(f"{BASE_URL}/system/metrics", headers=headers)
metrics = response.json()

# List services
response = requests.get(f"{BASE_URL}/services/", headers=headers)
services = response.json()

# Start a service
response = requests.post(
    f"{BASE_URL}/services/nginx.service/start",
    headers=headers
)
```

### cURL

```bash
# Login
curl -X POST http://localhost:8000/api/auth/login \
  -d "username=admin&password=secret"

# Get metrics
curl http://localhost:8000/api/system/metrics \
  -H "Authorization: Bearer $TOKEN"

# List services
curl http://localhost:8000/api/services/ \
  -H "Authorization: Bearer $TOKEN"

# Start a service
curl -X POST http://localhost:8000/api/services/nginx.service/start \
  -H "Authorization: Bearer $TOKEN"
```

---

## Changelog

### v1.0.0 (2024-01-15)
- Initial API release
- Authentication with PAM
- System metrics and monitoring
- Service management
- Storage and network management
- Package management
- Log viewing
- WebSocket real-time updates
