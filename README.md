

## Node version

```
20.15.0
```

### Installation Instructions

Follow these steps to install and run the project:

1. **Install Dependencies**:

```
npm install
```

2. **Run the Project**:

```
npm run dev
```

3. **Build the Project**:

```
npm run build
```

### Docker Commands:

#### Using Docker directly:

1. **Build the Docker image**:

```bash
# Standard build
docker build -t vector_taxi .

# Optimized build (faster on servers)
./scripts/build-optimized.sh

# Or with BuildKit enabled
DOCKER_BUILDKIT=1 docker build -t vector_taxi .
```

2. **Run Docker Container**:

```
docker run -p 6565:6565 vector_taxi
```

#### Using Docker Compose (Recommended):

1. **Start the application**:

```
docker-compose up -d
```

2. **Stop the application**:

```
docker-compose down
```

3. **View logs**:

```
docker-compose logs -f
```

4. **Rebuild and restart**:

```
docker-compose up -d --build
```# vector-next-front
